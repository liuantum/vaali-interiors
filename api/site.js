// GET /api/site: public content, pricing and published projects.
import {hasStore, getJSON, hgetall, send} from './_lib.js';
export default async function handler(req, res) {
  if (!hasStore()) return send(res, 200, {configured: false});
  try {
    const [content, pricing, projects] = await Promise.all([getJSON('content'), getJSON('pricing'), hgetall('projects')]);
    const list = Object.entries(projects).map(([id, p]) => ({id, ...p})).filter(p => p.published !== false);
    send(res, 200, {configured: true, content, pricing, projects: list, projectsSaved: Object.keys(projects).length > 0});
  } catch (e) { send(res, 500, {error: 'Could not load site data'}); }
}
