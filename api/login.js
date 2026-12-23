// POST /api/login {password}: starts an admin session.
import {send, body, checkPassword, passwordSet, sessionCookie, limit, ip} from './_lib.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  if (!passwordSet()) return send(res, 503, {error: 'ADMIN_PASSWORD is not set on the server yet'});
  // The second, site-wide limit holds even if a caller fakes its address.
  try { if (!(await limit('login', ip(req), 10, 900)) || !(await limit('login', 'all', 200, 900))) return send(res, 429, {error: 'Too many tries. Wait 15 minutes.'}); } catch {}
  const b = await body(req);
  if (!checkPassword(b.password)) return send(res, 401, {error: 'Wrong password'});
  res.setHeader('Set-Cookie', sessionCookie());
  send(res, 200, {ok: true});
}
