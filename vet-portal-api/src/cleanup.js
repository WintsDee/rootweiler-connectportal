// Deletes expired tokens and sessions. Run it from cron, e.g. every night:
//   0 3 * * *  cd /opt/vet-portal-api && /usr/bin/node src/cleanup.js
import { webdb } from './db.js';

const tokens = await webdb.query("DELETE FROM auth_tokens WHERE expires_at < now() - interval '7 days'");
const sessions = await webdb.query('DELETE FROM sessions WHERE expires_at < now()');
console.log(`Removed ${tokens.rowCount} old tokens and ${sessions.rowCount} expired sessions.`);

await webdb.end();
