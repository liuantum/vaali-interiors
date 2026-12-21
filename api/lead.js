// POST /api/lead: a visitor saves a quote or an enquiry.
import {hasStore, hset, send, body, clean, safeId, limit, ip} from './_lib.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  if (!hasStore()) return send(res, 503, {error: 'Storage is not connected yet'});
  try {
    if (!(await limit('lead', ip(req), 20, 3600))) return send(res, 429, {error: 'Too many requests. Please try again later.'});
    const b = clean(await body(req)) || {};
    const name = String(b.name || '').trim().slice(0, 100), phone = String(b.phone || '').trim().slice(0, 30);
    if (!name || phone.replace(/\D/g, '').length < 8) return send(res, 400, {error: 'Name and phone are required'});
    const kind = b.kind === 'quote' ? 'quote' : 'enquiry';
    const item = {id: safeId(b.id, kind === 'quote' ? 'VQ' : 'VE'), kind, name, phone, email: String(b.email || '').slice(0, 120), city: String(b.city || '').slice(0, 120),
      type: String(b.type || '').slice(0, 120), budget: String(b.budget || '').slice(0, 60), message: String(b.message || '').slice(0, 2000),
      quote: kind === 'quote' && b.quote && typeof b.quote === 'object' ? b.quote : undefined, createdAt: Date.now(), source: 'website'};
    if (JSON.stringify(item).length > 40000) return send(res, 413, {error: 'Too large'});
    await hset('leads', item.id, item);
    send(res, 200, {ok: true, id: item.id});
  } catch (e) { send(res, 500, {error: 'Could not save'}); }
}
