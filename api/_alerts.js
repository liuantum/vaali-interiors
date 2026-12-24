// Emails the studio when something new arrives from the website: an enquiry, a quote, or a customer's reply to a quotation.
import {getJSON, setJSON, limit} from './_lib.js';
import {okEmail, tidyEmail} from './_account.js';
import {mailSet, sendMail} from './_mail.js';

const SITE = 'https://vaalienterprises.com', STUDIO = 'vaalienterprises92@gmail.com';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inr = v => '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
const phoneDigits = p => { const n = String(p || '').replace(/\D/g, ''); return n.length === 10 ? '91' + n : n; };

// "a@x.com, b@y.com" as a list of up to five tidy addresses.
export const addresses = v => [...new Set(String(v || '').split(/[\s,;]+/).map(tidyEmail).filter(Boolean))].slice(0, 5);
// The addresses saved in the admin, or else the contact email shown on the website.
export async function alertTo() {
  const saved = addresses((await getJSON('alerts'))?.to).filter(okEmail);
  if (saved.length) return saved;
  const contact = tidyEmail((await getJSON('content'))?.email);
  return [okEmail(contact) ? contact : STUDIO];
}

// a: {subject, title, rows: [[label, value]], message, phone, email, name, link: [label, url]}
async function send(a, to) {
  const site = (process.env.SITE_URL || SITE).replace(/\/+$/, ''), rows = a.rows.filter(r => r[1]), tel = phoneDigits(a.phone), email = okEmail(tidyEmail(a.email)) ? tidyEmail(a.email) : '';
  const hello = `Hi ${a.name}, thank you for contacting VAALI Design and Build.`;
  const buttons = [tel && ['Call', 'tel:+' + tel], tel && ['WhatsApp', `https://wa.me/${tel}?text=${encodeURIComponent(hello)}`], a.link && [a.link[0], site + a.link[1]], ['Open the admin', site + '/admin']].filter(Boolean);
  const text = [a.title, '', ...rows.map(([k, v]) => `${k}: ${v}`), ...(a.message ? ['', 'Message:', a.message] : []), '', ...buttons.filter(b => b[0] !== 'Call').map(([k, u]) => `${k}: ${u}`), ...(email ? ['', 'Reply to this email to write to the customer.'] : [])].join('\n');
  const html = `<div style="background:#FDF4EA;padding:24px 12px;font:16px/1.5 Arial,sans-serif;color:#151311"><div style="max-width:560px;margin:auto;background:#fff;border:1px solid #F0DCC4;border-radius:16px;padding:24px">
<div style="font-size:13px;color:#A85A18;font-weight:bold">VAALI Design and Build</div><h1 style="font-size:22px;line-height:1.3;margin:6px 0 16px">${esc(a.title)}</h1>
<table style="width:100%;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;border-top:1px solid #F0DCC4;color:#6B625A;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;border-top:1px solid #F0DCC4;font-weight:bold;word-break:break-word">${esc(v)}</td></tr>`).join('')}</table>
${a.message ? `<p style="background:#F9EADA;border-radius:10px;padding:14px;margin:16px 0;white-space:pre-wrap;word-break:break-word">${esc(a.message)}</p>` : ''}
<div style="margin-top:18px">${buttons.map(([k, u], i) => `<a href="${esc(u)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:99px;text-decoration:none;font-weight:bold;font-size:14px;${i ? 'border:1px solid #151311;color:#151311' : 'background:#151311;border:1px solid #151311;color:#fff'}">${esc(k)}</a>`).join('')}</div>
${email ? '<p style="font-size:13px;color:#6B625A;margin:14px 0 0">Reply to this email to write to the customer.</p>' : ''}</div></div>`;
  return sendMail(to.join(', '), a.subject.replace(/\s+/g, ' ').slice(0, 180), text, {html, replyTo: email || undefined});
}

// Sends in the background, so the visitor never waits for it or sees a mail problem. The result is kept for the admin.
export function alertStudio(a) {
  if (!mailSet()) return;
  (async () => {
    // Stops a flood of fake enquiries from using up the mailbox's daily limit. The enquiries themselves are still saved.
    if (!(await limit('alert', 'all', 200, 86400))) throw new Error('Daily alert limit reached');
    await send(a, await alertTo());
    await setJSON('alertlog', {ok: true, at: Date.now()});
  })().catch(async e => {
    console.error('Alert email not sent:', e.code || '', e.message);
    await setJSON('alertlog', {ok: false, at: Date.now(), error: e.code === 'EAUTH' ? 'The email account refused the sign-in.' : 'The email could not be sent.'}).catch(() => {});
  });
}

export const leadAlert = l => {
  const q = l.kind === 'quote' && l.quote;
  return {
    subject: q ? `New quote: ${l.name}${q.total > 0 ? `, ${inr(q.low)} to ${inr(q.high)}` : ''}` : `New enquiry: ${l.name}${l.type ? ', ' + l.type : ''}`,
    title: q ? `${l.name} saved a quote on the website` : `${l.name} sent an enquiry`, name: l.name, phone: l.phone, email: l.email, message: l.message,
    rows: [['Phone', l.phone], ['Email', l.email], ['City / area', l.city], ['Project', l.type], ['Budget', l.budget],
      ...(q ? [['Estimate', q.total > 0 ? `${inr(q.low)} to ${inr(q.high)}` : ''], ['Area', q.area ? `${Number(q.area).toLocaleString('en-IN')} sq ft` : ''], ['Scope', q.scope], ['Finish', q.finish]] : []), ['Reference', l.id]],
    link: l.quotation ? ['View the quotation', '/q/' + l.quotation] : null
  };
};
export const replyAlert = (d, r) => ({
  subject: r.action === 'accept' ? `Quotation accepted: ${r.name}, ${d.no}` : `Changes requested: ${r.name}, ${d.no}`,
  title: r.action === 'accept' ? `${r.name} accepted quotation ${d.no}` : `${r.name} asked for changes to quotation ${d.no}`,
  name: r.name, phone: d.customer?.phone, email: d.customer?.email, message: r.message, rows: [['Phone', d.customer?.phone], ['Email', d.customer?.email], ['Quotation', d.no], ['Total', inr(r.total)]], link: ['View the quotation', '/q/' + d.id]
});
// For the admin's "Send a test alert" button: waits for the result, so a problem can be shown.
export async function testAlert() {
  const to = await alertTo();
  await send({subject: 'Test alert from your website', title: 'Alerts are working', name: 'there', rows: [['What you get', 'An email like this for every enquiry, saved quote and quotation reply']]}, to);
  await setJSON('alertlog', {ok: true, at: Date.now()});
  return to;
}
