// GET /api/photo/<id>: an uploaded photo. A photo never changes, so browsers may keep it.
import {getPhoto} from './_db.js';
import {hasStore, send} from './_lib.js';
export default async function handler(req, res) {
  const id = req.url.split('?')[0].split('/').pop();
  if (!/^[0-9a-f-]{36}$/.test(id) || !hasStore()) return send(res, 404, {error: 'Photo not found'});
  try {
    const p = await getPhoto(id);
    if (!p) return send(res, 404, {error: 'Photo not found'});
    res.setHeader('Content-Type', p.type); res.setHeader('Content-Length', p.data.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.end(p.data);
  } catch { send(res, 500, {error: 'Could not load the photo'}); }
}
