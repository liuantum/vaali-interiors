// Sends email through the SMTP account set in the environment variables.
import nodemailer from 'nodemailer';

const env = process.env;
export const mailSet = () => !!(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD);
export function sendMail(to, subject, text, more = {}) {
  if (!mailSet()) throw Object.assign(new Error('Email is not set up'), {status: 503});
  const port = Number(env.SMTP_PORT) || 465;
  const t = nodemailer.createTransport({
    host: env.SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: {user: env.SMTP_USER, pass: env.SMTP_PASSWORD},
    connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000
  });
  return t.sendMail({from: {name: 'VAALI Design and Build', address: env.SMTP_FROM || env.SMTP_USER}, to, subject, text, ...more});
}
