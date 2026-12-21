// POST /api/upload?name=photo.jpg (raw image body): stores a photo in Vercel Blob.
import {put} from '@vercel/blob';
import {send, isAdmin} from './_lib.js';
export const config = {api: {bodyParser: false}};
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  if (!isAdmin(req)) return send(res, 401, {error: 'Please sign in again'});
  if (!process.env.BLOB_READ_WRITE_TOKEN) return send(res, 503, {error: 'Connect Vercel Blob storage to upload photos'});
  const type = String(req.headers['content-type'] || '');
  if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) return send(res, 415, {error: 'Upload a JPEG, PNG, WebP or GIF image'});
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 4.4e6) return send(res, 413, {error: 'Photo is too large'}); chunks.push(c); }
  try {
    const ext = type.split('/')[1].replace('jpeg', 'jpg');
    const blob = await put('vaali/photo.' + ext, Buffer.concat(chunks), {access: 'public', contentType: type, addRandomSuffix: true});
    send(res, 200, {url: blob.url});
  } catch (e) { send(res, 500, {error: 'Upload failed. Check that the Blob store is public.'}); }
}
