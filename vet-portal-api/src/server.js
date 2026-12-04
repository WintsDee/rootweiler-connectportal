import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import { webdb, vetdb } from './db.js';
import { sameOrigin } from './middleware.js';
import authRoutes from './routes/auth.js';
import meRoutes from './routes/me.js';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', config.trustProxy);

app.use(helmet());
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store'); // never cache personal data or auth responses
  next();
});
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use('/api', sameOrigin);

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/me', meRoutes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// Express 5 forwards errors from async handlers here automatically.
app.use((err, req, res, next) => {
  if (err.status && err.status < 500) return res.status(err.status).json({ error: 'Invalid request' });
  console.error(err); // details stay in the server log, never in the response
  res.status(500).json({ error: 'Server error' });
});

await webdb.query('SELECT 1');
await vetdb.query('SELECT 1');

const server = app.listen(config.port, config.host, () => {
  console.log(`API listening on http://${config.host}:${config.port}`);
});

async function shutdown() {
  server.close();
  await Promise.allSettled([webdb.end(), vetdb.end()]);
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
