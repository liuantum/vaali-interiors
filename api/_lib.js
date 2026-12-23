// Shared helpers for the Vaali Design and Build API.
import crypto from 'node:crypto';
import * as db from './_db.js';

export const {hasStore, storeWorks} = db;
// Single documents (content, pricing, flags) and collections (leads, quotes, projects…).
export const getJSON = k => db.get('doc', k);
export const setJSON = (k, v) => db.set('doc', k, v);
export const hgetall = db.all, hget = db.get, hset = db.set, hsetMany = db.setMany, hdel = db.del, hhas = db.has, hincr = db.increment;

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
  const win = Math.floor(Date.now() / 1000 / seconds), n = await db.increment('limit', `${name}:${win}:${String(key).slice(0, 80)}`);
  if (n === 1 && Math.random() < .05) db.clearOld('limit', 86400).catch(() => {});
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

// Next quotation number, such as VDB-2026-0007.
export async function quoteNumber(prefix) {
  const n = await db.increment('doc', 'quoteSeq'), year = new Date(Date.now() + 5.5 * 36e5).getUTCFullYear();
  return `${String(prefix || 'VDB').replace(/[^A-Za-z0-9-]/g, '').slice(0, 10) || 'VDB'}-${year}-${String(n).padStart(4, '0')}`;
}
