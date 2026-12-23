// POST /api/upload (raw image body): stores a photo in MySQL, because Hostinger replaces the app's files on every deploy.
import crypto from 'node:crypto';
import {savePhoto} from './_db.js';
import {hasStore, send} from './_lib.js';
import {currentAdmin} from './_account.js';
const MAX = 8e6;
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  if (!hasStore()) return send(res, 503, {error: 'Connect the MySQL database to upload photos'});
  if (!(await currentAdmin(req).catch(() => null))) return send(res, 401, {error: 'Please sign in again'});
  const type = String(req.headers['content-type'] || '');
  if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) return send(res, 415, {error: 'Upload a JPEG, PNG, WebP or GIF image'});
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX) return send(res, 413, {error: 'Photo is too large'}); chunks.push(c); }
  if (!size) return send(res, 400, {error: 'The photo is empty'});
  try {
    const id = crypto.randomUUID();
    await savePhoto(id, type, Buffer.concat(chunks));
    send(res, 200, {url: '/api/photo/' + id});
  } catch (e) { console.error('Upload:', e.message); send(res, 500, {error: 'Upload failed. Please try again.'}); }
}
