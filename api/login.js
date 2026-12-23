// POST /api/login {email, password}: starts an admin session.
import {send, body, limit, ip} from './_lib.js';
import {signIn, sessionCookie} from './_account.js';
import {updateAdmin} from './_db.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  try {
    // The second, site-wide limit holds even if a caller fakes its address.
    if (!(await limit('login', ip(req), 10, 900)) || !(await limit('login', 'all', 200, 900))) return send(res, 429, {error: 'Too many tries. Wait 15 minutes.'});
    const b = await body(req), a = await signIn(b.email, b.password);
    if (!a) return send(res, 401, {error: 'Wrong email or password'});
    // Reset emails link to the address the admin last signed in from, never to one an anonymous visitor sends.
    const origin = String(req.headers.origin || '');
    if (/^https?:\/\/[\w.:-]+$/.test(origin) && origin !== a.site_url) await updateAdmin({site_url: origin});
    res.setHeader('Set-Cookie', sessionCookie(a));
    send(res, 200, {ok: true});
  } catch (e) {
    console.error('login', e.message);
    send(res, 503, {error: 'The database is not answering. Please try again in a minute.'});
  }
}
