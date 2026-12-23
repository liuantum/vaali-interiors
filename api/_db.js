// MySQL storage. Everything is kept as JSON records grouped by kind (leads, quotes, projects…),
// plus a table for uploaded photos and one for the admin account. The tables are created on first use.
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
    await pool.query('CREATE TABLE IF NOT EXISTS vaali_records (kind VARCHAR(40) NOT NULL, id VARCHAR(190) NOT NULL, data LONGTEXT NOT NULL, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, PRIMARY KEY (kind, id)) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin');
    await pool.query('CREATE TABLE IF NOT EXISTS vaali_photos (id CHAR(36) NOT NULL PRIMARY KEY, type VARCHAR(40) NOT NULL, data MEDIUMBLOB NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin');
    await pool.query('CREATE TABLE IF NOT EXISTS vaali_admins (id TINYINT UNSIGNED NOT NULL PRIMARY KEY, email VARCHAR(190) NOT NULL, password_hash VARCHAR(255) NOT NULL, session_key CHAR(64) NOT NULL, reset_hash CHAR(64) NULL, reset_expires BIGINT NULL, site_url VARCHAR(255) NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin');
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

export const savePhoto = (id, type, data) => run('INSERT INTO vaali_photos (id, type, data) VALUES (?, ?, ?)', [id, type, data]);
export const getPhoto = async id => (await run('SELECT type, data FROM vaali_photos WHERE id = ?', [id]))[0] || null;

// The admin account is always row 1, so two first sign-ins at once cannot create two accounts.
export const getAdmin = async () => (await run('SELECT * FROM vaali_admins WHERE id = 1'))[0] || null;
export const addAdmin = (email, hash, key) => run('INSERT IGNORE INTO vaali_admins (id, email, password_hash, session_key) VALUES (1, ?, ?, ?)', [email, hash, key]);
export const updateAdmin = fields => run('UPDATE vaali_admins SET ? WHERE id = 1', [fields]);
