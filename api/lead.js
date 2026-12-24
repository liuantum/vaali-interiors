// POST /api/lead: a visitor saves a quote or an enquiry. A saved quote also becomes a quotation with its own link.
import crypto from 'node:crypto';
import '../assets/js/quotation.js';
import {alertStudio, leadAlert} from './_alerts.js';
import {hasStore, getJSON, hset, hhas, quoteNumber, send, body, clean, safeId, limit, ip} from './_lib.js';
const {buildQuotation, calcQuote, withDefaults, qdocWith} = globalThis.VQ;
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
    if (await hhas('leads', item.id)) item.id = safeId('', kind === 'quote' ? 'VQ' : 'VE'); // never overwrite an existing lead
    if (JSON.stringify(item).length > 40000) return send(res, 413, {error: 'Too large'});
    if (kind === 'quote' && b.choices && typeof b.choices === 'object') {
      // Prices are worked out again here from the saved rates; the browser's figures are not trusted.
      const c = b.choices, area = Math.min(200000, Math.max(0, Number(c.area) || 0)), rooms = {};
      for (const [k, n] of Object.entries(c.rooms || {})) rooms[k] = Math.min(9, Math.max(0, Math.round(Number(n)) || 0));
      const q = {mode: ['home', 'rooms', 'commercial'].includes(c.mode) ? c.mode : 'home', home: c.home, rooms, area, areaTouched: !!c.areaTouched, ctype: c.ctype, finish: c.finish, scope: c.scope, addons: Array.isArray(c.addons) ? c.addons : []};
      const [pricing, content] = await Promise.all([getJSON('pricing'), getJSON('content')]), qdoc = qdocWith(content?.quoteDoc);
      item.choices = q; item.quote = calcQuote(q, withDefaults(pricing));
      if (qdoc.auto !== 'off' && item.quote.total > 0) {
        const d = buildQuotation({q, who: item, pricing, qdoc, stage: 'estimate', leadId: item.id});
        d.id = crypto.randomUUID(); d.no = await quoteNumber(qdoc.prefix); d.createdAt = d.updatedAt = Date.now();
        item.quotation = d.id;
        await hset('quotes', d.id, d);
      }
    }
    await hset('leads', item.id, item);
    alertStudio(leadAlert(item));
    send(res, 200, {ok: true, id: item.id, quotation: item.quotation});
  } catch (e) { send(res, 500, {error: 'Could not save'}); }
}
