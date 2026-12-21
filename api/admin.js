// POST /api/admin {action, ...}: everything the admin area reads and changes.
import {hasStore, getJSON, setJSON, hgetall, hset, hdel, send, body, clean, safeId, isAdmin, passwordSet} from './_lib.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  const b = clean(await body(req)) || {};
  if (b.action === 'me') return send(res, 200, {admin: isAdmin(req), passwordSet: passwordSet(), storage: hasStore(), uploads: !!process.env.BLOB_READ_WRITE_TOKEN});
  if (!isAdmin(req)) return send(res, 401, {error: 'Please sign in again'});
  if (!hasStore()) return send(res, 503, {error: 'Connect storage (Upstash Redis) in Vercel first'});
  try {
    switch (b.action) {
      case 'all': {
        const [leads, meta, contacts, projects] = await Promise.all([hgetall('leads'), hgetall('meta'), hgetall('contacts'), hgetall('projects')]);
        return send(res, 200, {leads: Object.values(leads), meta, contacts: Object.entries(contacts).map(([id, c]) => ({id, ...c})), projects: Object.entries(projects).map(([id, p]) => ({id, ...p}))});
      }
      case 'saveDoc': if (!['content', 'pricing'].includes(b.kind)) break; await setJSON(b.kind, b.data || {}); return send(res, 200, {ok: true});
      case 'saveProject': await hset('projects', safeId(b.id, 'p'), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteProject': await hdel('projects', String(b.id)); return send(res, 200, {ok: true});
      case 'saveMeta': await hset('meta', String(b.id), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteLead': await hdel('leads', String(b.id)); await hdel('meta', String(b.id)); return send(res, 200, {ok: true});
      case 'addLead': { const it = {...(b.item || {}), id: safeId(b.item?.id, 'VE'), createdAt: Date.now()}; await hset('leads', it.id, it); return send(res, 200, {ok: true, id: it.id}); }
      case 'saveContact': await hset('contacts', safeId(b.id, 'c'), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteContact': await hdel('contacts', String(b.id)); return send(res, 200, {ok: true});
    }
    send(res, 400, {error: 'Unknown action'});
  } catch (e) { send(res, 500, {error: 'Could not save. Try again.'}); }
}
