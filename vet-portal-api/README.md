# Vet portal API (Node.js)

Login API for the `webdb` / `vetdb` schema: first-time password creation, login, password reset,
logout and "my animals". It runs on the **web server**, never on the database server.

## Setup

```bash
node -v            # needs Node 20 or newer (Kali: sudo apt install nodejs npm, or use nvm)
npm install
cp .env.example .env
chmod 600 .env     # then edit .env: set WEBDB_PASSWORD, VETDB_PASSWORD, APP_ORIGIN, SMTP_*
npm start
```

The passwords in `.env` are the ones you typed with `\password` for the `web_app` and `vet_reader` roles.
Without `SMTP_HOST`, emailed links are printed in the console (development only).

## Endpoints

| Method | Path | Body | Purpose |
|---|---|---|---|
| POST | `/api/auth/request-link` | `{ "email" }` | First login AND "forgot password": emails a one-time link |
| POST | `/api/auth/set-password` | `{ "token", "password" }` | Saves the password from the emailed link |
| POST | `/api/auth/login` | `{ "email", "password" }` | Starts a session (HttpOnly cookie) |
| POST | `/api/auth/logout` | none | Ends the session |
| GET | `/api/me` | | Current user |
| GET | `/api/me/animals` | | The owner's animals, read from `vetdb` |
| GET | `/api/health` | | Liveness check |

### Try it

```bash
curl -i -X POST localhost:3000/api/auth/request-link -H 'Content-Type: application/json' \
     -d '{"email":"test.owner@example.com"}'
# copy the token from the link printed in the console, then:
curl -X POST localhost:3000/api/auth/set-password -H 'Content-Type: application/json' \
     -d '{"token":"PASTE_TOKEN","password":"a long password 2026"}'
curl -i -c jar.txt -X POST localhost:3000/api/auth/login -H 'Content-Type: application/json' \
     -d '{"email":"test.owner@example.com","password":"a long password 2026"}'
curl -b jar.txt localhost:3000/api/me/animals
```

## What your website must do

1. A page that asks for an email and calls `/api/auth/request-link`. Show the returned message as is.
2. A page at `/set-password` (the emailed link is `APP_ORIGIN/set-password?token=...`) that reads the
   `token` from the URL, asks for a new password, and posts both to `/api/auth/set-password`.
3. A login page that posts to `/api/auth/login`, then shows `/api/me/animals`.
4. Serve the website and the API from the **same origin** (reverse proxy `/api` to this process), so the
   strict cookie works and no CORS setup is needed. Always use HTTPS in production.

## Security behaviour

- Passwords: Argon2id with a random salt per password (stored inside the hash string); hashed in Node,
  never in SQL. Hashes are upgraded automatically at login if you raise the Argon2 settings.
- Reset/first-password tokens and session IDs: 256-bit random values; only their SHA-256 is stored.
  Tokens are single-use, expire (60 min), and only the newest link works.
- The same reply is sent whether or not an email belongs to a client, and the work happens after the
  reply, so neither text nor timing reveals who is a client. One email per account per 2 minutes.
- Login: generic error message, equal work for unknown/pending/locked accounts, lockout after 5 failures
  for 15 minutes, per-IP rate limits on every sensitive route.
- Setting or resetting a password ends all existing sessions (done in the database function).
- The vet owner ID comes from the server-side session, so a user can only read their own animals.
  The vet connection is a SELECT-only role and the session is also forced read-only.
- The `note` column is **not** returned to clients (it may hold internal comments). Add `a.note` to the
  query in `src/routes/me.js` if you want it shown.
- Cookie: HttpOnly, Secure (production), SameSite=Strict, plus an Origin check on every POST.

## Production checklist

- `NODE_ENV=production`, `TRUST_PROXY=1` behind Caddy/nginx, `APP_ORIGIN=https://...`, real SMTP.
- Database TLS: set `DB_SSL_CA` and use `hostssl` rules in `pg_hba.conf`.
- Run `src/cleanup.js` nightly from cron to delete expired tokens and sessions.
- Run it as a service (systemd) under its own unprivileged user.
- Run `npm audit` regularly and keep dependencies updated.
- Not included, worth adding later: a breached-password check (Have I Been Pwned), 2FA (TOTP),
  and an admin screen to disable accounts.
