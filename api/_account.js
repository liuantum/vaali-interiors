// The admin account: one row in vaali_admins with a hashed password, plus sessions and reset links.
import crypto from 'node:crypto';
import {promisify} from 'node:util';
import * as db from './_db.js';

const scrypt = promisify(crypto.scrypt), COST = {N: 16384, r: 8, p: 5};
const DAYS = 7, RESET_MINUTES = 30;
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const newKey = () => crypto.randomBytes(32).toString('hex');

async function hash(password, salt = crypto.randomBytes(16).toString('hex')) {
  return salt + ':' + (await scrypt(password, salt, 64, COST)).toString('hex');
}
const matches = async (password, stored) => same(await hash(password, stored.split(':')[0]), stored);

export const okEmail = e => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(e) && e.length <= 190;
export const tidyEmail = e => String(e || '').trim().toLowerCase();
// Returns what is wrong with a new password, or an empty string.
export const passwordProblem = p => typeof p !== 'string' || p.length < 10 ? 'Use at least 10 characters for the new password' : p.length > 200 ? 'That password is too long' : '';
export const setupPassword = () => process.env.ADMIN_PASSWORD || '';

// Signs in. While there is no account yet, ADMIN_PASSWORD creates it with the email that was typed.
export async function signIn(email, password) {
  email = tidyEmail(email); password = String(password || '');
  let a = await db.getAdmin();
  if (!a) {
    if (!setupPassword() || !okEmail(email) || !same(sha(password), sha(setupPassword()))) return null;
    await db.addAdmin(email, await hash(password), newKey());
    a = await db.getAdmin();
  }
  // The password is checked even when the email is wrong, so the response time gives nothing away.
  const good = await matches(password, a.password_hash);
  return good && a.email === email ? a : null;
}
export const checkPassword = (a, password) => matches(String(password || ''), a.password_hash);
// A new session key signs out every device, and any unused reset link stops working.
export async function setPassword(a, password) {
  await db.updateAdmin({password_hash: await hash(password), session_key: newKey(), reset_hash: null, reset_expires: null});
  return db.getAdmin();
}
export const setEmail = email => db.updateAdmin({email, reset_hash: null, reset_expires: null});

// ----- sessions (signed cookie) -----
const sign = (a, exp) => crypto.createHmac('sha256', a.session_key + '|' + (process.env.SESSION_SECRET || '')).update('admin:' + exp).digest('base64url');
export function sessionCookie(a) {
  const exp = Date.now() + DAYS * 864e5;
  return `vaali_admin=${exp}.${sign(a, exp)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DAYS * 86400}`;
}
export const clearCookie = 'vaali_admin=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0';
// The signed-in admin, or null.
export async function currentAdmin(req) {
  const [, exp, sig] = /(?:^|;\s*)vaali_admin=(\d+)\.([\w-]+)/.exec(req.headers.cookie || '') || [];
  if (!sig || Number(exp) < Date.now()) return null;
  const a = await db.getAdmin();
  return a && same(sig, sign(a, exp)) ? a : null;
}

// ----- reset links -----
// Only a hash of the token is stored, so a copy of the database cannot be used to reset the password.
export async function newResetToken() {
  const token = crypto.randomBytes(32).toString('base64url');
  await db.updateAdmin({reset_hash: sha(token), reset_expires: Date.now() + RESET_MINUTES * 6e4});
  return token;
}
export async function adminForToken(token) {
  const a = await db.getAdmin();
  return a?.reset_hash && Number(a.reset_expires) > Date.now() && same(sha(String(token || '')), a.reset_hash) ? a : null;
}
