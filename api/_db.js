// MySQL storage. The tables come from database.sql and are created on first use. Records are kept as JSON in "data";
// COLUMNS copies the useful parts into normal columns, so the tables can be read and searched in phpMyAdmin.
import {readFile} from 'node:fs/promises';
import mysql from 'mysql2/promise';
import '../assets/js/quotation.js';

const env = process.env;
export const hasStore = () => !!(env.DATABASE_URL || (env.DB_NAME && env.DB_USER));
let pool, ready;
function connect() {
  const base = {connectionLimit: 5, charset: 'utf8mb4', enableKeepAlive: true};
  // 127.0.0.1 rather than localhost: newer Node versions resolve localhost to IPv6, which Hostinger's MySQL rejects.
  return mysql.createPool(env.DATABASE_URL ? {uri: env.DATABASE_URL, ...base} : {host: env.DB_HOST || '127.0.0.1', port: Number(env.DB_PORT) || 3306, user: env.DB_USER, password: env.DB_PASSWORD || '', database: env.DB_NAME, ...base});
}
function open() {
  if (!hasStore()) return Promise.reject(Object.assign(new Error('Database is not connected'), {status: 503}));
  pool ||= connect();
  ready ||= (async () => {
    const sql = await readFile(new URL('../database.sql', import.meta.url), 'utf8');
    for (const statement of sql.replace(/^--.*$/gm, '').split(';')) if (statement.trim()) await pool.query(statement);
  })().catch(e => { ready = null; console.error('Database:', e.code || '', e.message); throw e; });
  return ready;
}
async function run(sql, args = []) { await open(); return (await pool.query(sql, args))[0]; }
export const storeWorks = () => open().then(() => run('SELECT 1')).then(() => true, () => false);

const parse = s => { try { return JSON.parse(s); } catch { return null; } };
const text = (v, max = 190) => v === undefined || v === null || v === '' ? null : String(v).slice(0, max);
const money = v => Number.isFinite(Number(v)) ? Math.min(999999999999, Math.max(-999999999999, Number(v))) : null;
const whole = v => Math.min(2147483647, Math.max(0, Math.round(Number(v)) || 0));
const day = v => { const d = /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? new Date(v) : NaN; return d > 0 && d.toISOString().startsWith(v) ? v : null; };
const shown = d => d.published === false ? 0 : 1;
const COLUMNS = {
  leads: ['vaali_enquiries', d => ({type: text(d.kind, 20), name: text(d.name), phone: text(d.phone, 40), email: text(d.email), city: text(d.city), project: text(d.type || d.quote?.scope), budget: text(d.budget, 80), message: text(d.message, 4000), estimate_total: d.quote ? money(d.quote.total) : null, quotation_id: text(d.quotation, 60)})],
  meta: ['vaali_enquiry_followups', d => ({status: text(d.status, 20), follow_up: day(d.follow), note: text(d.note, 4000)})],
  quotes: ['vaali_quotations', d => { const t = globalThis.VQ.totals(d); return {number: text(d.no, 40), stage: text(d.stage, 20), revision: whole(d.rev), customer: text(d.customer?.name), phone: text(d.customer?.phone, 40), email: text(d.customer?.email), property: text(d.property), city: text(d.city), project: text(d.type), subtotal: money(t.subtotal), discount: money(t.discount), gst: money(t.gst), total: money(t.total), quote_date: day(d.date), valid_until: day(d.validUntil), enquiry_id: text(d.leadId, 60)}; }],
  qreply: ['vaali_quotation_replies', d => ({answer: text(d.action, 20), name: text(d.name), message: text(d.message, 4000), revision: whole(d.rev), total: money(d.total)})],
  contacts: ['vaali_contacts', d => ({name: text(d.name), type: text(d.type, 40), phone: text(d.phone, 40), email: text(d.email), company: text(d.company), city: text(d.city)})],
  projects: ['vaali_projects', d => ({title: text(d.title), category: text(d.category, 80), published: shown(d), featured: d.featured ? 1 : 0})],
  gallery: ['vaali_gallery', d => ({url: text(d.url, 500), caption: text(d.caption), category: text(d.category, 80), published: shown(d)})],
  doc: ['vaali_settings', () => ({})]
};
const table = kind => COLUMNS[kind][0];
export const get = async (kind, id) => { const [r] = await run('SELECT data FROM ?? WHERE id = ?', [table(kind), id]); return r ? parse(r.data) : null; };
export const has = async (kind, id) => (await run('SELECT 1 FROM ?? WHERE id = ?', [table(kind), id])).length > 0;
export async function setMany(kind, pairs) {
  if (!pairs.length) return;
  const [name, columns] = COLUMNS[kind], rows = pairs.map(([id, v]) => ({id, ...columns(v || {}), data: JSON.stringify(v ?? null)})), keys = Object.keys(rows[0]);
  await run(`INSERT INTO ?? (??) VALUES ? ON DUPLICATE KEY UPDATE ${keys.slice(1).map(k => mysql.format('?? = VALUES(??)', [k, k])).join(', ')}`, [name, keys, rows.map(Object.values)]);
}
export const set = (kind, id, v) => setMany(kind, [[id, v]]);
export const del = (kind, id) => run('DELETE FROM ?? WHERE id = ?', [table(kind), id]);
export async function all(kind) {
  const o = {};
  for (const r of await run('SELECT id, data FROM ??', [table(kind)])) { const v = parse(r.data); if (v !== null) o[r.id] = v; }
  return o;
}

// Quotation views: {id: {views, last}}.
export const addView = id => run('INSERT INTO vaali_quotation_views (id, views) VALUES (?, 1) ON DUPLICATE KEY UPDATE views = views + 1', [id]);
export const allViews = async () => Object.fromEntries((await run('SELECT id, views, UNIX_TIMESTAMP(last_viewed) AS last FROM vaali_quotation_views')).map(r => [r.id, {views: r.views, last: r.last * 1000}]));
export const delViews = id => run('DELETE FROM vaali_quotation_views WHERE id = ?', [id]);

// Adds one and returns the new value. The read uses the same connection, so two requests never get the same number.
export async function increment(id) {
  await open();
  const c = await pool.getConnection();
  try {
    await c.query('INSERT INTO vaali_counters (id, value) VALUES (?, LAST_INSERT_ID(1)) ON DUPLICATE KEY UPDATE value = LAST_INSERT_ID(value + 1)', [id]);
    return Number((await c.query('SELECT LAST_INSERT_ID() AS n'))[0][0].n);
  } finally { c.release(); }
}
// Drops counters from old rate-limit windows.
export const clearLimits = () => run("DELETE FROM vaali_counters WHERE id LIKE 'limit:%' AND updated_at < NOW() - INTERVAL 1 DAY");

// The admin account is always row 1, so two first sign-ins at once cannot create two accounts.
export const getAdmin = async () => (await run('SELECT * FROM vaali_admins WHERE id = 1'))[0] || null;
export const addAdmin = (email, hash, key) => run('INSERT IGNORE INTO vaali_admins (id, email, password_hash, session_key) VALUES (1, ?, ?, ?)', [email, hash, key]);
export const updateAdmin = fields => run('UPDATE vaali_admins SET ? WHERE id = 1', [fields]);
