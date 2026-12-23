// POST /api/upload (raw image body): saves a photo in the uploads folder.
import crypto from 'node:crypto';
import {saveUpload} from './_files.js';
import {hasStore, send} from './_lib.js';
import {currentAdmin} from './_account.js';
const MAX = 8e6, EXT = {'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif'};
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  if (!hasStore()) return send(res, 503, {error: 'Connect the MySQL database first'});
  if (!(await currentAdmin(req).catch(() => null))) return send(res, 401, {error: 'Please sign in again'});
  const type = String(req.headers['content-type'] || '');
  if (!Object.hasOwn(EXT, type)) return send(res, 415, {error: 'Upload a JPEG, PNG, WebP or GIF image'});
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX) return send(res, 413, {error: 'Photo is too large'}); chunks.push(c); }
  if (!size) return send(res, 400, {error: 'The photo is empty'});
  try {
    const name = crypto.randomUUID() + '.' + EXT[type];
    await saveUpload(name, Buffer.concat(chunks));
    send(res, 200, {url: '/uploads/' + name});
  } catch (e) { console.error('Upload:', e.message); send(res, 500, {error: 'The photo could not be saved. Check the uploads folder in Hostinger.'}); }
}
