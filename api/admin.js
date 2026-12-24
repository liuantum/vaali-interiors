// POST /api/admin {action, ...}: everything the admin area reads and changes.
import crypto from 'node:crypto';
import '../assets/js/quotation.js';
import {hasStore, getJSON, setJSON, hgetall, hget, quoteNumber, hset, hsetMany, hdel, storeWorks, send, body, clean, safeId, limit} from './_lib.js';
import {checkPassword, currentAdmin, okEmail, passwordProblem, sessionCookie, setEmail, setPassword, setupPassword, tidyEmail} from './_account.js';
import {addresses, alertTo, testAlert} from './_alerts.js';
import {allViews, delViews, getAdmin} from './_db.js';
import {uploadsWork} from './_files.js';
import {mailSet, sendMail} from './_mail.js';
const {normalize, publicView, qdocWith, cleanSections} = globalThis.VQ;
// What the customer sees, without bookkeeping fields, to tell whether an edit is a new revision.
const visible = d => { const {rev, updatedAt, stage, ...v} = publicView(d); return JSON.stringify(v); };
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, {error: 'Use POST'});
  const b = clean(await body(req)) || {};
  if (!hasStore()) return b.action === 'me' ? send(res, 200, {admin: false, account: false, setupPassword: !!setupPassword(), storage: false, uploads: false, mail: mailSet()}) : send(res, 503, {error: 'Connect the MySQL database in Hostinger first'});
  try {
    if (b.action === 'me') {
      const [storage, uploads] = await Promise.all([storeWorks(), uploadsWork()]), a = storage && await currentAdmin(req);
      return send(res, 200, {admin: !!a, account: storage && !!(await getAdmin()), setupPassword: !!setupPassword(), storage, uploads, mail: mailSet(), ...(a ? {email: a.email} : {})});
    }
    const me = await currentAdmin(req);
    if (!me) return send(res, 401, {error: 'Please sign in again'});
    switch (b.action) {
      case 'all': {
        const [leads, meta, contacts, projects, gallery, content, pricing, flags, quotes, qviews, qreply, catalogue, alerts, alertLog, alertDefault] = await Promise.all([hgetall('leads'), hgetall('meta'), hgetall('contacts'), hgetall('projects'), hgetall('gallery'), getJSON('content'), getJSON('pricing'), getJSON('flags'), hgetall('quotes'), allViews(), hgetall('qreply'), getJSON('catalogue'), getJSON('alerts'), getJSON('alertlog'), alertTo()]);
        const list = o => Object.entries(o).map(([id, x]) => ({...x, id}));
        return send(res, 200, {leads: Object.values(leads), meta, contacts: list(contacts), projects: list(projects), gallery: list(gallery), content, pricing, catalogue, flags: flags || {}, quotes: list(quotes), qviews, qreply, alerts: {to: alerts?.to || '', now: alertDefault.join(', '), log: alertLog}});
      }
      case 'changePassword': case 'changeEmail': {
        if (!(await limit('confirm', 'admin', 10, 900))) return send(res, 429, {error: 'Too many tries. Wait 15 minutes.'});
        if (!(await checkPassword(me, b.current))) return send(res, 400, {error: 'Your current password is not right'});
        if (b.action === 'changeEmail') {
          const email = tidyEmail(b.email);
          if (!okEmail(email)) return send(res, 400, {error: 'Enter a valid email address'});
          await setEmail(email);
          return send(res, 200, {ok: true, email});
        }
        const problem = passwordProblem(b.password);
        if (problem) return send(res, 400, {error: problem});
        res.setHeader('Set-Cookie', sessionCookie(await setPassword(me, b.password))); // other devices are signed out, this one stays
        return send(res, 200, {ok: true});
      }
      case 'testMail': {
        if (!mailSet()) return send(res, 503, {error: 'Add the SMTP settings in Hostinger first'});
        if (!(await limit('testmail', 'admin', 5, 900))) return send(res, 429, {error: 'Too many test emails. Wait 15 minutes.'});
        try { await sendMail(me.email, 'Vaali admin: test email', 'Email is working. Password reset links will arrive at this address.\n\nVAALI Design and Build'); }
        catch (e) { console.error('Test email:', e.code || '', e.message); return send(res, 502, {error: e.code === 'EAUTH' ? 'The email account refused the sign-in. Check SMTP_USER and SMTP_PASSWORD.' : 'The email could not be sent. Check SMTP_HOST and SMTP_PORT.'}); }
        return send(res, 200, {ok: true});
      }
      // Kept apart from the site content, which is public.
      case 'saveAlerts': {
        const to = addresses(b.to), wrong = to.find(x => !okEmail(x));
        if (wrong) return send(res, 400, {error: `Check this address: ${wrong}`});
        await setJSON('alerts', {to: to.join(', ')});
        return send(res, 200, {ok: true, to: to.join(', '), now: (await alertTo()).join(', ')});
      }
      case 'testAlert': {
        if (!mailSet()) return send(res, 503, {error: 'Add the SMTP settings in Hostinger first'});
        if (!(await limit('testmail', 'admin', 5, 900))) return send(res, 429, {error: 'Too many test emails. Wait 15 minutes.'});
        try { return send(res, 200, {ok: true, to: (await testAlert()).join(', ')}); }
        catch (e) { console.error('Test alert:', e.code || '', e.message); return send(res, 502, {error: e.code === 'EAUTH' ? 'The email account refused the sign-in. Check SMTP_USER and SMTP_PASSWORD.' : 'The email could not be sent. Check SMTP_HOST, SMTP_PORT and the addresses.'}); }
      }
      case 'saveDoc': if (!['content', 'pricing'].includes(b.kind)) break; await setJSON(b.kind, b.data || {}); return send(res, 200, {ok: true});
      // The saved list of categories and items. It holds rates, so it is never sent to the public website.
      case 'saveCatalogue': { const catalogue = {sections: cleanSections(b.data?.sections)}; await setJSON('catalogue', catalogue); return send(res, 200, {ok: true, catalogue}); }
      case 'saveProject': await hset('projects', safeId(b.id, 'p'), b.data || {}); await setJSON('flags', {...((await getJSON('flags')) || {}), projects: true}); return send(res, 200, {ok: true});
      case 'deleteProject': await hdel('projects', String(b.id)); return send(res, 200, {ok: true});
      case 'saveMany': { // bulk save for projects or gallery photos (import samples, reorder)
        if (!['projects', 'gallery'].includes(b.kind) || !Array.isArray(b.items)) break;
        const rows = []; for (const it of b.items.slice(0, 200)) { const id = safeId(it?.id, b.kind === 'gallery' ? 'g' : 'p'); rows.push([id, {...it, id}]); }
        await hsetMany(b.kind, rows);
        await setJSON('flags', {...((await getJSON('flags')) || {}), [b.kind]: true});
        return send(res, 200, {ok: true});
      }
      case 'saveGallery': await hset('gallery', safeId(b.id, 'g'), b.data || {}); await setJSON('flags', {...((await getJSON('flags')) || {}), gallery: true}); return send(res, 200, {ok: true});
      case 'deleteGallery': await hdel('gallery', String(b.id)); return send(res, 200, {ok: true});
      case 'saveMeta': await hset('meta', String(b.id), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteLead': await hdel('leads', String(b.id)); await hdel('meta', String(b.id)); return send(res, 200, {ok: true});
      case 'addLead': { const it = {...(b.item || {}), id: safeId(b.item?.id, 'VE'), createdAt: Date.now()}; await hset('leads', it.id, it); return send(res, 200, {ok: true, id: it.id}); }
      case 'saveQuote': { // new quotations get a private link and a number here
        const old = b.data?.id ? await hget('quotes', String(b.data.id)) : null;
        if (b.data?.id && !old) return send(res, 404, {error: 'This quotation no longer exists'});
        const d = normalize({...b.data, id: old?.id || crypto.randomUUID(), no: old?.no, rev: old?.rev || 1, createdAt: old?.createdAt || Date.now(), updatedAt: Date.now()});
        if (!d.no) d.no = await quoteNumber(qdocWith((await getJSON('content'))?.quoteDoc).prefix);
        if (old && visible(old) !== visible(d)) d.rev = (Number(old.rev) || 1) + 1;
        await hset('quotes', d.id, d);
        if (d.leadId) {
          const lead = await hget('leads', d.leadId), meta = (await hget('meta', d.leadId)) || {};
          if (lead && !lead.quotation) await hset('leads', d.leadId, {...lead, quotation: d.id});
          if (lead && d.stage === 'final' && ['new', 'contacted', 'visit', undefined].includes(meta.status)) await hset('meta', d.leadId, {...meta, status: 'quoted', updatedAt: Date.now()});
        }
        return send(res, 200, {ok: true, quote: d});
      }
      case 'deleteQuote': await Promise.all([hdel('quotes', String(b.id)), hdel('qreply', String(b.id)), delViews(String(b.id))]); return send(res, 200, {ok: true});
      case 'saveContact': await hset('contacts', safeId(b.id, 'c'), b.data || {}); return send(res, 200, {ok: true});
      case 'deleteContact': await hdel('contacts', String(b.id)); return send(res, 200, {ok: true});
    }
    send(res, 400, {error: 'Unknown action'});
  } catch (e) { send(res, 500, {error: 'Could not save. Try again.'}); }
}
