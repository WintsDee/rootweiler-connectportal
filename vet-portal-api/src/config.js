import 'dotenv/config';

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function int(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const n = Number.parseInt(raw, 10);
  if (Number.isNaN(n)) throw new Error(`${name} must be a number`);
  return n;
}

function database(prefix) {
  return {
    host: required(`${prefix}_HOST`),
    port: int(`${prefix}_PORT`, 5432),
    database: required(`${prefix}_NAME`),
    user: required(`${prefix}_USER`),
    password: required(`${prefix}_PASSWORD`),
  };
}

const isProd = process.env.NODE_ENV === 'production';

export const config = {
  isProd,
  host: process.env.HOST || '127.0.0.1', // listen on localhost; the reverse proxy is the public face
  port: int('PORT', 3000),
  appOrigin: required('APP_ORIGIN').replace(/\/+$/, ''), // e.g. https://portal.example.com
  trustProxy: int('TRUST_PROXY', 0), // set to 1 when running behind Caddy/nginx

  webdb: database('WEBDB'),
  vetdb: database('VETDB'),
  dbSslCa: process.env.DB_SSL_CA || null, // path to the CA certificate for verified TLS to PostgreSQL
  dbPoolMax: int('DB_POOL_MAX', 10),

  // Argon2id. These are OWASP's minimum values; raise memory/time as far as your server allows.
  argon2: {
    memoryCost: int('ARGON2_MEMORY_KIB', 19456),
    timeCost: int('ARGON2_TIME_COST', 2),
    parallelism: int('ARGON2_PARALLELISM', 1),
  },

  security: {
    tokenTtlMinutes: int('TOKEN_TTL_MINUTES', 60),
    sessionTtlHours: int('SESSION_TTL_HOURS', 12),
    maxFailedLogins: int('MAX_FAILED_LOGINS', 5),
    lockMinutes: int('LOCK_MINUTES', 15),
    linkCooldownSeconds: int('LINK_COOLDOWN_SECONDS', 120),
    minPasswordLength: int('MIN_PASSWORD_LENGTH', 12),
    maxPasswordLength: 128,
  },

  smtp: {
    host: process.env.SMTP_HOST || null,
    port: int('SMTP_PORT', 587),
    user: process.env.SMTP_USER || null,
    pass: process.env.SMTP_PASSWORD || null,
    from: process.env.MAIL_FROM || 'Vet portal <no-reply@example.com>',
  },
};

if (isProd && !config.smtp.host) throw new Error('SMTP_HOST is required when NODE_ENV=production');
if (isProd && !config.appOrigin.startsWith('https://')) throw new Error('APP_ORIGIN must be https:// in production');
