// MySQL storage. Everything is kept as JSON records grouped by kind (leads, quotes, projects…),
// plus one table for the admin account. The tables come from database.sql and are created on first use.
import {readFile} from 'node:fs/promises';
import mysql from 'mysql2/promise';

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
    for (const table of sql.replace(/^--.*$/gm, '').split(';')) if (table.trim()) await pool.query(table);
  })().catch(e => { ready = null; console.error('Database:', e.code || '', e.message); throw e; });
  return ready;
}
async function run(sql, args = []) { await open(); return (await pool.query(sql, args))[0]; }
export const storeWorks = () => open().then(() => run('SELECT 1')).then(() => true, () => false);

const parse = s => { try { return JSON.parse(s); } catch { return null; } };
export const get = async (kind, id) => { const [r] = await run('SELECT data FROM vaali_records WHERE kind = ? AND id = ?', [kind, id]); return r ? parse(r.data) : null; };
export const has = async (kind, id) => (await run('SELECT 1 FROM vaali_records WHERE kind = ? AND id = ?', [kind, id])).length > 0;
export const setMany = (kind, pairs) => pairs.length ? run('INSERT INTO vaali_records (kind, id, data) VALUES ? ON DUPLICATE KEY UPDATE data = VALUES(data)', [pairs.map(([id, v]) => [kind, id, JSON.stringify(v ?? null)])]) : null;
export const set = (kind, id, v) => setMany(kind, [[id, v]]);
export const del = (kind, id) => run('DELETE FROM vaali_records WHERE kind = ? AND id = ?', [kind, id]);
export async function all(kind) {
  const o = {};
  for (const r of await run('SELECT id, data FROM vaali_records WHERE kind = ?', [kind])) { const v = parse(r.data); if (v !== null) o[r.id] = v; }
  return o;
}
// Adds one and returns the new value. The read uses the same connection, so two requests never get the same number.
export async function increment(kind, id) {
  await open();
  const c = await pool.getConnection();
  try {
    await c.query('INSERT INTO vaali_records (kind, id, data) VALUES (?, ?, LAST_INSERT_ID(1)) ON DUPLICATE KEY UPDATE data = LAST_INSERT_ID(data + 1)', [kind, id]);
    return Number((await c.query('SELECT LAST_INSERT_ID() AS n'))[0][0].n);
  } finally { c.release(); }
}
// Drops counters from old rate-limit windows.
export const clearOld = (kind, seconds) => run('DELETE FROM vaali_records WHERE kind = ? AND updated_at < NOW() - INTERVAL ? SECOND', [kind, seconds]);


// The admin account is always row 1, so two first sign-ins at once cannot create two accounts.
export const getAdmin = async () => (await run('SELECT * FROM vaali_admins WHERE id = 1'))[0] || null;
export const addAdmin = (email, hash, key) => run('INSERT IGNORE INTO vaali_admins (id, email, password_hash, session_key) VALUES (1, ?, ?, ?)', [email, hash, key]);
export const updateAdmin = fields => run('UPDATE vaali_admins SET ? WHERE id = 1', [fields]);
