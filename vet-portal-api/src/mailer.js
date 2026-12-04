import nodemailer from 'nodemailer';
import { config } from './config.js';

const transport = config.smtp.host
  ? nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined,
    })
  : null;

export async function sendPasswordLink({ to, firstName, token, purpose }) {
  const link = `${config.appOrigin}/set-password?token=${encodeURIComponent(token)}`;
  const minutes = config.security.tokenTtlMinutes;
  const first = purpose === 'set_password';

  const subject = first ? 'Create your password' : 'Reset your password';
  const intro = first
    ? 'Use the link below to create the password for your pet portal account.'
    : 'Use the link below to choose a new password.';
  const text =
    `Hello ${firstName},\n\n${intro}\n\n${link}\n\n` +
    `This link works once and expires in ${minutes} minutes. ` +
    `If you did not ask for it, ignore this email and nothing will change.\n`;

  if (!transport) {
    // Development only (config.js refuses to start in production without SMTP).
    console.log(`\n[dev mail] To: ${to}\nSubject: ${subject}\n\n${text}`);
    return;
  }
  await transport.sendMail({ from: config.smtp.from, to, subject, text });
}
