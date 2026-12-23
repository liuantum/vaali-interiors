/* Vaali Design and Build — admin: quotations (list, builder, editor, sharing) */
window.VAdminQuotes = ({A, call, render, keepScroll, markDirty, ask, dialog, fieldHTML, prices, content}) => {
const {esc, inr, digits, toast, fmtDate, $} = V;
const {totals, sectionTotal, lineTotal, heading, groupsOf, buildQuotation, calcQuote, isExpired, today, qdocWith} = VQ;
const clone = x => structuredClone(x);
const list = () => A.d.quotes ||= [];
const linkOf = d => location.origin + '/q/' + d.id;
const P = p => esc(JSON.stringify(p));
const ST = {review: ['Needs review', 'new'], draft: ['Draft', ''], sent: ['Sent', 'contacted'], viewed: ['Viewed', 'quoted'], changes: ['Changes asked', 'new'], accepted: ['Accepted', 'won'], expired: ['Expired', 'lost']};
function state(d) {
  const r = A.d.qreply?.[d.id];
  if (r?.action === 'accept' && r.rev === d.rev) return 'accepted';
  if (r?.action === 'changes' && r.rev === d.rev) return 'changes';
  if (d.stage === 'draft') return 'draft';
  if (d.stage === 'estimate') return 'review';
  if (isExpired(d)) return 'expired';
  return A.d.qviews?.[d.id] ? 'viewed' : 'sent';
}
const chip = d => { const [l, c] = ST[state(d)]; return `<span class="st ${c ? 'st-' + c : ''}">${l}</span>`; };
const views = d => { const v = A.d.qviews?.[d.id], n = v?.views; return n ? `Opened ${n} time${n > 1 ? 's' : ''}, last ${fmtDate(v.last)}` : 'Not opened yet'; };

/* ---------- list ---------- */
let qf = 'all', qq = '';
function view() {
  const s = qq.toLowerCase(), L = [...list()].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)), n = k => L.filter(d => state(d) === k).length;
  const F = L.filter(d => (qf === 'all' || state(d) === qf) && (!s || [d.no, d.customer.name, d.customer.phone, d.property, d.city, d.type].join(' ').toLowerCase().includes(s)));
  return `<div class="ph"><div><h1>Quotations</h1><p class="sub">Each one has its own private link for the customer.</p></div><button class="btn sm" id="qnew">+ New quotation</button></div>
    <div class="toolbar"><input type="search" id="qsearch" placeholder="Search name, number, property…" aria-label="Search quotations" value="${esc(qq)}"><div class="seg">${[['all', 'All'], ...Object.entries(ST).map(([k, v]) => [k, v[0]])].filter(([k]) => k === 'all' || k === qf || n(k)).map(([k, l]) => `<button data-qf="${k}" aria-pressed="${qf === k}">${l}${k === 'all' ? '' : ` <small>${n(k)}</small>`}</button>`).join('')}</div></div>
    <div class="qlist">${F.map(d => `<article class="qrow"><button class="qmain" data-qopen="${esc(d.id)}"><span><b>${esc(d.customer.name || 'No name')}</b><small>${esc([d.no, d.type, d.city].filter(Boolean).join(' · '))}</small></span><span class="qamt"><b>${inr(totals(d).total)}</b><small>${esc(fmtDate(d.updatedAt))}</small></span>${chip(d)}</button>
      <div class="row"><button class="btn sm ghost" data-qopen="${esc(d.id)}">Edit</button><button class="btn sm" data-qshare="${esc(d.id)}">Share</button></div></article>`).join('') || `<div class="empty">${L.length ? 'No quotations match.' : 'No quotations yet. They appear here when a visitor saves a quote on the website, or when you create one.'}</div>`}</div>`;
}

/* ---------- builder dialog ---------- */
function builder({who = {}, choices, fresh = true}, done) {
  const pr = prices(), h = pr.homes[1] || pr.homes[0];
  const g = clone(choices || {mode: 'home', home: h?.id, rooms: {...h?.rooms}, area: h?.area || 1000, areaTouched: true, ctype: pr.commercial[0]?.id, finish: (pr.finishes[1] || pr.finishes[0])?.id, scope: (pr.scopes[1] || pr.scopes[0])?.id, addons: []});
  g.rooms ||= {}; g.addons ||= []; g.areaTouched = true;
  if (!g.area) g.area = Math.round(calcQuote({...g, areaTouched: false}, pr).area);
  const sel = (k, l, o) => `<div class="field"><label for="b-${k}">${l}</label><select id="b-${k}" data-b="${k}">${o.map(x => `<option value="${esc(x.id)}" ${x.id === g[k] ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>`;
  const body = () => `${fresh ? `<div class="grid">${[['name', 'Customer name'], ['phone', 'Phone'], ['email', 'Email'], ['city', 'City / area']].map(([k, l]) => `<div class="field half"><label for="w-${k}">${l}</label><input id="w-${k}" data-w="${k}" value="${esc(who[k] || '')}"></div>`).join('')}</div>` : '<p class="hint">This replaces the current categories with new ones from your rates.</p>'}
    <div class="seg" role="group" aria-label="Project type">${[['home', 'Full home'], ['rooms', 'Selected rooms'], ['commercial', 'Commercial']].map(([k, l]) => `<button type="button" data-mode="${k}" aria-pressed="${g.mode === k}">${l}</button>`).join('')}</div>
    <div class="grid3">${g.mode === 'home' ? sel('home', 'Layout', [...pr.homes, ...(g.home ? [] : [{id: '', name: 'Custom'}])]) : g.mode === 'commercial' ? sel('ctype', 'Type of space', pr.commercial) : ''}<div class="field"><label for="b-area">Area (sq ft)</label><input id="b-area" type="number" min="0" data-b="area" value="${esc(g.area)}"></div>${sel('scope', 'Scope', pr.scopes)}${sel('finish', 'Finish', pr.finishes)}</div>
    ${g.mode === 'commercial' ? '' : `<div class="broom">${pr.rooms.map(r => `<label><span>${esc(r.name)}</span><input type="number" min="0" max="9" data-room="${esc(r.id)}" value="${g.rooms[r.id] || 0}"></label>`).join('')}</div>`}
    <div class="badd">${pr.addons.map(a => `<label><input type="checkbox" data-addon="${esc(a.id)}" ${g.addons.includes(a.id) ? 'checked' : ''}> ${esc(a.name)}</label>`).join('')}</div>`;
  const d = dialog(`<div class="dhead"><h2>${fresh ? 'New quotation' : 'Rebuild from rates'}</h2><button type="button" class="round" data-x aria-label="Close">✕</button></div><div class="dbody" id="bbody">${body()}</div><div class="dfoot"><div><small>Before GST</small><b id="btot"></b></div><div class="row">${fresh ? '<button type="button" class="btn sm ghost" data-blank>Start blank</button>' : ''}<button type="button" class="btn sm" data-go>${fresh ? 'Create quotation' : 'Replace categories'}</button></div></div>`, 'wide');
  const sum = () => d.querySelector('#btot').textContent = inr(calcQuote(g, pr).total);
  sum();
  d.addEventListener('input', e => {
    const t = e.target, s = t.dataset;
    if (s.w) who[s.w] = t.value;
    if (s.b) { g[s.b] = s.b === 'area' ? Math.max(0, Number(t.value) || 0) : t.value; if (s.b === 'home') { const h = pr.homes.find(x => x.id === t.value); if (h) { g.rooms = {...h.rooms}; g.area = h.area; } d.querySelector('#bbody').innerHTML = body(); d.querySelector('#b-home')?.focus(); } }
    if (s.room) g.rooms[s.room] = Math.min(9, Math.max(0, Math.round(Number(t.value)) || 0));
    if (s.addon) g.addons = t.checked ? [...new Set([...g.addons, s.addon])] : g.addons.filter(x => x !== s.addon);
    sum();
  });
  d.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mode) { g.mode = b.dataset.mode; d.querySelector('#bbody').innerHTML = body(); sum(); }
    if ('blank' in b.dataset) { d.close(); done(null, who); }
    if ('go' in b.dataset) { if (!calcQuote(g, pr).total) return toast('Choose at least one room or enter an area.'); d.close(); done(g, who); }
  });
}
const make = o => buildQuotation({pricing: prices(), qdoc: content().quoteDoc, ...o});
function open(d, isNew) { A.tab = 'quotes'; A.edit = null; A.q = clone(d); A.qName = d.customer.name; A.qDirty = !!isNew; render(); scrollTo(0, 0); }
function create(who = {}, leadId = '') { builder({who: {...who}}, (q, w) => { const d = make({q, who: w, leadId}); if (!q) d.sections = [{name: 'Scope of work', note: '', items: [blankItem()]}]; open(d, true); }); }
function fromLead(l) {
  const old = l.quotation && list().find(d => d.id === l.quotation);
  if (old) return open(old);
  if (l.choices) return open(make({q: l.choices, who: l, leadId: l.id}), true);
  if (l.quote?.lines?.length) return open(make({lines: l.quote.lines, who: {...l, area: l.quote.area, weeks: l.quote.weeks, scope: l.quote.scope, finish: l.quote.finish}, leadId: l.id}), true);
  create({name: l.name, phone: l.phone, email: l.email, city: l.city}, l.id);
}

/* ---------- editor ---------- */
const blankItem = () => ({name: '', text: '', qty: 1, unit: 'nos', rate: 0});
const F = (key, label, o = {}) => ({key, label, type: 'text', ...o});
function sumHTML(d) {
  const t = totals(d);
  return `<div class="sline"><span>Subtotal</span><b>${inr(t.subtotal)}</b></div>${t.discount ? `<div class="sline"><span>Discount</span><b>− ${inr(t.discount)}</b></div>` : ''}<div class="sline"><span>GST ${esc(d.gstPct)}%</span><b>${inr(t.gst)}</b></div><div class="sline big"><span>Total</span><b>${inr(t.total)}</b></div>${d.payments.length && !t.paymentsFull ? '<p class="swarn">Payment stages do not add up to 100%.</p>' : ''}`;
}
const UNITS = `<datalist id="units">${['nos', 'sq ft', 'rft', 'set', 'lot', 'hrs'].map(u => `<option value="${u}">`).join('')}</datalist>`;
// One category with its sub-categories and items. `root` is 'quote' for a quotation or 'catalogue' for the saved list, which has no quantities.
function categoryHTML(L, i, root) {
  const s = L[i], q = root === 'quote', last = L.length - 1, n = s.items.length, name = s.name || 'this category';
  const inp = (path, v, o = '') => `<input data-root="${root}" data-path="${P(['sections', i, ...path])}" value="${esc(v ?? '')}" ${o}>`;
  const btn = (k, j, label, icon, off) => `<button data-qi="${k}" data-i="${i}" data-j="${j}" title="${label}" aria-label="${label}" ${off ? 'disabled' : ''}>${icon}</button>`;
  const row = (it, j) => {
    if (it.head) { const [up, down] = headMoves(s.items, j); return `<div class="qsub">${inp(['items', j, 'name'], it.name, 'placeholder="Sub-category, such as Cabinets" aria-label="Sub-category name"')}${q ? `<b data-gt="${i}-${j}">${inr(groupTotal(s, j))}</b>` : ''}<div class="mini">${btn('addin', j, 'Add item to this sub-category', '+')}${btn('up', j, 'Move sub-category up', '↑', up < 0)}${btn('down', j, 'Move sub-category down', '↓', down < 0)}${btn('del', j, 'Delete sub-category', '✕')}</div></div>`; }
    const f = k => ['items', j, k];
    return `<div class="qit ${q ? '' : 'nq'}"><div>${inp(f('name'), it.name, 'placeholder="Item" aria-label="Item"')}${inp(f('text'), it.text, 'class="qtext" placeholder="Material, size or other detail" aria-label="Item detail"')}</div>${q ? `<label><span>Qty</span>${inp(f('qty'), it.qty, 'type="number" min="0" step="any" data-num="1" aria-label="Quantity"')}</label>` : ''}<label><span>Unit</span>${inp(f('unit'), it.unit, 'list="units" aria-label="Unit"')}</label><label><span>Rate ₹</span>${inp(f('rate'), it.rate, 'type="number" min="0" step="any" data-num="1" aria-label="Rate"')}</label>${q ? `<b data-lt="${i}-${j}">${inr(lineTotal(it))}</b>` : ''}<div class="mini">${btn('up', j, 'Move item up', '↑', !j && (!q || !i))}${btn('down', j, 'Move item down', '↓', j === n - 1 && (!q || i === last))}${btn('del', j, 'Delete item', '✕')}</div></div>`;
  };
  return `<section class="panel qs"><div class="qsh">${inp(['name'], s.name, 'class="qsn" placeholder="Category, such as Kitchen" aria-label="Category name"')}${q ? `<b data-st="${i}">${inr(sectionTotal(s))}</b>` : ''}<div class="mini"><button data-qs="up" data-i="${i}" aria-label="Move category up" ${i ? '' : 'disabled'}>↑</button><button data-qs="down" data-i="${i}" aria-label="Move category down" ${i < last ? '' : 'disabled'}>↓</button><button data-qs="copy" data-i="${i}" title="Duplicate category" aria-label="Duplicate category">⧉</button><button data-qs="del" data-i="${i}" title="Delete category" aria-label="Delete ${esc(name)}">✕</button></div></div>
    ${inp(['note'], s.note, 'class="qnote" placeholder="Note under the category name (optional)" aria-label="Category note"')}
    ${n ? `<div class="qit qith ${q ? '' : 'nq'}" aria-hidden="true"><span>Item</span>${q ? '<span>Qty</span>' : ''}<span>Unit</span><span>Rate ₹</span>${q ? '<span>Amount</span>' : ''}<span></span></div>` : '<p class="hint" style="margin:14px 0 0">No items yet.</p>'}
    ${s.items.map(row).join('')}
    <div class="row qadd"><button class="btn sm ghost" data-qi="add" data-i="${i}">+ Add item</button><button class="btn sm ghost" data-qi="sub" data-i="${i}">+ Add sub-category</button>${q ? `<button class="btn sm ghost" data-qpick="${i}">+ Pick from saved list</button><button class="textbtn" data-qkeep="${i}">Save to my list</button>` : ''}</div></section>`;
}
// A sub-category moves with its items. Returns where it would go: [start of the block above, start of the block below], or -1.
const blockEnd = (I, j) => { let k = j + 1; while (k < I.length && !I[k].head) k++; return k; };
function headMoves(I, j) { let up = j - 1; while (up >= 0 && !I[up].head) up--; const end = blockEnd(I, j); return [up, end < I.length ? end : -1]; }
const groupTotal = (s, j) => s.items.slice(j + 1, blockEnd(s.items, j)).reduce((t, it) => t + lineTotal(it), 0);

/* ---------- saved list ---------- */
let li = 0;
function listView() {
  const L = A.cat.sections; li = Math.max(0, Math.min(li, L.length - 1));
  return `<div class="ph"><div><h1>Categories & items</h1><p class="sub">Your own list of work and rates. Pick from it in any quotation.</p></div><button class="btn sm" data-qs="add">+ Add category</button></div>
    ${A.d.catalogue ? '' : '<div class="notice"><div><b>This list was filled from your Rates</b><p>Change anything here and save to make it yours. Rates here are your normal prices, before finish levels.</p></div></div>'}
    ${UNITS}${L.length ? `<div class="seg catseg" role="group" aria-label="Category">${L.map((s, i) => `<button data-qcat="${i}" aria-pressed="${i === li}">${esc(s.name || 'New category')} <small>${s.items.filter(x => !x.head).length}</small></button>`).join('')}</div>${categoryHTML(L, li, 'catalogue')}` : '<div class="empty">No categories yet. Add one to start your list.</div>'}
    <p class="hint">Changing this list does not change quotations you have already made. What the website’s automatic quotation includes for each room is set in Rates.</p>`;
}
async function saveList(cat) { const r = await call('saveCatalogue', {data: cat}); A.d.catalogue = r.catalogue; A.cat = clone(r.catalogue); }
const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
// Puts items into a category under the sub-category of that name, which is made when missing.
function addTo(s, sub, items) {
  const I = s.items, j = sub ? I.findIndex(x => x.head && same(x.name, sub)) : -1;
  if (sub && j < 0) I.push(heading(sub), ...items);
  else if (sub) I.splice(blockEnd(I, j), 0, ...items);
  else { const h = I.findIndex(x => x.head); I.splice(h < 0 ? I.length : h, 0, ...items); }
}
const isBlank = it => !it.head && !it.name && !it.text && !Number(it.rate);
function pickItems(into) {
  const L = A.cat.sections, chosen = new Set(); let find = '';
  const rows = () => L.map((s, a) => {
    const hit = same(s.name, find) || s.name.toLowerCase().includes(find), G = groupsOf(s).map(g => ({...g, items: g.items.filter(it => it.name && (hit || (g.name + ' ' + it.name + ' ' + it.text).toLowerCase().includes(find)))})).filter(g => g.items.length);
    if (!G.length) return '';
    const keys = G.flatMap(g => g.items.map(it => a + '-' + s.items.indexOf(it))), all = keys.every(k => chosen.has(k));
    return `<div class="pkc"><label class="pkh"><input type="checkbox" data-all="${keys.join(' ')}" ${all ? 'checked' : ''}><b>${esc(s.name)}</b></label>${G.map(g => `${g.name ? `<p>${esc(g.name)}</p>` : ''}${g.items.map(it => { const k = a + '-' + s.items.indexOf(it); return `<label><input type="checkbox" data-k="${k}" ${chosen.has(k) ? 'checked' : ''}><span>${esc(it.name)}${it.text ? `<small>${esc(it.text)}</small>` : ''}</span><em>${inr(it.rate)}${it.unit ? ' / ' + esc(it.unit) : ''}</em></label>`; }).join('')}`).join('')}</div>`;
  }).join('') || `<div class="empty">${L.length ? 'Nothing matches.' : 'Your saved list is empty. Add to it in Categories & items.'}</div>`;
  const title = into === null ? 'Pick from saved list' : 'Add to ' + (A.q.sections[into].name || 'this category');
  const d = dialog(`<div class="dhead"><h2>${esc(title)}</h2><button type="button" class="round" data-x aria-label="Close">✕</button></div><div class="pkf"><input type="search" placeholder="Search items…" aria-label="Search items"></div><div class="dbody pk">${rows()}</div><div class="dfoot"><div><small data-n></small></div><button type="button" class="btn sm" data-go disabled>Add items</button></div>`, 'wide');
  const draw = () => { d.querySelector('.pk').innerHTML = rows(); }, count = () => { const n = chosen.size; d.querySelector('[data-n]').textContent = n ? `${n} selected` : 'Tick a category to take all of it.'; d.querySelector('[data-go]').disabled = !n; };
  count();
  d.addEventListener('input', e => {
    const t = e.target;
    if (t.type === 'search') { find = t.value.trim().toLowerCase(); draw(); return; }
    for (const k of (t.dataset.all || t.dataset.k).split(' ')) chosen[t.checked ? 'add' : 'delete'](k);
    if (t.dataset.all) t.closest('.pkc').querySelectorAll('[data-k]').forEach(c => c.checked = t.checked);
    else { const h = t.closest('.pkc').querySelector('[data-all]'); h.checked = h.dataset.all.split(' ').every(k => chosen.has(k)); }
    count();
  });
  d.querySelector('[data-go]').onclick = () => {
    const S = A.q.sections;
    // An untouched new category would only be in the way.
    if (into === null) for (let k = S.length - 1; k >= 0; k--) if (S[k].items.every(isBlank) && (!S[k].name || S[k].name === 'Scope of work')) S.splice(k, 1);
    L.forEach((s, a) => {
      const G = groupsOf(s).map(g => [g.name, g.items.filter(it => chosen.has(a + '-' + s.items.indexOf(it))).map(it => ({...clone(it), qty: 1}))]).filter(g => g[1].length);
      if (!G.length) return;
      let to = into === null ? S.find(x => same(x.name, s.name)) : S[into];
      if (!to) S.push(to = {name: s.name, note: s.note, items: []});
      to.items = to.items.filter(it => !isBlank(it));
      G.forEach(([sub, items]) => addTo(to, sub, items));
    });
    d.close(); toast(`${chosen.size} item${chosen.size > 1 ? 's' : ''} added. Set the quantities.`); changed();
  };
}
async function keep(s) {
  const name = s.name.replace(/\s×\s\d+$/, '').trim(), items = s.items.filter(it => !it.head && it.name.trim());
  if (!name || !items.length) return toast('Give the category a name and at least one item first.');
  const cat = clone(A.cat); let to = cat.sections.find(x => same(x.name, name)), added = 0, updated = 0;
  if (!to) cat.sections.push(to = {name, note: s.note, items: []});
  for (const g of groupsOf(s)) for (const it of g.items) {
    if (!it.name.trim()) continue;
    const old = to.items.find(x => !x.head && same(x.name, it.name));
    if (old) { Object.assign(old, {text: it.text, unit: it.unit, rate: it.rate}); updated++; } else { addTo(to, g.name, [{...clone(it), qty: 1}]); added++; }
  }
  await saveList(cat);
  toast(`“${name}” saved to your list: ${[added && added + ' added', updated && updated + ' updated'].filter(Boolean).join(', ')}.`);
}

function editor() {
  const d = A.q, r = A.d.qreply?.[d.id], saved = !!d.id, inp = (path, v, o = '') => `<input data-root="quote" data-path="${P(path)}" value="${esc(v ?? '')}" ${o}>`;
  return `<div class="ph"><div><button class="textbtn" data-qback>← All quotations</button><h1>${esc(d.customer.name || 'New quotation')}</h1><p class="sub">${esc(d.no || 'Number is given when you save')} ${saved ? chip(d) : '<span class="st">Not saved</span>'}</p></div>
      <div class="row">${saved ? `<a class="btn sm ghost" href="${esc('/q/' + d.id)}" target="_blank" rel="noopener">Preview ↗</a>` : ''}${d.stage === 'draft' ? '<button class="btn sm ghost" data-save="quote">Save draft</button>' : ''}<button class="btn sm" data-qconfirm>${d.stage === 'final' ? 'Share' : d.stage === 'estimate' ? 'Confirm & share' : 'Save & share'}</button></div></div>
    ${r ? `<div class="notice"><div><b>${esc(r.name)} ${r.action === 'accept' ? 'accepted' : 'asked for changes to'} ${r.rev === d.rev ? 'this quotation' : 'an earlier version'}</b><p>${esc(fmtDate(r.at))}, at ${inr(r.total)}${r.message ? '. “' + esc(r.message) + '”' : ''}</p></div></div>` : ''}
    ${d.stage === 'estimate' ? '<div class="notice"><div><b>Created automatically from the website</b><p>The customer can already open it as a preliminary estimate. Check the figures, then confirm it so they can accept.</p></div></div>' : ''}
    ${UNITS}
    <div class="qedit"><div>
      <section class="panel"><h3>Customer and project</h3><div class="grid">${[F('name', 'Customer name', {half: 1}), F('greet', 'Shown on quotation as', {half: 1}), F('phone', 'Phone (for WhatsApp)', {half: 1}), F('email', 'Email', {half: 1})].map(f => fieldHTML(f, ['customer'], d, 'quote')).join('')}
        ${[F('property', 'Property name', {half: 1}), F('city', 'Location', {half: 1}), F('type', 'Project type', {half: 1}), F('area', 'Area (sq ft)', {half: 1, type: 'number'}), F('scope', 'Scope', {half: 1}), F('finish', 'Finish', {half: 1}), F('weeks', 'Timeline (weeks)', {half: 1, type: 'number'})].map(f => fieldHTML(f, [], d, 'quote')).join('')}
        <div class="field half"><label for="q-valid">Valid until</label><input id="q-valid" type="date" data-root="quote" data-path="${P(['validUntil'])}" value="${esc(d.validUntil)}"></div></div></section>
      <div class="arrhead"><h2 class="h2s">Categories and items</h2><button class="btn sm ghost" data-qrebuild>Rebuild from rates</button></div>
      ${d.sections.map((_, i) => categoryHTML(d.sections, i, 'quote')).join('')}
      <div class="row"><button class="btn ghost sm" data-qs="add">+ Add category</button><button class="btn ghost sm" data-qpick="all">+ Pick from saved list</button></div>
      <section class="panel" style="margin-top:18px"><h3>Payment schedule</h3>${d.payments.map((p, i) => `<div class="qpayr">${inp(['payments', i, 'name'], p.name, 'placeholder="Stage" aria-label="Payment stage"')}<label>${inp(['payments', i, 'pct'], p.pct, 'type="number" min="0" max="100" step="any" data-num="1" aria-label="Percent"')}<span>%</span></label><b data-pt="${i}">${inr(totals(d).payments[i].amt)}</b><div class="mini"><button data-qp="${i}" aria-label="Delete stage">✕</button></div></div>`).join('')}<button class="btn sm ghost" data-qp="add">+ Add stage</button></section>
      <section class="panel"><h3>Wording</h3><div class="grid">${fieldHTML(F('intro', 'Opening note', {type: 'textarea'}), [], d, 'quote')}${fieldHTML(F('terms', 'Terms and conditions (one per line)', {type: 'lines'}), [], d, 'quote')}${fieldHTML(F('notes', 'Private notes (the customer never sees these)', {type: 'textarea'}), [], d, 'quote')}</div></section>
    </div>
    <aside class="qside"><section class="panel"><h3>Total</h3><div id="qsum">${sumHTML(d)}</div>
        <div class="grid" style="margin-top:14px"><div class="field half"><label for="q-dt">Discount in</label><select id="q-dt" data-root="quote" data-path="${P(['discountType'])}"><option value="flat" ${d.discountType === 'flat' ? 'selected' : ''}>₹</option><option value="pct" ${d.discountType === 'pct' ? 'selected' : ''}>%</option></select></div>${fieldHTML(F('discount', 'Discount', {half: 1, type: 'number', step: 'any'}), [], d, 'quote')}${fieldHTML(F('gstPct', 'GST %', {type: 'number', step: 'any'}), [], d, 'quote')}</div></section>
      ${saved ? `<section class="panel"><h3>Customer link</h3><p class="hint">${d.stage === 'draft' ? 'The link works once you share the quotation.' : esc(views(d))}</p><div class="qmore"><button data-qcopy="${esc(d.id)}">Copy link</button><button data-qdup>Duplicate quotation</button>${d.stage === 'draft' ? '' : '<button data-qpull>Turn off the link</button>'}<button class="dng" data-qdel>Delete quotation</button></div></section>` : ''}</aside></div>`;
}
function refresh() {
  const d = A.q; if (!d) return;
  d.sections.forEach((s, i) => { const b = document.querySelector(`[data-st="${i}"]`); if (b) b.textContent = inr(sectionTotal(s)); s.items.forEach((it, j) => { const c = document.querySelector(`[data-${it.head ? 'gt' : 'lt'}="${i}-${j}"]`); if (c) c.textContent = inr(it.head ? groupTotal(s, j) : lineTotal(it)); }); });
  totals(d).payments.forEach((p, i) => { const b = document.querySelector(`[data-pt="${i}"]`); if (b) b.textContent = inr(p.amt); });
  if ($('qsum')) $('qsum').innerHTML = sumHTML(d);
}
function put(d) {
  const L = list(), i = L.findIndex(x => x.id === d.id); if (i >= 0) L[i] = d; else L.push(d);
  const l = d.leadId && A.d.leads.find(x => x.id === d.leadId);
  if (l) { l.quotation ||= d.id; const m = A.d.meta[l.id] || {}; if (d.stage === 'final' && ['new', 'contacted', 'visit', undefined].includes(m.status)) A.d.meta[l.id] = {...m, status: 'quoted'}; }
}
async function store(stage) {
  const d = {...A.q, stage: stage || A.q.stage}, r = d.id && A.d.qreply?.[d.id];
  if (!d.customer.name.trim()) { toast('Add the customer’s name first.'); return null; }
  if (r?.action === 'accept' && r.rev === d.rev && A.qDirty && !await ask('The customer has accepted this version. If you save changes, they will need to accept again.', 'Save anyway')) return null;
  const {quote} = await call('saveQuote', {data: d});
  put(quote); A.q = clone(quote); A.qDirty = false;
  return quote;
}
async function save() { if (await store()) { toast('Quotation saved.'); keepScroll(render); } }

/* ---------- sharing ---------- */
function message(d) {
  const c = content(), name = d.customer.greet || d.customer.name || 'there', v = {name, link: linkOf(d), number: d.no, total: inr(totals(d).total)};
  const t = qdocWith(c.quoteDoc).message || '{link}', text = t.replace(/\{(name|link|number|total)\}/g, (_, k) => v[k]);
  return t.includes('{link}') ? text : text + '\n' + v.link;
}
async function copy(text, ok) { try { await navigator.clipboard.writeText(text); toast(ok); } catch { toast('Copying is blocked here. Select the text and copy it.'); } }
function share(d) {
  const tel = digits(d.customer.phone), n = tel.length === 10 ? '91' + tel : tel;
  const g = dialog(`<div class="dhead"><h2>Share with ${esc(d.customer.name)}</h2><button type="button" class="round" data-x aria-label="Close">✕</button></div><div class="dbody"><div class="field"><label for="shmsg">Message</label><textarea id="shmsg" rows="6">${esc(message(d))}</textarea></div><p class="hint">${n ? `WhatsApp opens a chat with ${esc(d.customer.phone)}. You press send there.` : 'No phone number saved, so WhatsApp will ask you to pick a contact.'}</p></div>
    <div class="dfoot"><div class="row"><button type="button" class="btn sm" data-s="wa">Open WhatsApp</button><button type="button" class="btn sm ghost" data-s="mail">Email</button><button type="button" class="btn sm ghost" data-s="msg">Copy message</button><button type="button" class="btn sm ghost" data-s="link">Copy link</button></div></div>`);
  g.addEventListener('click', e => {
    const s = e.target.closest('[data-s]')?.dataset.s; if (!s) return; const m = g.querySelector('#shmsg').value;
    if (s === 'wa') window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
    if (s === 'mail') location.href = 'mailto:' + encodeURIComponent(d.customer.email || '') + '?subject=' + encodeURIComponent('Your quotation ' + d.no) + '&body=' + encodeURIComponent(m);
    if (s === 'msg') copy(m, 'Message copied.');
    if (s === 'link') copy(linkOf(d), 'Link copied.');
  });
}

/* ---------- events ---------- */
const changed = () => { markDirty(A.q ? 'quote' : 'catalogue'); keepScroll(render); };
async function click(b) {
  const s = b.dataset, d = A.q || (A.tab === 'items' ? A.cat : null), i = Number(s.i), j = Number(s.j);
  if (b.id === 'qnew') { create(); return true; }
  if (s.newquote) { const c = A.d.contacts.find(x => x.id === s.newquote); create({name: c.name, phone: c.phone, email: c.email, city: c.city}); return true; }
  if (s.leadquote) { fromLead(A.d.leads.find(l => l.id === s.leadquote)); return true; }
  if (s.qopen) { open(list().find(x => x.id === s.qopen)); return true; }
  if (s.qf) { qf = s.qf; render(); return true; }
  if (s.qcopy) { copy(linkOf({id: s.qcopy}), 'Link copied.'); return true; }
  if (s.qshare) { const x = list().find(y => y.id === s.qshare); if (x.stage === 'final') share(x); else { open(x); toast('Check the figures, then press ' + (x.stage === 'estimate' ? 'Confirm & share.' : 'Save & share.')); } return true; }
  if (!d) return false;
  if (s.qcat) { li = Number(s.qcat); keepScroll(render); return true; }
  if (s.qpick) { pickItems(s.qpick === 'all' ? null : Number(s.qpick)); return true; }
  if (s.qkeep) { if (A.busy) return true; A.busy = true; try { await keep(d.sections[Number(s.qkeep)]); } finally { A.busy = false; } return true; }
  if ('qback' in s) { if (A.qDirty && !await ask('Leave without saving this quotation?', 'Leave')) return true; A.q = null; A.qDirty = false; render(); return true; }
  if ('qconfirm' in s) {
    if (A.busy) return true; A.busy = true; b.disabled = true;
    try { if (!totals(d).total) { toast('Add at least one item with a rate first.'); return true; } let x = d; if (d.stage !== 'final' || A.qDirty || !d.id) { x = await store('final'); if (x) keepScroll(render); } if (x) share(x); } finally { A.busy = false; if (b.isConnected) b.disabled = false; }
    return true;
  }
  if ('qrebuild' in s) { const l = A.d.leads.find(x => x.id === d.leadId); builder({choices: l?.choices, fresh: false}, q => { const n = make({q, who: d.customer}); for (const k of ['sections', 'area', 'scope', 'finish', 'type', 'weeks']) d[k] = n[k]; changed(); }); return true; }
  if (s.qs) { const S = d.sections;
    if (s.qs === 'add') { S.push({name: '', note: '', items: [blankItem()]}); li = S.length - 1; }
    else if (s.qs === 'copy') { S.splice(i + 1, 0, clone(S[i])); li = i + 1; }
    else if (s.qs === 'del') { if (!await ask(`Remove “${S[i].name || 'this category'}” and everything in it?`, 'Remove')) return true; S.splice(i, 1); }
    else { const k = s.qs === 'up' ? i - 1 : i + 1; [S[i], S[k]] = [S[k], S[i]]; li = k; }
    changed(); if (s.qs === 'add') [...document.querySelectorAll('.qsn')].pop()?.focus(); return true; }
  if (s.qi) {
    const S = d.sections, I = S[i].items, it = I[j]; let at = -1;
    if (s.qi === 'add') at = I.push(blankItem()) - 1;
    else if (s.qi === 'addin') I.splice(at = blockEnd(I, j), 0, blankItem());
    else if (s.qi === 'sub') { at = I.push(heading('')) - 1; I.push(blankItem()); }
    else if (it.head) {
      const end = blockEnd(I, j), [up, down] = headMoves(I, j);
      if (s.qi === 'del') { if (end - j > 1 && !await ask(`Remove “${it.name || 'this sub-category'}” and its ${end - j - 1} item${end - j > 2 ? 's' : ''}?`, 'Remove')) return true; I.splice(j, end - j); }
      else if (s.qi === 'up') I.splice(up, 0, ...I.splice(j, end - j));
      else I.splice(j, 0, ...I.splice(down, blockEnd(I, down) - down));
    }
    else if (s.qi === 'del') I.splice(j, 1);
    // past the edge of a category, an item moves on into the next one
    else if (s.qi === 'up') { if (j) [I[j - 1], I[j]] = [it, I[j - 1]]; else S[i - 1].items.push(...I.splice(j, 1)); }
    else if (j < I.length - 1) [I[j], I[j + 1]] = [I[j + 1], it]; else S[i + 1].items.unshift(...I.splice(j, 1));
    changed(); if (at >= 0) document.querySelector(`[data-path='${JSON.stringify(['sections', i, 'items', at, 'name'])}']`)?.focus(); return true; }
  if (s.qp) { if (s.qp === 'add') d.payments.push({name: '', pct: 0}); else d.payments.splice(Number(s.qp), 1); changed(); return true; }
  if ('qdup' in s) { const n = clone(d); Object.assign(n, {id: '', no: '', rev: 1, stage: 'draft', leadId: '', date: today(), validUntil: today(Number(qdocWith(content().quoteDoc).validDays) || 15)}); open(n, true); toast('This is a copy. Save it to give it its own number and link.'); return true; }
  if ('qpull' in s) { if (await ask('Turn off the customer’s link? They will see that it is not available until you share it again.', 'Turn off') && await store('draft')) { toast('The link is off.'); render(); } return true; }
  if ('qdel' in s) { if (!await ask(`Delete quotation ${d.no}? The customer’s link will stop working. This cannot be undone.`, 'Delete')) return true; await call('deleteQuote', {id: d.id}); A.d.quotes = list().filter(x => x.id !== d.id); const l = A.d.leads.find(x => x.quotation === d.id); if (l) delete l.quotation; A.q = null; A.qDirty = false; toast('Quotation deleted.'); render(); return true; }
  return false;
}
function input(t) {
  if (t.id === 'qsearch') { qq = t.value; const p = t.selectionStart; render(); const n = $('qsearch'); n.focus(); n.setSelectionRange(p, p); }
  if (t.dataset.root === 'quote') {
    // Keep "shown as" in step with the name until it is edited by hand.
    if (t.dataset.path === '["customer","name"]') { const g = A.q.customer, box = document.querySelector(`[data-path='["customer","greet"]']`), old = A.qName ?? ''; if (!g.greet || g.greet === old || g.greet === old + ' & Family') { g.greet = t.value && (g.greet.endsWith(' & Family') || !g.greet) ? t.value + ' & Family' : t.value; if (box) box.value = g.greet; } A.qName = t.value; }
    refresh();
  }
}
return {view, editor, listView, saveList, click, input, save, state, chip, list, totals};
};
