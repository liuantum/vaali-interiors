/* Vaali Design and Build — the customer's quotation page (/q/<token>) */
{
const {S, api, esc, safeUrl, inr, digits, $, bn, waLink, logoHTML, themeBtn} = V;
const {totals, sectionTotal, lineTotal, groupsOf, isExpired} = VQ;
const token = decodeURIComponent(location.pathname.match(/\/q\/([^/]+)/)?.[1] || new URLSearchParams(location.search).get('t') || '');
let D = null, reply = null;
const day = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'}) : '';
const qty = n => Number(n).toLocaleString('en-IN', {maximumFractionDigits: 2});
const paras = t => String(t || '').split(/\n+/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');

function banner() {
  const n = reply && esc(reply.name);
  if (reply?.action === 'accept') return `<div class="qban ok"><b>Accepted by ${n}</b><span>Thank you. Our team will contact you about the next steps.</span></div>`;
  if (reply?.action === 'changes') return `<div class="qban"><b>We have your change request</b><span>Thank you, ${n}. We will update this quotation, and this same link will show the new version.</span></div>`;
  if (isExpired(D)) return `<div class="qban warn"><b>This quotation expired on ${esc(day(D.validUntil))}</b><span>Contact us and we will send you an updated one.</span></div>`;
  if (D.stage === 'draft') return `<div class="qban warn"><b>Draft preview</b><span>Only you can see this. Share it from the admin to make the link work for the customer.</span></div>`;
  if (D.stage === 'estimate') return `<div class="qban"><b>Preliminary estimate</b><span>Prepared automatically from your choices. We will confirm the final figures with you after a site visit.</span></div>`;
  return '';
}
function view() {
  const c = S.content, t = totals(D), canAccept = D.stage === 'final' && !isExpired(D) && reply?.action !== 'accept';
  const tel = digits(c.phone), wa = waLink(`Hi ${bn()}, I have a question about quotation ${D.no}.`);
  const facts = [['Property', D.property], ['Project', D.type], ['Location', D.city], ['Area', D.area ? qty(D.area) + ' sq ft' : ''], ['Scope', D.scope], ['Finish', D.finish], ['Timeline', D.weeks ? 'About ' + D.weeks + ' weeks' : ''], ['Date', day(D.date)], ['Valid until', day(D.validUntil)]].filter(f => f[1]);
  const soc = [['Instagram', c.instagram], ['Facebook', c.facebook], ['YouTube', c.youtube]].filter(s => safeUrl(s[1]));
  document.title = `Quotation ${D.no} · ${bn()}`;
  $('main').innerHTML = `
  <header class="qhead"><a class="logo" href="/" aria-label="${esc(bn())} website">${logoHTML(c)}</a><div class="qno"><span>${D.stage === 'estimate' ? 'Estimate' : 'Quotation'}</span><b>${esc(D.no)}</b></div><div class="noprint">${themeBtn()}</div></header>
  ${banner()}
  <section class="qhero"><div><h1>${D.customer.greet ? `Prepared for <em>${esc(D.customer.greet)}</em>` : 'Your <em>quotation</em>'}</h1>${paras(D.intro)}</div>
    <div class="qtot"><span>${D.stage === 'estimate' ? 'Estimated total' : 'Total'}</span><b>${inr(t.total)}</b><small>${D.gstPct ? `Includes ${esc(D.gstPct)}% GST` : 'GST not included'}</small></div></section>
  <section class="qcard"><h2>Project details</h2><dl class="qfacts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
  <section class="qcard"><h2>What is included</h2>${D.sections.map(s => `<div class="qsec"><div class="qsech"><div><h3>${esc(s.name)}</h3>${s.note ? `<p>${esc(s.note)}</p>` : ''}</div><b>${inr(sectionTotal(s))}</b></div>
    <table><thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Rate</th><th scope="col">Amount</th></tr></thead><tbody>${groupsOf(s).filter(g => g.items.length).map(g => `${g.name ? `<tr class="sub"><th scope="rowgroup" colspan="3">${esc(g.name)}</th><td>${inr(sectionTotal(g))}</td></tr>` : ''}${g.items.map(it => `<tr><td><b>${esc(it.name)}</b>${it.text ? `<span>${esc(it.text)}</span>` : ''}</td><td data-l="Qty">${qty(it.qty)} ${esc(it.unit)}</td><td data-l="Rate">${inr(it.rate)}</td><td data-l="Amount">${inr(lineTotal(it))}</td></tr>`).join('')}`).join('')}</tbody></table></div>`).join('') || '<p class="muted">Items will appear here soon.</p>'}</section>
  <div class="qtwo"><section class="qcard"><h2>Payment schedule</h2>${t.payments.length ? `<ol class="qpay">${t.payments.map(p => `<li><span>${esc(p.name)}<small>${esc(p.pct)}%</small></span><b>${inr(p.amt)}</b></li>`).join('')}</ol>` : '<p class="muted">To be agreed.</p>'}</section>
  <section class="qcard"><h2>Summary</h2><dl class="qsum"><div><dt>Subtotal</dt><dd>${inr(t.subtotal)}</dd></div>${t.discount ? `<div class="disc"><dt>Discount${D.discountType === 'pct' ? ` (${esc(D.discount)}%)` : ''}</dt><dd>− ${inr(t.discount)}</dd></div>` : ''}${D.gstPct ? `<div><dt>GST (${esc(D.gstPct)}%)</dt><dd>${inr(t.gst)}</dd></div>` : ''}<div class="grand"><dt>${D.stage === 'estimate' ? 'Estimated total' : 'Total'}</dt><dd>${inr(t.total)}</dd></div></dl></section></div>
  ${D.terms.length ? `<section class="qcard"><h2>Terms and conditions</h2><ol class="qterms">${D.terms.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>` : ''}
  <section class="qcard qact noprint" id="act"><h2>${canAccept ? 'Ready to go ahead?' : 'Questions about this quotation?'}</h2><p>${canAccept ? 'Accept it here, or tell us what you would like to change.' : 'We are happy to go through it with you.'}</p>
    <div class="actions">${canAccept ? '<button class="btn" data-a="accept">Accept quotation</button>' : ''}${D.stage !== 'draft' && reply?.action !== 'accept' ? '<button class="btn ghost" data-a="changes">Request changes</button>' : ''}${wa ? `<a class="btn ghost" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp us</a>` : ''}${tel ? `<a class="btn ghost" href="tel:+${tel.length === 10 ? '91' + tel : tel}">Call</a>` : ''}<button class="btn ghost" data-a="print">Save as PDF</button></div><div id="fbox"></div></section>
  <footer class="qfoot">${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}${tel ? `<a href="tel:+${tel}">${esc(c.phone)}</a>` : ''}${soc.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}<p>${esc([bn(), c.address].filter(Boolean).join(' · '))}</p>${c.quoteDoc?.gstin ? `<p>GSTIN ${esc(c.quoteDoc.gstin)}</p>` : ''}</footer>`;
}
function form(a) {
  $('fbox').innerHTML = `<form class="qform2" data-f="${a}" novalidate><div class="field"><label for="rn">Your name</label><input id="rn" autocomplete="name" value="${esc(D.customer.name)}" required></div>
    <div class="field"><label for="rm">${a === 'accept' ? 'Message (optional)' : 'What would you like to change?'}</label><textarea id="rm" rows="3"></textarea></div>
    ${a === 'accept' ? `<p class="fine">By accepting, you confirm quotation ${esc(D.no)} for ${inr(totals(D).total)} and the terms above.</p>` : ''}
    <button class="btn">${a === 'accept' ? 'Confirm and accept' : 'Send request'}</button><div class="formnote" id="rnote" role="status"></div></form>`;
  $('fbox').scrollIntoView({block: 'center'}); $(a === 'accept' ? 'rn' : 'rm').focus({preventScroll: true});
}
$('main').addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'print') print(); else if (a) form(a); });
$('main').addEventListener('submit', async e => {
  e.preventDefault(); const a = e.target.dataset.f, n = $('rnote'), b = e.target.querySelector('button');
  const fail = m => { n.className = 'formnote err'; n.textContent = m; };
  if (!$('rn').value.trim()) return fail('Please add your name.');
  if (a === 'changes' && !$('rm').value.trim()) return fail('Please tell us what you would like to change.');
  b.disabled = true; n.className = 'formnote'; n.textContent = 'Sending…';
  try { const r = await api('quotation', {t: token, action: a, rev: D.rev, name: $('rn').value, message: $('rm').value}); reply = r.reply; view(); scrollTo(0, 0); }
  catch (er) { b.disabled = false; fail(er.message); }
});
function missing(title, text) {
  const wa = waLink(`Hi ${bn()}, my quotation link is not opening.`);
  $('main').innerHTML = `<header class="qhead"><a class="logo" href="/">${logoHTML(S.content)}</a></header><section class="qcard qmiss"><h1>${title}</h1><p>${text}</p><div class="actions">${wa ? `<a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp us</a>` : ''}<a class="btn ghost" href="/">Visit our website</a></div></section>`;
}
V.onData(async () => {
  try { const r = await api('quotation?t=' + encodeURIComponent(token)); D = r.quotation; reply = r.reply; view(); }
  catch (e) { e.status === 404 ? missing('This link is <em>not available</em>', 'The quotation may have been replaced or removed. Message us and we will send you the right one.') : missing('We could not open <em>your quotation</em>', 'Please check your connection and reload the page, or message us.'); }
});
V.load();
}
