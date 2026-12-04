import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { config } from '../config.js';
import { webdb, vetdb } from '../db.js';
import { newToken, sha256, hashPassword, verifyPassword, needsRehash, dummyVerify } from '../crypto.js';
import { sendPasswordLink } from '../mailer.js';
import { requireAuth, isToken, COOKIE_NAME, sessionCookieOptions, clearCookieOptions } from '../middleware.js';

const router = Router();
const { security } = config;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // same rule as the database CHECK constraint

const LINK_MESSAGE =
  'If this email address is registered with the clinic, we have sent a link to it. ' +
  'The link works once and expires soon.';
const LOGIN_FAILED = { error: 'Invalid email or password.' };
const TOKEN_FAILED = { error: 'This link is invalid or has expired. Please request a new one.' };

const limiter = (limit, windowMinutes) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' },
  });

const loginLimiter = limiter(10, 15);
const linkLimiter = limiter(5, 15);
const setPasswordLimiter = limiter(10, 15);

function cleanEmail(value) {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL_RE.test(email) ? email : null;
}

function passwordProblem(password, email) {
  if (typeof password !== 'string') return 'Password is required.';
  if (password.length < security.minPasswordLength) {
    return `Password must be at least ${security.minPasswordLength} characters long.`;
  }
  if (password.length > security.maxPasswordLength) {
    return `Password must be at most ${security.maxPasswordLength} characters long.`;
  }
  if (email && password.toLowerCase() === email.toLowerCase()) {
    return 'Password must not be your email address.';
  }
  return null;
}

// Best-effort security log: never let a logging failure break a request.
async function audit(event, { userId = null, email = null, ip = null } = {}) {
  try {
    await webdb.query(
      'INSERT INTO audit_log (user_id, email_attempted, event, ip) VALUES ($1, $2, $3, $4)',
      [userId, email ? String(email).slice(0, 254) : null, event, ip],
    );
  } catch (err) {
    console.error('audit log failed:', err.message);
  }
}

// ---------------------------------------------------------------------------
// 1) First login AND "forgot password": ask for an emailed link.
//    The answer is identical whether or not the email exists, and the work happens
//    after the response is sent, so neither the text nor the timing reveals who is a client.
// ---------------------------------------------------------------------------
router.post('/request-link', linkLimiter, async (req, res) => {
  const email = cleanEmail(req.body?.email);
  if (!email) return res.status(400).json({ error: 'Please enter a valid email address.' });

  res.status(202).json({ message: LINK_MESSAGE });

  processLinkRequest(email, req.ip ?? null).catch((err) =>
    console.error('request-link failed:', err.message),
  );
});

async function processLinkRequest(email, ip) {
  // Is this person a client of the vet? (read-only database)
  const { rows: owners } = await vetdb.query(
    'SELECT id, name, email FROM owners WHERE lower(email) = lower($1)',
    [email],
  );
  const owner = owners[0];
  if (!owner) return audit('link_unknown_email', { email, ip });

  // Create the web account the first time (status 'pending', no password yet).
  await webdb.query(
    'INSERT INTO users (email, vet_owner_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [owner.email, owner.id],
  );
  const { rows } = await webdb.query(
    'SELECT id, status FROM users WHERE email = $1 AND vet_owner_id = $2',
    [owner.email, owner.id],
  );
  const user = rows[0];
  if (!user || user.status === 'disabled') return audit('link_refused', { userId: user?.id, email, ip });

  // At most one email per cooldown period per account (stops mail-bombing a client).
  const recent = await webdb.query(
    `SELECT 1 FROM auth_tokens
      WHERE user_id = $1 AND created_at > now() - make_interval(secs => $2)
      LIMIT 1`,
    [user.id, security.linkCooldownSeconds],
  );
  if (recent.rowCount > 0) return audit('link_cooldown', { userId: user.id, email, ip });

  // Only the newest link works.
  await webdb.query('UPDATE auth_tokens SET used_at = now() WHERE user_id = $1 AND used_at IS NULL', [user.id]);

  const purpose = user.status === 'pending' ? 'set_password' : 'reset_password';
  const token = newToken();
  await webdb.query(
    `INSERT INTO auth_tokens (user_id, purpose, token_hash, expires_at)
     VALUES ($1, $2::token_purpose, $3, now() + make_interval(mins => $4))`,
    [user.id, purpose, sha256(token), security.tokenTtlMinutes],
  );

  await sendPasswordLink({ to: owner.email, firstName: owner.name, token, purpose });
  await audit('link_sent', { userId: user.id, email, ip });
}

// ---------------------------------------------------------------------------
// 2) The emailed link leads to a page that posts { token, password } here.
//    Works for both the first password and a reset. The database function does the
//    atomic part: burn the token, store the hash, activate the account, end all sessions.
// ---------------------------------------------------------------------------
router.post('/set-password', setPasswordLimiter, async (req, res) => {
  const { token, password } = req.body ?? {};
  if (!isToken(token)) return res.status(400).json(TOKEN_FAILED);

  const tokenHash = sha256(token);

  // Cheap check first, so junk tokens never trigger an expensive Argon2 hash.
  const { rows } = await webdb.query(
    `SELECT t.purpose, u.email
       FROM auth_tokens t
       JOIN users u ON u.id = t.user_id
      WHERE t.token_hash = $1
        AND t.used_at IS NULL
        AND t.expires_at > now()
        AND u.status <> 'disabled'`,
    [tokenHash],
  );
  if (!rows[0]) return res.status(400).json(TOKEN_FAILED);

  const problem = passwordProblem(password, rows[0].email);
  if (problem) return res.status(400).json({ error: problem });

  const hash = await hashPassword(password); // salted automatically

  const result = await webdb.query(
    'SELECT use_token_set_password($1, $2::token_purpose, $3) AS user_id',
    [tokenHash, rows[0].purpose, hash],
  );
  if (result.rows[0].user_id === null) return res.status(400).json(TOKEN_FAILED);

  res.json({ message: 'Your password has been saved. You can now log in.' });
});

// ---------------------------------------------------------------------------
// 3) Login
// ---------------------------------------------------------------------------
router.post('/login', loginLimiter, async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const password = req.body?.password;
  const ip = req.ip ?? null;

  if (!email || typeof password !== 'string' || password.length === 0 || password.length > security.maxPasswordLength) {
    return res.status(401).json(LOGIN_FAILED);
  }

  const { rows } = await webdb.query(
    `SELECT id, password_hash, status, (locked_until IS NOT NULL AND locked_until > now()) AS locked
       FROM users
      WHERE email = $1`,
    [email],
  );
  const user = rows[0];

  // Unknown, pending, disabled or locked: do equal work, give the same answer.
  if (!user || user.status !== 'active' || !user.password_hash || user.locked) {
    await dummyVerify(password);
    await audit(user?.locked ? 'login_blocked_locked' : 'login_failed', { userId: user?.id, email, ip });
    return res.status(401).json(LOGIN_FAILED);
  }

  if (!(await verifyPassword(user.password_hash, password))) {
    // Atomic counter; locks the account once the limit is reached.
    await webdb.query(
      `UPDATE users
          SET failed_logins = failed_logins + 1,
              locked_until = CASE WHEN failed_logins + 1 >= $2
                                  THEN now() + make_interval(mins => $3)
                                  ELSE locked_until END
        WHERE id = $1`,
      [user.id, security.maxFailedLogins, security.lockMinutes],
    );
    await audit('login_failed', { userId: user.id, email, ip });
    return res.status(401).json(LOGIN_FAILED);
  }

  await webdb.query(
    'UPDATE users SET failed_logins = 0, locked_until = NULL, last_login_at = now() WHERE id = $1',
    [user.id],
  );

  // Upgrade the stored hash if the Argon2 settings were raised since it was created.
  if (needsRehash(user.password_hash)) {
    const upgraded = await hashPassword(password);
    await webdb.query('UPDATE users SET password_hash = $1 WHERE id = $2', [upgraded, user.id]);
  }

  // A brand-new session on every login (prevents session fixation).
  const sessionToken = newToken();
  await webdb.query(
    `INSERT INTO sessions (user_id, token_hash, ip, user_agent, expires_at)
     VALUES ($1, $2, $3, $4, now() + make_interval(hours => $5))`,
    [user.id, sha256(sessionToken), ip, (req.get('user-agent') ?? '').slice(0, 300), security.sessionTtlHours],
  );
  await audit('login_ok', { userId: user.id, email, ip });

  res.cookie(COOKIE_NAME, sessionToken, sessionCookieOptions());
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// 4) Logout
// ---------------------------------------------------------------------------
router.post('/logout', requireAuth, async (req, res) => {
  await webdb.query('DELETE FROM sessions WHERE id = $1', [req.sessionId]);
  await audit('logout', { userId: req.user.id, ip: req.ip ?? null });
  res.clearCookie(COOKIE_NAME, clearCookieOptions());
  res.json({ ok: true });
});

export default router;
