// GET /api/site: public content, pricing, published projects and gallery photos.
import {hasStore, getJSON, hgetall, send} from './_lib.js';
export async function siteData() {
  const [content, pricing, projects, gallery, flags] = await Promise.all([getJSON('content'), getJSON('pricing'), hgetall('projects'), hgetall('gallery'), getJSON('flags')]);
  const pub = o => Object.entries(o).map(([id, p]) => ({...p, id})).filter(p => p.published !== false);
  return {configured: true, content, pricing, projects: pub(projects), gallery: pub(gallery),
    projectsSaved: Object.keys(projects).length > 0 || !!flags?.projects, gallerySaved: Object.keys(gallery).length > 0 || !!flags?.gallery};
}
export default async function handler(req, res) {
  if (!hasStore()) return send(res, 200, {configured: false});
  try {
    const data = await siteData();
    res.setHeader('CDN-Cache-Control', 'no-store');
    send(res, 200, data);
  } catch (e) { send(res, 500, {error: 'Could not load site data'}); }
}
