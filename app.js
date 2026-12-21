/* Vaali Interiors — public site */
{
const {S, on, esc, inr, lakh, digits, blob, calcQuote, saveLead, newId, fmtDate} = V;
const {P, sv, scene} = ART;
const $ = id => document.getElementById(id);
const C = () => S.content;
const tc = x => String(x || '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const bn = () => (tc(C().brand || 'Vaali') + ' ' + tc(C().brandSub || '')).trim();

/* ---------- toast ---------- */
let tt;
window.toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200); };

/* ---------- hero ---------- */
function renderHero() {
  const c = C();
  $('tagline').textContent = c.tagline;
  $('heroTitle').innerHTML = esc(c.heroTitle1) + '<br><em>' + esc(c.heroTitle2) + '</em>';
  $('heroText').textContent = c.heroText;
  $('heroChips').innerHTML = (c.heroChips || []).map(x => `<span class="chip">${esc(x)}</span>`).join('');
  const inner = c.heroImage ? `<img src="${blob(c.heroImage)}" alt="">` : scene('living', 'warm');
  $('stage').innerHTML = `
    <div class="blob drift b" style="left:2%;top:6%;width:22%;aspect-ratio:1;background:var(--clay);opacity:.7"></div>
    <svg class="float spin" style="right:-2%;top:4%;width:24%" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--brass)" stroke-width="1" stroke-dasharray="2 5"/><circle cx="50" cy="4" r="4" fill="var(--brass)"/></svg>
    <div class="arch main">${inner}</div>
    <div class="blob" style="left:6%;bottom:2%;width:34%;height:16%;border-radius:999px 999px 0 0;background:var(--sage);opacity:.85"></div>
    <div class="float cut drift" style="right:-4%;bottom:0;width:34%">${sv(P.chair('#EFE6DA'))}</div>
    <div class="float cut" style="left:4%;bottom:6%;width:20%">${sv(P.plant())}</div>
    <div class="float cut drift b" style="right:12%;top:-2%;width:14%">${sv(P.pendant())}</div>
    <svg class="float" style="left:0;top:40%;width:20%" viewBox="0 0 120 60"><path d="M2 40 Q20 4 40 30 T80 30 T118 20" fill="none" stroke="var(--ink)" stroke-width="1.2"/></svg>
    <div class="note glass"><svg width="38" height="38" viewBox="0 0 38 38"><circle cx="19" cy="19" r="18" fill="var(--ink)"/><path d="M12 20l5 5 9-11" stroke="var(--bg)" stroke-width="2.4" fill="none"/></svg><div><b>2 min</b><span class="muted">to an itemised estimate</span></div></div>`;
}

/* ---------- about ---------- */
function renderAbout() {
  const c = C();
  $('aboutTitle').innerHTML = esc(c.aboutTitle1) + '<br><em>' + esc(c.aboutTitle2) + '</em>';
  $('aboutText').textContent = c.aboutText;
  $('aboutText2').textContent = c.aboutText2;
  const a = c.aboutImage ? `<img src="${blob(c.aboutImage)}" alt="">` : scene('bedroom', 'blush');
  const b = c.aboutImage2 ? `<img src="${blob(c.aboutImage2)}" alt="">` : '';
  $('collage').innerHTML = `
    <div class="arch a">${a}</div>
    <div class="arch b">${b || `<div class="cut" style="width:70%;margin:18% auto 0">${sv(P.vase())}</div>`}</div>
    <div class="circ"><div style="width:76%;margin:16% auto 0" class="cut">${sv(P.lamp())}</div></div>
    <div class="float cut drift" style="left:30%;bottom:-4%;width:40%">${sv(P.sofa('#A9B39A'))}</div>
    <svg class="float" style="left:-4%;bottom:10%;width:16%" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" fill="none" stroke="var(--brass)" transform="rotate(20 30 30)"/></svg>`;
  const st = (c.stats || []).filter(s => s.value);
  $('stats').hidden = !st.length;
  $('stats').innerHTML = st.map(s => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('');
}

/* ---------- services ---------- */
function startingFrom(key) {
  const pr = S.pricing, f = pr.finishes[0];
  if (key === 'design') { const s = pr.scopes.find(s => s.type === 'sqft'); return s ? inr(s.rate) + ' / sq ft' : ''; }
  if (key === 'commercial') { const m = Math.min(...pr.commercial.map(c => c.rate)); return isFinite(m) ? inr(m * f.mult) + ' / sq ft' : ''; }
  if (key === 'home') { const h = pr.homes[0]; return h ? lakh(calcQuote({mode: 'home', rooms: h.rooms, area: h.area, finish: f.id, scope: 'furnish', addons: []}, pr).total) : ''; }
  const r = pr.rooms.find(r => r.id === key);
  return r ? lakh(r.base * f.mult) : '';
}
function renderServices() {
  $('svc').innerHTML = (C().services || []).map((s, i) => {
    const p = P[s.icon] ? P[s.icon]() : P.chair();
    const from = startingFrom(s.quote);
    return `<article><div class="ic cut">${sv(p)}</div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p>${from ? `<div class="from">From <b>${esc(from)}</b></div>` : ''}<button class="textlink" data-svc="${esc(s.quote || '')}">Estimate this →</button></article>`;
  }).join('');
}
$('svc').addEventListener('click', e => {
  const k = e.target.closest('[data-svc]')?.dataset.svc;
  if (k === undefined) return;
  presetQuote(k);
  $('quote').scrollIntoView({behavior: 'smooth'});
});

/* ---------- projects ---------- */
let pf = 'All';
const pubProjects = () => S.projects.filter(p => p.published !== false);
function projImg(p, i = 0) {
  const ids = p.images || [];
  const cover = ids.includes(p.cover) ? p.cover : ids[0];
  const id = i === 0 ? cover : ids[i];
  return id ? `<img src="${blob(id)}" alt="${esc(p.title)}" loading="lazy">` : scene(p.art || 'living', p.palette || 'warm');
}
function renderProjects() {
  const list = pubProjects();
  const cats = ['All', ...new Set(list.map(p => p.category).filter(Boolean))];
  if (!cats.includes(pf)) pf = 'All';
  $('filters').innerHTML = cats.length > 2 ? cats.map(c => `<button aria-pressed="${c === pf}" data-f="${esc(c)}">${esc(c)}</button>`).join('') : '';
  const shown = list.filter(p => pf === 'All' || p.category === pf);
  $('pnote').hidden = !list.some(p => p.sample);
  if (!S.projectsLoaded && !list.length) { $('pgrid').innerHTML = `<div class="empty">Loading projects…</div>`; return; }
  $('pgrid').innerHTML = shown.length ? shown.map(p => `
    <button class="pcard rv in" data-p="${esc(p.id)}">
      <div class="ph">${projImg(p)}</div>
      ${p.category ? `<span class="tag glass">${esc(p.category)}</span>` : ''}
      <div class="info glass"><h3>${esc(p.title)}</h3><div class="meta">${[p.location, p.area && Number(p.area).toLocaleString('en-IN') + ' sq ft', p.year].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
    </button>`).join('') : `<div class="empty">New projects are on their way. Ask us for our portfolio on WhatsApp.</div>`;
}
$('filters').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { pf = b.dataset.f; renderProjects(); } });
$('pgrid').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) openProject(b.dataset.p); });
function openProject(id) {
  const p = S.projects.find(x => x.id === id); if (!p) return;
  const ids = p.images || [];
  const slides = ids.length ? ids.map((_, i) => projImg(p, i)).join('') : scene(p.art || 'living', p.palette || 'warm');
  const rows = [['Type', p.category], ['Location', p.location], ['Area', p.area && Number(p.area).toLocaleString('en-IN') + ' sq ft'], ['Scope', p.scope], ['Year', p.year], ['Budget', p.budget]].filter(r => r[1]);
  const d = $('pmodal');
  d.innerHTML = `<div class="modal"><div style="position:relative"><div class="gal" id="gal" tabindex="0">${slides}</div></div>
    <div class="body"><div class="label">${esc(p.category || 'Project')}</div><h2 style="font-size:44px">${esc(p.title)}</h2>
    <dl>${rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
    <p>${esc(p.summary || '')}</p>${p.details ? `<p class="muted">${esc(p.details)}</p>` : ''}
    ${ids.length > 1 ? `<div class="galnav"><button class="round" data-g="-1" aria-label="Previous photo">←</button><button class="round" data-g="1" aria-label="Next photo">→</button></div>` : ''}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn" href="#quote" data-close>Estimate a similar space</a></div></div></div>
    <button class="round xbtn" data-close aria-label="Close">✕</button>`;
  d.showModal();
}
$('pmodal').addEventListener('click', e => {
  const d = $('pmodal');
  if (e.target === d || e.target.closest('[data-close]')) d.close();
  const g = e.target.closest('[data-g]');
  if (g) { const gal = $('gal'); gal.scrollBy({left: gal.clientWidth * Number(g.dataset.g), behavior: 'smooth'}); }
});
$('pmodal').addEventListener('keydown', e => { if (['ArrowLeft', 'ArrowRight'].includes(e.key)) { const gal = $('gal'); gal?.scrollBy({left: gal.clientWidth * (e.key === 'ArrowLeft' ? -1 : 1), behavior: 'smooth'}); } });

/* ---------- quote ---------- */
let q = {mode: 'home', home: '2bhk', rooms: {}, area: 1000, areaTouched: false, ctype: 'office', finish: 'premium', scope: 'furnish', addons: ['ceiling', 'electric']};
const hot = self.claude?.hot;
function applyHome(id) {
  const h = S.pricing.homes.find(h => h.id === id) || S.pricing.homes[0];
  if (!h) return;
  q.home = h.id; q.rooms = {...h.rooms}; q.area = h.area; q.areaTouched = false;
}
function presetQuote(k) {
  if (k === 'home' || !k) { q.mode = 'home'; applyHome(q.home || '2bhk'); q.scope = 'furnish'; }
  else if (k === 'commercial') { q.mode = 'commercial'; q.area = q.area || 1200; q.scope = 'furnish'; }
  else if (k === 'design') { q.scope = 'design'; }
  else { q.mode = 'rooms'; q.rooms = {[k]: 1}; q.areaTouched = false; q.scope = 'furnish'; }
  renderQuoteForm(); renderQuoteResult();
}
const opt = (attr, val, cur, title, sub, icon = '') => `<button type="button" class="opt" data-${attr}="${esc(val)}" aria-pressed="${val === cur}">${icon}<b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button>`;
function areaRow(min, max, step) {
  return `<div class="range"><input type="range" id="qArea" min="${min}" max="${max}" step="${step}" value="${Math.min(max, Math.max(min, q.area))}" aria-label="Carpet area in square feet"><label class="num"><input id="qAreaN" type="number" inputmode="numeric" min="50" value="${q.area}" aria-label="Carpet area"> sq ft</label></div>`;
}
function roomsList() {
  return `<div class="rooms">${S.pricing.rooms.map(r => { const n = q.rooms[r.id] || 0; return `<div class="room ${n ? 'on' : ''}"><div><b>${esc(r.name)}</b><small>from ${lakh(r.base * (S.pricing.finishes[0]?.mult || 1))}</small></div><div class="stepper"><button type="button" data-room="${esc(r.id)}" data-d="-1" aria-label="Fewer ${esc(r.name)}">−</button><output>${n}</output><button type="button" data-room="${esc(r.id)}" data-d="1" aria-label="More ${esc(r.name)}">+</button></div></div>`; }).join('')}</div>`;
}
function renderQuoteForm() {
  const pr = S.pricing;
  const design = (pr.scopes.find(s => s.id === q.scope) || {}).type === 'sqft';
  let s2 = '';
  if (q.mode === 'home') s2 = `<div class="qstep"><h3>Size of your home</h3><p>Pick the closest layout. You can fine-tune rooms below.</p>
      <div class="opts">${pr.homes.map(h => opt('home', h.id, q.home, h.name, '≈ ' + h.area.toLocaleString('en-IN') + ' sq ft')).join('')}</div>
      <div style="margin-top:18px">${areaRow(300, 6000, 50)}</div>
      <details style="margin-top:16px"><summary style="cursor:pointer;font-weight:500;min-height:44px;display:flex;align-items:center">Fine-tune rooms</summary>${roomsList()}</details></div>`;
  else if (q.mode === 'rooms') s2 = `<div class="qstep"><h3>Which rooms? <small>${Object.values(q.rooms).reduce((a, b) => a + b, 0)} selected</small></h3><p>Add each room you want designed.</p>${roomsList()}</div>`;
  else s2 = `<div class="qstep"><h3>Your commercial space</h3><p>Type of space and carpet area.</p>
      <div class="opts">${pr.commercial.map(c => opt('ctype', c.id, q.ctype, c.name, 'from ' + inr(c.rate * (pr.finishes[0]?.mult || 1)) + '/sq ft')).join('')}</div>
      <div style="margin-top:18px">${areaRow(200, 20000, 100)}</div></div>`;
  $('qform').innerHTML = `
    <div class="qstep"><h3>What are we designing?</h3><p>Start with the kind of project.</p><div class="opts">
      ${opt('mode', 'home', q.mode, 'Full home', 'Apartment or villa', `<svg viewBox="0 0 340 170">${P.sofa('#C9A887').g}</svg>`)}
      ${opt('mode', 'rooms', q.mode, 'Selected rooms', 'Kitchen, bedroom, wardrobes…', `<svg viewBox="0 0 360 240">${P.island().g}</svg>`)}
      ${opt('mode', 'commercial', q.mode, 'Commercial', 'Office, shop, café', `<svg viewBox="0 0 300 220">${P.desk().g}</svg>`)}
    </div></div>
    ${s2}
    <div class="qstep"><h3>What should we handle?</h3><p>Choose how much of the work you'd like us to take on.</p><div class="opts">${pr.scopes.map(s => opt('scope', s.id, q.scope, s.name, s.type === 'sqft' ? inr(s.rate) + '/sq ft · ' + s.note : s.note)).join('')}</div></div>
    ${design ? '' : `<div class="qstep"><h3>Finish level</h3><p>Sets the materials, hardware and detailing.</p><div class="opts">${pr.finishes.map(f => opt('finish', f.id, q.finish, f.name, f.note)).join('')}</div></div>
    <div class="qstep"><h3>Add-ons <small>optional</small></h3><p>Extras that are often part of a complete project.</p><div class="checks">${pr.addons.map(a => `<label class="check"><input type="checkbox" data-addon="${esc(a.id)}" ${q.addons.includes(a.id) ? 'checked' : ''}><div><b style="font-weight:500">${esc(a.name)}</b><span>${a.type === 'sqft' ? inr(a.rate) + ' per sq ft' : 'from ' + lakh(a.rate)}</span></div></label>`).join('')}</div></div>`}`;
}
$('qform').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.mode) { q.mode = d.mode; if (d.mode === 'home') applyHome(q.home); if (d.mode === 'rooms') { q.areaTouched = false; if (!Object.values(q.rooms).some(Boolean)) q.rooms = {kitchen: 1}; } if (d.mode === 'commercial' && q.area < 200) q.area = 1200; }
  else if (d.home) applyHome(d.home);
  else if (d.ctype) q.ctype = d.ctype;
  else if (d.scope) q.scope = d.scope;
  else if (d.finish) q.finish = d.finish;
  else if (d.room) { q.rooms = {...q.rooms, [d.room]: Math.max(0, Math.min(9, (q.rooms[d.room] || 0) + Number(d.d)))}; if (q.mode === 'home') q.home = ''; }
  else return;
  const y = b.getBoundingClientRect().top;
  const open = $('qform').querySelector('details')?.open;
  renderQuoteForm(); renderQuoteResult();
  if (open) $('qform').querySelector('details').open = true;
  const same = [...$('qform').querySelectorAll('button')].find(x => Object.entries(d).every(([k, v]) => x.dataset[k] === v));
  if (same) { window.scrollBy(0, same.getBoundingClientRect().top - y); same.focus({preventScroll: true}); }
  snap();
});
$('qform').addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'qArea' || t.id === 'qAreaN') {
    q.area = Math.max(0, Number(t.value) || 0); q.areaTouched = true;
    if (t.id === 'qArea') $('qAreaN').value = q.area; else if ($('qArea')) $('qArea').value = q.area;
    renderQuoteResult(); snap();
  }
  if (t.dataset.addon) { q.addons = t.checked ? [...new Set([...q.addons, t.dataset.addon])] : q.addons.filter(x => x !== t.dataset.addon); renderQuoteResult(); snap(); }
});
let lastQ = null;
function renderQuoteResult() {
  const r = lastQ = calcQuote(q, S.pricing);
  const has = r.total > 0;
  $('qTotal').textContent = has ? lakh(r.low) + ' – ' + lakh(r.high) : 'Pick a room';
  $('mTotal').textContent = has ? lakh(r.low) + ' – ' + lakh(r.high) : '—';
  $('qSub').textContent = has ? 'Estimated ' + r.scope.toLowerCase() + (r.scope.includes('Design only') ? '' : ', ' + r.finish.toLowerCase() + ' finish') + (r.gst ? ', before ' + r.gst + '% GST' : '') : 'Add at least one room to see an estimate.';
  const top = r.lines.slice(0, 6), rest = r.lines.slice(6).reduce((s, l) => s + l.amt, 0);
  if (rest) top.push({name: 'Other items', amt: rest});
  const max = Math.max(...top.map(l => l.amt), 1);
  $('qBars').innerHTML = top.map(l => `<div class="bar"><span>${esc(l.name)}</span><b style="font-weight:500">${lakh(l.amt)}</b><i style="--w:${(l.amt / max * 100).toFixed(1)}%"></i></div>`).join('');
  $('qFacts').innerHTML = `<div><span class="muted">Area</span><b>${r.area ? r.area.toLocaleString('en-IN') + ' sq ft' : '—'}</b></div><div><span class="muted">Timeline</span><b>about ${r.weeks}–${r.weeks + 2} weeks</b></div>`;
  $('qFine').textContent = 'This is an automatic estimate from typical rates. Your final quotation follows a site visit and depends on measurements, materials and design choices.' + (r.gst ? ' GST at ' + r.gst + '% is extra.' : '');
}
function quoteSummary(r = lastQ) {
  const lines = r.lines.map(l => '- ' + l.name + ': ' + inr(l.amt)).join('\n');
  return `Estimate ${inr(r.low)} to ${inr(r.high)} (${r.scope}${r.scope.includes('Design only') ? '' : ', ' + r.finish}). Area ${r.area} sq ft. Timeline about ${r.weeks}-${r.weeks + 2} weeks.\n${lines}`;
}
function waLink(text) {
  const n = digits(C().whatsapp || C().phone);
  return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : '';
}
const val = id => $(id).value.trim();
async function submitLead(kind, fields, noteEl, form) {
  const note = $(noteEl);
  if (!fields.name || digits(fields.phone).length < 8) { note.className = 'formnote err'; note.textContent = 'Please add your name and a phone number we can call.'; return; }
  const item = {id: newId(kind === 'quote' ? 'VQ' : 'VE'), kind, ...fields, createdAt: Date.now(), source: 'website'};
  if (kind === 'quote') item.quote = {...lastQ, input: structuredClone(q)};
  const waText = kind === 'quote'
    ? `Hi ${bn()}, I'm ${fields.name} (${fields.phone}${fields.city ? ', ' + fields.city : ''}). I'd like a call about my quote ${item.id}.\n${quoteSummary()}`
    : `Hi ${bn()}, I'm ${fields.name} (${fields.phone}${fields.city ? ', ' + fields.city : ''}). Enquiry: ${fields.type}, budget ${fields.budget}. ${fields.message || ''}`;
  const wa = waLink(waText);
  note.className = 'formnote'; note.textContent = 'Saving…';
  try {
    await saveLead(item);
    note.className = 'formnote ok';
    note.innerHTML = `Saved as ${esc(item.id)}. Our team will call you soon.` + (wa ? ` <a href="${esc(wa)}" target="_blank" rel="noopener">Also send it on WhatsApp</a>` : '');
    form.reset(); draft = {}; snap();
    V.emit('leadSaved');
  } catch {
    note.className = 'formnote';
    note.innerHTML = wa ? `To reach the studio, send it on WhatsApp: <a class="btn brass sm" style="margin-top:10px" href="${esc(wa)}" target="_blank" rel="noopener">Send on WhatsApp</a><br><span class="muted">This browser couldn't save it to our list.</span>` : 'This browser could not save it. Please call us instead.';
  }
}
$('qSave').addEventListener('submit', e => {
  e.preventDefault();
  if (!lastQ?.total) { $('qNote').className = 'formnote err'; $('qNote').textContent = 'Choose at least one room first.'; return; }
  submitLead('quote', {name: val('qName'), phone: val('qPhone'), email: val('qEmail'), city: val('qCity')}, 'qNote', e.target);
});
$('cform').addEventListener('submit', e => {
  e.preventDefault();
  submitLead('enquiry', {name: val('cName'), phone: val('cPhone'), email: val('cEmail'), city: val('cCity'), type: val('cType'), budget: val('cBudget'), message: val('cMsg')}, 'cNote', e.target);
});

/* keep typed values and quote choices across a page refresh */
let draft = {};
const fieldIds = ['qName', 'qPhone', 'qEmail', 'qCity', 'cName', 'cPhone', 'cEmail', 'cCity', 'cType', 'cBudget', 'cMsg'];
document.addEventListener('input', e => { if (fieldIds.includes(e.target.id)) { draft[e.target.id] = e.target.value; snap(); } });
function snap() { hot?.snapshot(() => ({q, draft})); }

/* ---------- process, materials, reviews, contact, footer ---------- */
function renderRest() {
  const c = C();
  $('steps').innerHTML = (c.process || []).map(s => `<li><div class="node"></div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('');
  $('mats').innerHTML = (c.materials || []).map(m => `<div class="mat"><div class="sw tx-${esc(m.tx || 'linen')}"></div><div class="t"><b>${esc(m.name)}</b><span>${esc(m.text)}</span></div></div>`).join('');
  const tq = (c.testimonials || []).filter(t => t.quote);
  $('reviews').hidden = !tq.length;
  $('quotes').innerHTML = tq.map(t => `<figure class="tq" style="margin:0"><blockquote>“${esc(t.quote)}”</blockquote><cite>${esc(t.name)}${t.place ? ', ' + esc(t.place) : ''}</cite></figure>`).join('');
  const tel = digits(c.phone);
  $('cinfo').innerHTML = [
    ['Call', c.phone, tel ? 'tel:+' + tel : ''], ['Email', c.email, c.email ? 'mailto:' + c.email : ''], ['Studio', c.address, ''], ['Hours', c.hours, '']
  ].filter(r => r[1]).map(([k, v, h]) => `<div><span class="ico"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" fill="var(--brass)"/></svg></span><div><span class="muted" style="font-size:13px">${k}</span><b>${h ? `<a href="${esc(h)}">${esc(v)}</a>` : esc(v)}</b></div></div>`).join('');
  const wa = waLink(`Hi ${bn()}, I'd like to talk about my space.`);
  $('waBtn').hidden = !wa; if (wa) { $('waBtn').href = wa; $('waBtn').target = '_blank'; $('waBtn').rel = 'noopener'; }
  $('footTitle').innerHTML = esc(c.footerTitle1) + ' <em>' + esc(c.footerTitle2) + '</em>';
  const soc = [['Instagram', c.instagram], ['Facebook', c.facebook], ['YouTube', c.youtube]].filter(s => /^https:\/\//.test(s[1] || ''));
  $('fcols').innerHTML = `
    <div><h4>Studio</h4><a href="#about">About</a><a href="#process">Process</a><a href="#projects">Projects</a></div>
    <div><h4>Services</h4>${(c.services || []).slice(0, 5).map(s => `<a href="#services">${esc(s.name)}</a>`).join('')}</div>
    <div><h4>Contact</h4>${c.phone ? `<a href="tel:+${digits(c.phone)}">${esc(c.phone)}</a>` : ''}${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}<span style="color:#B6A999">${esc(c.address)}</span></div>
    ${soc.length ? `<div><h4>Follow</h4>${soc.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div>` : ''}`;
  const brand = c.brand || 'VAALI';
  $('wordmark').textContent = brand;
  $('logo').innerHTML = c.logoAsset ? `<img src="${blob(c.logoAsset)}" alt="${esc(brand)} ${esc(c.brandSub)}">` : `<span>${esc(brand)}</span><small>${esc(c.brandSub || '')}</small>`;
  $('copy').textContent = '© ' + new Date().getFullYear() + ' ' + bn() + '. All rights reserved.';
  $('marquee').innerHTML = (() => { const items = (c.services || []).map(s => `<span>${esc(s.name)}</span>`).join(''); return items + items; })();
  document.title = bn();
}

function renderAll() { renderHero(); renderAbout(); renderServices(); renderRest(); observe(); }

/* ---------- nav, reveal, router ---------- */
$('burger').addEventListener('click', () => { const l = $('links'), o = !l.classList.contains('open'); l.classList.toggle('open', o); $('burger').setAttribute('aria-expanded', o); });
$('links').addEventListener('click', e => { if (e.target.tagName === 'A') { $('links').classList.remove('open'); $('burger').setAttribute('aria-expanded', 'false'); } });
addEventListener('scroll', () => {
  $('nav').classList.toggle('scrolled', scrollY > 20);
  const qr = $('quote').getBoundingClientRect();
  $('mbar').classList.toggle('show', qr.top < innerHeight * .5 && qr.bottom > innerHeight && lastQ?.total > 0);
}, {passive: true});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
function observe() { document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el)); }

function route() {
  const adm = location.hash === '#admin';
  $('site').hidden = adm; $('admin').hidden = !adm;
  $('mbar').hidden = adm;
  if (adm) { window.renderAdmin?.(); scrollTo(0, 0); }
}
addEventListener('hashchange', route);

on('content', () => { renderAll(); renderProjects(); });
on('pricing', () => { renderServices(); renderQuoteForm(); renderQuoteResult(); });
on('projects', renderProjects);
on('auth', () => { $('adminBanner').hidden = !S.admin; $('adminLink').hidden = !S.admin; route(); });

function start(d) {
  if (d?.q) q = {...q, ...d.q};
  else applyHome('2bhk');
  draft = d?.draft || {};
  renderAll(); renderProjects(); renderQuoteForm(); renderQuoteResult();
  for (const [k, v] of Object.entries(draft)) if ($(k)) $(k).value = v;
  route();
  V.init();
}
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
