import fs from 'node:fs';
import pg from 'pg';
import { config } from './config.js';

// Return DATE columns as 'YYYY-MM-DD' strings, not JS Dates (avoids time-zone day shifts).
pg.types.setTypeParser(pg.types.builtins.DATE, (value) => value);

const ssl = config.dbSslCa
  ? { ca: fs.readFileSync(config.dbSslCa, 'utf8'), rejectUnauthorized: true }
  : undefined;

function makePool(settings, name, extra = {}) {
  const pool = new pg.Pool({
    ...settings,
    ssl,
    max: config.dbPoolMax,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    statement_timeout: 10_000,
    application_name: `vet-portal-${name}`,
    ...extra,
  });
  pool.on('error', (err) => console.error(`[${name}] idle client error:`, err.message));
  return pool;
}

// Login data: the API may read and write here (within the grants of the web_app role).
export const webdb = makePool(config.webdb, 'webdb');

// Vet records: read-only role, and the session itself is also forced read-only (defence in depth).
export const vetdb = makePool(config.vetdb, 'vetdb', {
  options: '-c default_transaction_read_only=on',
});
