// GET /api/quotation?t=<token>: the quotation behind a customer's private link.
// POST /api/quotation {t, action: accept | changes, rev, name, message}: the customer's reply.
import '../assets/js/quotation.js';
import {alertStudio, replyAlert} from './_alerts.js';
import {addView} from './_db.js';
import {hasStore, hget, hset, send, body, clean, limit, ip} from './_lib.js';
import {currentAdmin} from './_account.js';
const {publicView, totals, isExpired} = globalThis.VQ;
const okToken = t => /^[0-9a-f-]{36}$/.test(t);
export default async function handler(req, res) {
  if (!hasStore()) return send(res, 503, {error: 'Storage is not connected yet'});
  try {
    if (req.method === 'GET') {
      const t = new URL(req.url, 'http://x').searchParams.get('t') || '';
      const d = okToken(t) ? await hget('quotes', t) : null, admin = !!(await currentAdmin(req));
      if (!d || (d.stage === 'draft' && !admin)) return send(res, 404, {error: 'Quotation not found'});
      if (!admin) await addView(t);
      const reply = await hget('qreply', t);
      return send(res, 200, {quotation: publicView(d), reply: reply?.rev === d.rev ? {action: reply.action, name: reply.name, at: reply.at} : null, preview: admin});
    }
    if (req.method !== 'POST') return send(res, 405, {error: 'Use GET or POST'});
    if (!(await limit('qreply', ip(req), 20, 3600))) return send(res, 429, {error: 'Too many requests. Please try again later.'});
    const b = clean(await body(req)) || {}, t = String(b.t || '');
    const d = okToken(t) ? await hget('quotes', t) : null;
    if (!d || d.stage === 'draft') return send(res, 404, {error: 'Quotation not found'});
    if (!['accept', 'changes'].includes(b.action)) return send(res, 400, {error: 'Unknown action'});
    if (Number(b.rev) !== d.rev) return send(res, 409, {error: 'This quotation was updated while you were reading it. Please reload the page to see the latest version.'});
    const name = String(b.name || '').trim().slice(0, 100), message = String(b.message || '').trim().slice(0, 2000);
    if (!name) return send(res, 400, {error: 'Please add your name'});
    if (b.action === 'changes' && !message) return send(res, 400, {error: 'Please tell us what you would like to change'});
    if (b.action === 'accept' && (d.stage !== 'final' || isExpired(d))) return send(res, 409, {error: d.stage !== 'final' ? 'This is still an estimate. We will confirm it before you accept.' : 'This quotation has expired. Please ask us for an updated one.'});
    const old = await hget('qreply', t);
    if (old?.action === 'accept' && old.rev === d.rev) return send(res, 409, {error: 'This quotation is already accepted.'});
    const reply = {action: b.action, name, message, rev: d.rev, total: totals(d).total, at: Date.now()};
    await hset('qreply', t, reply);
    if (b.action === 'accept' && d.leadId) await hset('meta', d.leadId, {...((await hget('meta', d.leadId)) || {}), status: 'won', updatedAt: Date.now()});
    alertStudio(replyAlert({...d, id: t}, reply));
    send(res, 200, {ok: true, reply: {action: reply.action, name, at: reply.at}});
  } catch (e) { send(res, 500, {error: 'Something went wrong. Please try again.'}); }
}
