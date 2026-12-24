// POST /api/password {action: 'forgot', email}: emails a reset link.
// POST /api/password {action: 'reset', token, password}: sets a new password and signs in.
import {send, body, limit, ip} from './_lib.js';
import {adminForToken, newResetToken, passwordProblem, sessionCookie, setPassword, tidyEmail} from './_account.js';
import {getAdmin} from './_db.js';
import {mailSet, sendMail} from './_mail.js';

async function emailLink(email) {
  const a = await getAdmin();
  let site = (process.env.SITE_URL || a?.site_url || '').replace(/\/+$/, '');
  // The temporary Hostinger address stopped working when the real domain was connected.
  if (/\.hostingersite\.com$/.test(site)) site = 'https://vaalienterprises.com';
  if (!a || a.email !== email || !site) return;
  // The token sits after the #, so it never reaches server logs.
  const link = `${site}/admin#reset=${await newResetToken()}`;
  await sendMail(a.email, 'Reset your Vaali admin password', `Hello,\n\nUse this link to choose a new password for the Vaali admin:\n\n${link}\n\nIt works once and expires in 30 minutes. If you did not ask for this, ignore this email and your password stays the same.\n\nVAALI Design and Build`);
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  const b = await body(req);
  try {
    if (b.action === 'forgot') {
      if (!mailSet()) return send(res, 503, {error: 'Reset emails are not set up on this website yet'});
      if (!(await limit('forgot', ip(req), 5, 900)) || !(await limit('forgot', 'all', 20, 3600))) return send(res, 429, {error: 'Too many requests. Please try again later.'});
      // Answers at once and the same way every time, so nobody can find out which email is the admin's.
      emailLink(tidyEmail(b.email)).catch(e => console.error('Reset email not sent:', e.code || '', e.message));
      return send(res, 200, {ok: true});
    }
    if (b.action === 'reset') {
      if (!(await limit('reset', ip(req), 20, 900))) return send(res, 429, {error: 'Too many tries. Wait 15 minutes.'});
      const a = await adminForToken(b.token);
      if (!a) return send(res, 400, {error: 'This link has expired or was already used. Ask for a new one.'});
      const problem = passwordProblem(b.password);
      if (problem) return send(res, 400, {error: problem});
      res.setHeader('Set-Cookie', sessionCookie(await setPassword(a, b.password)));
      return send(res, 200, {ok: true});
    }
    send(res, 400, {error: 'Unknown action'});
  } catch (e) {
    console.error('password', e.message);
    send(res, 503, {error: 'The database is not answering. Please try again in a minute.'});
  }
}
