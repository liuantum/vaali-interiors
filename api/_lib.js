// Shared helpers for the Vaali Interiors API (Vercel serverless functions).
import crypto from 'node:crypto';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const hasStore = () => !!(URL_ && TOKEN);
export const P = 'vaali:';

// Run one Redis command through the Upstash REST API.
export async function redis(...cmd) {
  if (!hasStore()) throw Object.assign(new Error('Storage is not connected'), {status: 503});
  const r = await fetch(URL_, {method: 'POST', headers: {Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json'}, body: JSON.stringify(cmd)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || 'Storage error');
  return j.result;
}
export const getJSON = async k => { const v = await redis('GET', P + k); return v ? JSON.parse(v) : null; };
export const setJSON = (k, v) => redis('SET', P + k, JSON.stringify(v));
export async function hgetall(k) {
  const a = (await redis('HGETALL', P + k)) || [];
  const o = {};
  for (let i = 0; i < a.length; i += 2) { try { o[a[i]] = JSON.parse(a[i + 1]); } catch {} }
  return o;
}
export const hset = (k, f, v) => redis('HSET', P + k, f, JSON.stringify(v));
export const hdel = (k, f) => redis('HDEL', P + k, f);

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
export const ip = req => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

// Simple fixed-window rate limit; returns true when allowed.
export async function limit(name, key, max, seconds) {
  if (!hasStore()) return true;
  const k = P + 'rl:' + name + ':' + key;
  const n = await redis('INCR', k);
  if (n === 1) await redis('EXPIRE', k, seconds);
  return n <= max;
}

// ----- admin session (signed cookie) -----
const SECRET = () => (process.env.SESSION_SECRET || '') + '|' + (process.env.ADMIN_PASSWORD || '');
const sign = s => crypto.createHmac('sha256', SECRET()).update(s).digest('base64url');
export const passwordSet = () => !!process.env.ADMIN_PASSWORD;
export function checkPassword(pw) {
  const a = Buffer.from(String(pw || '')), b = Buffer.from(process.env.ADMIN_PASSWORD || '');
  return passwordSet() && a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function sessionCookie() {
  const exp = Date.now() + 7 * 864e5;
  const v = exp + '.' + sign('admin:' + exp);
  return `vaali_admin=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 86400}`;
}
export const clearCookie = 'vaali_admin=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0';
export function isAdmin(req) {
  if (!passwordSet()) return false;
  const m = /(?:^|;\s*)vaali_admin=([^;]+)/.exec(req.headers.cookie || '');
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign('admin:' + exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

// Reads a JSON body whether or not the platform already parsed it.
export async function body(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = []; for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

// Trim strings and cap lengths so stored records stay small.
export function clean(v, depth = 0) {
  if (depth > 6) return null;
  if (typeof v === 'string') return v.slice(0, 4000);
  if (typeof v === 'number' || typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 200).map(x => clean(x, depth + 1));
  if (typeof v === 'object') { const o = {}; for (const k of Object.keys(v).slice(0, 100)) o[k.slice(0, 60)] = clean(v[k], depth + 1); return o; }
  return null;
}
export const safeId = (s, p) => /^[A-Za-z0-9_-]{3,60}$/.test(String(s || '')) ? String(s) : p + '-' + Date.now().toString(36) + crypto.randomBytes(3).toString('hex');
