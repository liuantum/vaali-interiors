// POST /api/logout: ends the admin session.
import {send, clearCookie} from './_lib.js';
export default function handler(req, res) { res.setHeader('Set-Cookie', clearCookie); send(res, 200, {ok: true}); }
