// POST /api/logout: ends the admin session.
import {send} from './_lib.js';
import {clearCookie} from './_account.js';
export default function handler(req, res) { res.setHeader('Set-Cookie', clearCookie); send(res, 200, {ok: true}); }
