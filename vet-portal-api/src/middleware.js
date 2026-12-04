import { config } from './config.js';
import { webdb } from './db.js';
import { sha256 } from './crypto.js';

// "__Host-" cookies must be Secure, so the prefix is only used in production (HTTPS).
export const COOKIE_NAME = config.isProd ? '__Host-sid' : 'sid';

export const sessionCookieOptions = () => ({
  httpOnly: true, // not readable by page JavaScript
  secure: config.isProd,
  sameSite: 'strict',
  path: '/',
  maxAge: config.security.sessionTtlHours * 3600 * 1000,
});

export const clearCookieOptions = () => {
  const { maxAge, ...rest } = sessionCookieOptions();
  return rest;
};

// A 32-byte base64url token is exactly 43 characters.
const TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;
export const isToken = (value) => typeof value === 'string' && TOKEN_RE.test(value);

// CSRF defence in depth (on top of SameSite=Strict): a browser always sends Origin on
// cross-site POSTs, so reject any state-changing request that comes from another origin.
export function sameOrigin(req, res, next) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return next();
  const origin = req.get('origin');
  if (origin && origin !== config.appOrigin) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
}

export async function requireAuth(req, res, next) {
  const raw = req.cookies?.[COOKIE_NAME];
  if (!isToken(raw)) return res.status(401).json({ error: 'Not authenticated' });

  const { rows } = await webdb.query(
    `SELECT s.id AS session_id, u.id AS user_id, u.email, u.vet_owner_id
       FROM sessions s
       JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = $1
        AND s.expires_at > now()
        AND u.status = 'active'`,
    [sha256(raw)],
  );
  if (!rows[0]) {
    res.clearCookie(COOKIE_NAME, clearCookieOptions());
    return res.status(401).json({ error: 'Not authenticated' });
  }

  req.sessionId = rows[0].session_id;
  req.user = { id: rows[0].user_id, email: rows[0].email, vetOwnerId: rows[0].vet_owner_id };
  next();
}
