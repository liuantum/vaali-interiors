// POST /api/admin {action, ...}: everything the admin area reads and changes.
import {hasStore, getJSON, setJSON, hgetall, hset, hdel, redis, P, send, body, clean, safeId, isAdmin, passwordSet} from './_lib.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  const b = clean(await body(req)) || {};
  if (b.action === 'me') return send(res, 200, {admin: isAdmin(req), passwordSet: passwordSet(), storage: hasStore(), uploads: !!process.env.BLOB_READ_WRITE_TOKEN});
  if (!isAdmin(req)) return send(res, 401, {error: 'Please sign in again'});
  if (!hasStore()) return send(res, 503, {error: 'Connect storage (Upstash Redis) in Vercel first'});
  try {
    switch (b.action) {
      case 'all': {
        const [leads, meta, contacts, projects, gallery, content, pricing, flags] = await Promise.all([hgetall('leads'), hgetall('meta'), hgetall('contacts'), hgetall('projects'), hgetall('gallery'), getJSON('content'), getJSON('pricing'), getJSON('flags')]);
        const list = o => Object.entries(o).map(([id, x]) => ({...x, id}));
        return send(res, 200, {leads: Object.values(leads), meta, contacts: list(contacts), projects: list(projects), gallery: list(gallery), content, pricing, flags: flags || {}});
      }
      case 'saveDoc': if (!['content', 'pricing'].includes(b.kind)) break; await setJSON(b.kind, b.data || {}); return send(res, 200, {ok: true});
      case 'saveProject': await hset('projects', safeId(b.id, 'p'), b.data || {}); await setJSON('flags', {...((await getJSON('flags')) || {}), projects: true}); return send(res, 200, {ok: true});
      case 'deleteProject': await hdel('projects', String(b.id)); return send(res, 200, {ok: true});
      case 'saveMany': { // bulk save for projects or gallery photos (import samples, reorder)
        if (!['projects', 'gallery'].includes(b.kind) || !Array.isArray(b.items)) break;
        const args = []; for (const it of b.items.slice(0, 200)) { const id = safeId(it?.id, b.kind === 'gallery' ? 'g' : 'p'); args.push(id, JSON.stringify({...it, id})); }
        if (args.length) await redis('HSET', P + b.kind, ...args);
        await setJSON('flags', {...((await getJSON('flags')) || {}), [b.kind]: true});
        return send(res, 200, {ok: true});
      }
      case 'saveGallery': await hset('gallery', safeId(b.id, 'g'), b.data || {}); await setJSON('flags', {...((await getJSON('flags')) || {}), gallery: true}); return send(res, 200, {ok: true});
      case 'deleteGallery': await hdel('gallery', String(b.id)); return send(res, 200, {ok: true});
      case 'saveMeta': await hset('meta', String(b.id), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteLead': await hdel('leads', String(b.id)); await hdel('meta', String(b.id)); return send(res, 200, {ok: true});
      case 'addLead': { const it = {...(b.item || {}), id: safeId(b.item?.id, 'VE'), createdAt: Date.now()}; await hset('leads', it.id, it); return send(res, 200, {ok: true, id: it.id}); }
      case 'saveContact': await hset('contacts', safeId(b.id, 'c'), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteContact': await hdel('contacts', String(b.id)); return send(res, 200, {ok: true});
    }
    send(res, 400, {error: 'Unknown action'});
  } catch (e) { send(res, 500, {error: 'Could not save. Try again.'}); }
}
