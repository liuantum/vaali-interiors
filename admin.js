/* Vaali Interiors — admin */
{
const {S, on, esc, inr, lakh, digits, blob, newId, fmtDate, merge, DEF_C, DEF_PRICING, act} = V;
const canSave = () => S.web ? !!(S.storage && S.admin) : !!S.db;
const $ = id => document.getElementById(id);
const root = $('admin');
let tab = 'overview', sub = null, draft = null, draftKind = null, dirty = false;

const STATUSES = [['new', 'New'], ['contacted', 'Contacted'], ['visit', 'Site visit'], ['won', 'Won'], ['lost', 'Lost']];
const TAGS = ['Client', 'Lead', 'Architect', 'Vendor', 'Carpenter', 'Other'];
const ICONS = Object.keys(ART.P);
const TX = ['walnut', 'trav', 'terr', 'glass', 'linen', 'brass', 'marble', 'cane'];

/* ---------- path helpers ---------- */
const getP = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
const setP = (o, p, v) => { const ks = p.split('.'); const last = ks.pop(); const t = ks.reduce((a, k) => a[k] ??= {}, o); t[last] = v; };

/* ---------- schemas ---------- */
const SERVICE_KEYS = () => ['home', 'design', 'commercial', ...S.pricing.rooms.map(r => r.id)];
const CONTENT = [
  ['Brand', [['brand', 'Brand name (logo text)'], ['brandSub', 'Under the name'], ['logoAsset', 'Logo image (optional)', 'image'], ['tagline', 'Small line above the headline']]],
  ['Hero', [['heroTitle1', 'Headline, first line'], ['heroTitle2', 'Headline, second line (italic)'], ['heroText', 'Intro text', 'textarea'], ['heroImage', 'Hero photo (shown inside the arch)', 'image'], ['heroChips', 'Highlight chips', 'list']]],
  ['About', [['aboutTitle1', 'Title, first line'], ['aboutTitle2', 'Title, second line (italic)'], ['aboutText', 'Main text', 'textarea'], ['aboutText2', 'Second line', 'textarea'], ['aboutImage', 'Large arch photo', 'image'], ['aboutImage2', 'Small photo', 'image'],
    ['stats', 'Figures (only real ones; hidden when empty)', 'objects', [['value', 'Figure, e.g. 150+'], ['label', 'Label, e.g. homes delivered']]]]],
  ['Services', [['services', 'Services', 'objects', [['name', 'Name'], ['text', 'Description', 'textarea'], ['icon', 'Illustration', 'select', () => ICONS], ['quote', 'Quote preset', 'select', SERVICE_KEYS]]]]],
  ['Process', [['process', 'Steps', 'objects', [['name', 'Step'], ['text', 'Description', 'textarea']]]]],
  ['Materials', [['materials', 'Material cards', 'objects', [['name', 'Name'], ['text', 'Short line'], ['tx', 'Texture', 'select', () => TX]]]]],
  ['Client words', [['testimonials', 'Testimonials (add real client words only; hidden when empty)', 'objects', [['quote', 'Quote', 'textarea'], ['name', 'Client name'], ['place', 'Project or area']]]]],
  ['Contact', [['phone', 'Phone'], ['whatsapp', 'WhatsApp number (with country code)'], ['email', 'Email'], ['address', 'Studio address', 'textarea'], ['hours', 'Opening hours'], ['instagram', 'Instagram link (https://…)'], ['facebook', 'Facebook link'], ['youtube', 'YouTube link']]],
  ['Footer', [['footerTitle1', 'Closing line, first part'], ['footerTitle2', 'Closing line, italic part']]]
];
const PRICING = [
  ['General', [['rangePct', 'Estimate range ± %', 'number'], ['gstPct', 'GST %', 'number'], ['weeksBase', 'Timeline: base weeks', 'number'], ['weeksPerLakh', 'Timeline: extra weeks per ₹1 L', 'number']]],
  ['Finish levels', [['finishes', 'Finish levels', 'objects', [['name', 'Name'], ['mult', 'Price multiplier (1 = base)', 'number'], ['note', 'What it includes']]]]],
  ['Scope', [['scopes', 'Scope options', 'objects', [['name', 'Name'], ['type', 'Priced as', 'select', () => ['mult', 'sqft']], ['rate', 'Multiplier (mult) or ₹ per sq ft (sqft)', 'number'], ['note', 'Short note']]]]],
  ['Rooms', [['rooms', 'Room prices (essential finish, design + furnishing)', 'objects', [['name', 'Room'], ['base', 'Base price ₹', 'number'], ['size', 'Typical size, sq ft', 'number']]]]],
  ['Home layouts', [['homes', 'Home presets', 'objects', [['name', 'Name, e.g. 3 BHK'], ['area', 'Typical carpet area, sq ft', 'number'], ['rooms', 'Rooms included', 'roommap']]]]],
  ['Commercial', [['commercial', 'Commercial rates', 'objects', [['name', 'Space type'], ['rate', '₹ per sq ft (essential)', 'number']]]]],
  ['Add-ons', [['addons', 'Add-ons', 'objects', [['name', 'Name'], ['type', 'Priced', 'select', () => ['sqft', 'flat']], ['rate', '₹ rate', 'number']]]]]
];
const PROJECT = [['Project', [['title', 'Project name'], ['category', 'Category (used as filter)', 'select', () => ['Residential', 'Kitchen', 'Bedroom', 'Living', 'Villa', 'Commercial', 'Office']], ['location', 'Location'], ['area', 'Area, sq ft', 'number'], ['year', 'Year'], ['scope', 'Scope, e.g. Turnkey, 3 BHK'], ['budget', 'Budget (optional, shown publicly)'], ['summary', 'Short summary', 'textarea'], ['details', 'More details', 'textarea'],
  ['art', 'Illustration when there are no photos', 'select', () => ART.KINDS], ['palette', 'Illustration colours', 'select', () => ART.PALS], ['order', 'Order (lower shows first)', 'number'], ['featured', 'Featured', 'bool'], ['published', 'Show on website', 'bool']]]];

/* ---------- generic editor ---------- */
function fieldHTML(path, label, type = 'text', opts) {
  const v = getP(draft, path);
  const id = 'f-' + path.replace(/\./g, '-');
  if (type === 'textarea') return `<div class="field"><label for="${id}">${esc(label)}</label><textarea id="${id}" data-path="${path}">${esc(v ?? '')}</textarea></div>`;
  if (type === 'number') return `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" type="number" step="any" inputmode="decimal" data-path="${path}" data-num value="${esc(v ?? '')}"></div>`;
  if (type === 'bool') return `<label class="check" style="margin-bottom:14px"><input type="checkbox" id="${id}" data-path="${path}" data-bool ${v !== false ? 'checked' : ''}><div><b style="font-weight:500">${esc(label)}</b></div></label>`;
  if (type === 'select') { const o = opts(); return `<div class="field"><label for="${id}">${esc(label)}</label><select id="${id}" data-path="${path}">${o.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}${v && !o.includes(v) ? `<option selected>${esc(v)}</option>` : ''}</select></div>`; }
  if (type === 'image') return `<div class="field"><span style="font-size:13px;color:var(--muted)">${esc(label)}</span><div class="thumbs">${v ? `<div class="thumb"><img src="${blob(v)}" alt=""><div class="tb"><button type="button" data-act="clear" data-path="${path}">Remove</button></div></div>` : ''}<label class="mini" style="display:inline-flex;align-items:center">${v ? 'Replace' : 'Upload photo'}<input type="file" accept="image/*" class="sr" data-img="${path}"></label></div></div>`;
  if (type === 'list') { const a = v || []; return `<fieldset><legend>${esc(label)}</legend>${a.map((x, i) => `<div style="display:flex;gap:8px;align-items:end"><div class="field" style="flex:1"><label for="${id}-${i}" class="sr">Item ${i + 1}</label><input id="${id}-${i}" data-path="${path}.${i}" value="${esc(x)}"></div><button type="button" class="mini danger" style="margin-bottom:14px" data-act="del" data-path="${path}" data-i="${i}">Remove</button></div>`).join('')}<button type="button" class="mini" data-act="addstr" data-path="${path}">+ Add</button></fieldset>`; }
  if (type === 'roommap') return `<div class="field"><span style="font-size:13px;color:var(--muted)">${esc(label)}</span><div class="grid2">${S.pricing.rooms.map(r => `<div class="field"><label for="${id}-${r.id}">${esc(r.name)}</label><input id="${id}-${r.id}" type="number" min="0" max="9" inputmode="numeric" data-path="${path}.${r.id}" data-num value="${esc(v?.[r.id] ?? 0)}"></div>`).join('')}</div></div>`;
  if (type === 'objects') { const a = v || []; return `<fieldset><legend>${esc(label)}</legend>${a.map((it, i) => `<div class="item"><div class="tools"><button type="button" class="mini" data-act="up" data-path="${path}" data-i="${i}" aria-label="Move up">↑</button><button type="button" class="mini" data-act="down" data-path="${path}" data-i="${i}" aria-label="Move down">↓</button><button type="button" class="mini danger" data-act="del" data-path="${path}" data-i="${i}">Remove</button></div><div class="grid2">${opts.map(([k, l, t, o]) => fieldHTML(`${path}.${i}.${k}`, l, t, o)).join('')}</div></div>`).join('')}<button type="button" class="mini" data-act="addobj" data-path="${path}">+ Add</button></fieldset>`; }
  return `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" data-path="${path}" value="${esc(v ?? '')}"></div>`;
}
const editorHTML = schema => `<div class="ed">${schema.map(([title, fields]) => `<div class="panel"><h3>${esc(title)}</h3><div class="grid2">${fields.map(([k, l, t, o]) => { const h = fieldHTML(k, l, t, o); return ['objects', 'list', 'textarea', 'image', 'roommap'].includes(t) ? `<div style="grid-column:1/-1">${h}</div>` : h; }).join('')}</div></div>`).join('')}</div>`;

root.addEventListener('input', e => {
  const t = e.target, p = t.dataset.path;
  if (!p || !draft) return;
  setP(draft, p, t.dataset.bool !== undefined ? t.checked : t.dataset.num !== undefined ? (t.value === '' ? '' : Number(t.value)) : t.value);
  dirty = true; markDirty();
});
root.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.img && t.files[0]) {
    toast('Uploading photo…');
    try { setP(draft, t.dataset.img, await V.upload(t.files[0])); dirty = true; render(); toast('Photo added. Save to publish it.'); }
    catch (err) { toast(err.message || 'Upload failed'); }
  }
  if (t.dataset.pimg && t.files.length) {
    toast('Uploading ' + t.files.length + ' photo' + (t.files.length > 1 ? 's' : '') + '…');
    try { for (const f of t.files) { const id = await V.upload(f); draft.images = [...(draft.images || []), id]; if (!draft.cover) draft.cover = id; } dirty = true; render(); toast('Photos added. Save the project to publish them.'); }
    catch (err) { toast(err.message || 'Upload failed'); }
  }
});
function structural(act, path, i) {
  const a = getP(draft, path) || [];
  const n = [...a];
  if (act === 'del') n.splice(i, 1);
  if (act === 'up' && i > 0) [n[i - 1], n[i]] = [n[i], n[i - 1]];
  if (act === 'down' && i < n.length - 1) [n[i + 1], n[i]] = [n[i], n[i + 1]];
  if (act === 'addstr') n.push('');
  if (act === 'addobj') n.push({id: newId('x')});
  if (act === 'clear') { setP(draft, path, ''); dirty = true; render(); return; }
  setP(draft, path, n); dirty = true; render();
}
function markDirty() { const b = $('saveBtn'); if (b) { b.disabled = !dirty; $('saveNote').textContent = dirty ? 'Unsaved changes' : 'All changes saved'; } }

/* ---------- leads helpers ---------- */
const status = l => S.meta[l.id]?.status || 'new';
const pill = s => `<span class="pill st-${s}">${esc((STATUSES.find(x => x[0] === s) || ['', s])[1])}</span>`;
const leadAmt = l => l.quote?.total ? lakh(l.quote.low) + ' – ' + lakh(l.quote.high) : '';
const waTo = (phone, text = '') => { let n = digits(phone); if (n.length === 10) n = '91' + n; return n ? 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '') : ''; };
function contactsAll() {
  const map = new Map();
  for (const l of [...S.leads].reverse()) {
    const k = digits(l.phone).slice(-10) || l.email || l.id;
    const prev = map.get(k);
    map.set(k, {key: k, name: l.name, phone: l.phone, email: l.email || prev?.email, city: l.city || prev?.city, tag: 'Lead', last: l.createdAt, count: (prev?.count || 0) + 1, derived: true});
  }
  for (const c of S.contacts) {
    const k = digits(c.phone).slice(-10) || c.email || c.id;
    const prev = map.get(k);
    map.set(k, {...c, key: k, last: prev?.last || c.createdAt, count: prev?.count || 0, derived: false});
  }
  return [...map.values()].sort((a, b) => (b.last || 0) - (a.last || 0));
}

/* ---------- views ---------- */
function shell(body) {
  const nNew = S.leads.filter(l => status(l) === 'new').length;
  const T = [['overview', 'Overview'], ['leads', 'Enquiries & quotes', nNew], ['contacts', 'Contacts'], ['projects', 'Projects'], ['content', 'Website content'], ['pricing', 'Quote pricing']];
  root.innerHTML = `<div class="admin"><aside><a class="logo" href="#top">${esc(S.content.brand || 'VAALI')}<small>ADMIN</small></a>
    ${T.map(([k, l, c]) => `<button data-tab="${k}" aria-current="${tab === k}">${l}${c ? `<span class="cnt">${c}</span>` : ''}</button>`).join('')}
    <div class="foot"><a href="#top" style="color:#C9BCAD">← Back to website</a>${S.web ? '<br><button id="logoutBtn" style="padding:8px 0;min-height:0;color:#8E8275">Sign out</button>' : ''}</div></aside><main id="amain">${body}</main></div>`;
}
const top = (title, actions = '') => `<div class="atop"><h2>${title}</h2><div style="display:flex;gap:10px;flex-wrap:wrap">${actions}</div></div>`;

function vOverview() {
  const open = S.leads.filter(l => !['won', 'lost'].includes(status(l)));
  const pipe = open.reduce((s, l) => s + (l.quote?.total || 0), 0);
  const won = S.leads.filter(l => status(l) === 'won').reduce((s, l) => s + (l.quote?.total || 0), 0);
  return top('Good to see you', `<a class="btn sm ghost" href="#top">View website</a><button class="btn sm" data-go="projects" data-new>Add project</button>`) + `
  <div class="kpis">
    <div class="kpi"><b>${S.leads.filter(l => status(l) === 'new').length}</b><span>New enquiries</span></div>
    <div class="kpi"><b>${open.length}</b><span>Open enquiries</span></div>
    <div class="kpi"><b>${pipe ? lakh(pipe) : '₹0'}</b><span>Estimated value of open quotes</span></div>
    <div class="kpi"><b>${won ? lakh(won) : '₹0'}</b><span>Won quote value</span></div>
    <div class="kpi"><b>${S.projects.filter(p => p.published !== false).length}</b><span>Projects on the site</span></div>
  </div>
  <div class="panel"><h3>Latest enquiries</h3>${S.leads.length ? `<div class="list">${S.leads.slice(0, 5).map(leadRow).join('')}</div>` : '<p class="muted">No enquiries yet. Quotes and enquiries saved from the website appear here.</p>'}</div>
  ${S.web && S.me ? `<div class="panel"><h3>Setup</h3><dl class="kv"><dt>Storage for enquiries and content</dt><dd>${S.me.storage ? 'Connected' : 'Not connected: add Upstash Redis in Vercel, Storage tab'}</dd><dt>Photo uploads</dt><dd>${S.me.uploads ? 'Connected' : 'Not connected: add a public Blob store in Vercel, Storage tab'}</dd></dl></div>` : ''}
  <div class="panel"><h3>How visitors reach you</h3><p class="muted" style="margin:0">Quotes and enquiries saved on the website land here. ${S.web ? 'If saving ever fails, visitors are offered a WhatsApp message instead' : "Visitors whose browser can't save to your list are offered a WhatsApp message"} to the number in Website content, so keep that number current. You can also add enquiries that come by phone or walk-in.</p></div>`;
}
const leadRow = l => `<button class="row" data-lead="${esc(l.id)}"><div><b>${esc(l.name || 'No name')}</b><small>${esc(l.phone || '')}${l.city ? ' · ' + esc(l.city) : ''}</small></div><div class="mid"><small>${l.kind === 'quote' ? 'Quote ' + esc(leadAmt(l)) : esc(l.type || 'Enquiry')}</small><small>${esc(fmtDate(l.createdAt))}</small></div>${pill(status(l))}</button>`;

let lf = {q: '', st: 'all', kind: 'all'};
function vLeads() {
  if (sub === 'new') return vNewLead();
  if (sub) return vLead(sub);
  const q = lf.q.toLowerCase();
  const list = S.leads.filter(l => (lf.st === 'all' || status(l) === lf.st) && (lf.kind === 'all' || l.kind === lf.kind) && (!q || [l.name, l.phone, l.email, l.city, l.id, l.message].join(' ').toLowerCase().includes(q)));
  return top('Enquiries & quotes', `<button class="btn sm" data-sub="new">Add enquiry</button>`) + `
  <div class="toolbar"><input id="lq" type="search" placeholder="Search name, phone, quote ID" value="${esc(lf.q)}" aria-label="Search enquiries">
  <select id="lst" aria-label="Status"><option value="all">All statuses</option>${STATUSES.map(([k, l]) => `<option value="${k}" ${lf.st === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
  <select id="lkind" aria-label="Type"><option value="all">Quotes and enquiries</option><option value="quote" ${lf.kind === 'quote' ? 'selected' : ''}>Quotes</option><option value="enquiry" ${lf.kind === 'enquiry' ? 'selected' : ''}>Enquiries</option></select></div>
  <div class="list" id="llist">${list.length ? list.map(leadRow).join('') : '<div class="empty">Nothing matches yet.</div>'}</div>`;
}
function vLead(id) {
  const l = S.leads.find(x => x.id === id);
  if (!l) return top('Enquiry') + '<div class="empty">This enquiry was removed. <button class="mini" data-sub="">Back to list</button></div>';
  const m = S.meta[id] || {};
  const wa = waTo(l.phone, `Hi ${l.name}, this is ${S.content.brand ? S.content.brand.charAt(0) + S.content.brand.slice(1).toLowerCase() : 'Vaali'} Interiors about your ${l.kind === 'quote' ? 'quote ' + l.id : 'enquiry'}.`);
  const qd = l.quote;
  return top(esc(l.name || 'Enquiry'), `<button class="mini" data-sub="">← All enquiries</button>`) + `
  <div class="detail"><div>
    <div class="panel"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px"><span class="muted">${esc(l.id)} · ${esc(fmtDate(l.createdAt))} · ${esc(l.source || 'website')}</span>${pill(status(l))}</div>
    <dl class="kv"><dt>Phone</dt><dd>${esc(l.phone)}</dd>${l.email ? `<dt>Email</dt><dd>${esc(l.email)}</dd>` : ''}${l.city ? `<dt>City</dt><dd>${esc(l.city)}</dd>` : ''}${l.type ? `<dt>Project</dt><dd>${esc(l.type)}</dd>` : ''}${l.budget ? `<dt>Budget</dt><dd>${esc(l.budget)}</dd>` : ''}${l.message ? `<dt>Message</dt><dd>${esc(l.message)}</dd>` : ''}</dl>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:18px">${digits(l.phone) ? `<a class="btn sm" href="tel:${esc(l.phone)}">Call</a>` : ''}${wa ? `<a class="btn sm ghost" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${l.email ? `<a class="btn sm ghost" href="mailto:${esc(l.email)}">Email</a>` : ''}<button class="btn sm ghost" data-savecontact="${esc(l.id)}">Save as contact</button></div></div>
    ${qd ? `<div class="panel"><h3>Quote ${esc(lakh(qd.low))} – ${esc(lakh(qd.high))}</h3><p class="muted">${esc(qd.scope)}${qd.scope?.includes('Design only') ? '' : ', ' + esc(qd.finish)} · ${esc(String(qd.area))} sq ft · about ${esc(String(qd.weeks))} weeks · midpoint ${esc(inr(qd.total))}</p>
      <dl class="kv">${(qd.lines || []).map(x => `<dt>${esc(x.name)}</dt><dd>${esc(inr(x.amt))}</dd>`).join('')}</dl></div>` : ''}
  </div><div>
    <div class="panel"><h3>Follow-up</h3>
      <div class="field"><label for="lstatus">Status</label><select id="lstatus">${STATUSES.map(([k, n]) => `<option value="${k}" ${status(l) === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="field"><label for="lnotes">Notes (only you see these)</label><textarea id="lnotes">${esc(m.notes || '')}</textarea></div>
      <button class="btn sm" data-savemeta="${esc(id)}">Save follow-up</button>
      ${m.updatedAt ? `<p class="fine">Last updated ${esc(fmtDate(m.updatedAt))}</p>` : ''}</div>
    <div class="panel"><h3>Remove</h3><p class="muted" style="font-size:14px">Deletes this enquiry for good.</p><button class="mini danger" data-dellead="${esc(id)}">Delete enquiry</button></div>
  </div></div>`;
}
function vNewLead() {
  return top('Add an enquiry', `<button class="mini" data-sub="">← All enquiries</button>`) + `<form class="panel" id="nlform" style="max-width:720px">
    <div class="two"><div class="field"><label for="nlName">Name</label><input id="nlName" required></div><div class="field"><label for="nlPhone">Phone</label><input id="nlPhone" type="tel" required></div></div>
    <div class="two"><div class="field"><label for="nlEmail">Email</label><input id="nlEmail" type="email"></div><div class="field"><label for="nlCity">City / area</label><input id="nlCity"></div></div>
    <div class="two"><div class="field"><label for="nlType">Project</label><input id="nlType" placeholder="e.g. 3 BHK full home"></div><div class="field"><label for="nlSrc">Came from</label><select id="nlSrc"><option>Phone call</option><option>Walk-in</option><option>WhatsApp</option><option>Instagram</option><option>Referral</option><option>Other</option></select></div></div>
    <div class="field"><label for="nlMsg">Notes from the conversation</label><textarea id="nlMsg"></textarea></div>
    <button class="btn" type="submit">Save enquiry</button></form>`;
}

let cf = {q: '', tag: 'all'};
function vContacts() {
  if (sub) return vContact(sub);
  const q = cf.q.toLowerCase();
  const all = contactsAll();
  const list = all.filter(c => (cf.tag === 'all' || c.tag === cf.tag) && (!q || [c.name, c.phone, c.email, c.city, c.notes].join(' ').toLowerCase().includes(q)));
  return top('Contacts', `<button class="btn sm ghost" id="csvBtn">Copy as CSV</button><button class="btn sm" data-sub="new">Add contact</button>`) + `
  <div class="toolbar"><input id="cq" type="search" placeholder="Search contacts" value="${esc(cf.q)}" aria-label="Search contacts"><select id="ctag" aria-label="Tag"><option value="all">All tags</option>${TAGS.map(t => `<option ${cf.tag === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  <div class="list">${list.length ? list.map(c => `<button class="row" data-contact="${esc(c.derived ? 'k:' + c.key : c.id)}"><div><b>${esc(c.name || 'No name')}</b><small>${esc(c.phone || '')}${c.email ? ' · ' + esc(c.email) : ''}</small></div><div class="mid"><small>${esc(c.city || '')}</small><small>${c.count ? c.count + ' enquir' + (c.count > 1 ? 'ies' : 'y') : ''}</small></div><span class="pill" style="color:var(--muted)">${esc(c.tag || 'Lead')}</span></button>`).join('') : '<div class="empty">No contacts yet. People who send enquiries appear here automatically.</div>'}</div>
  <p class="fine">${all.length} contacts. People from enquiries are listed automatically; open one and save it to add tags and notes.</p>`;
}
function vContact(key) {
  let c;
  if (key === 'new') c = {id: newId('c'), name: '', phone: '', email: '', city: '', tag: 'Client', notes: ''};
  else if (key.startsWith('k:')) { const d = contactsAll().find(x => x.key === key.slice(2)); c = d && {id: newId('c'), name: d.name, phone: d.phone, email: d.email || '', city: d.city || '', tag: 'Lead', notes: ''}; }
  else c = S.contacts.find(x => x.id === key);
  if (!c) return top('Contact') + '<div class="empty">Not found. <button class="mini" data-sub="">Back</button></div>';
  if (draftKind !== 'contact:' + key) { draft = structuredClone(c); draftKind = 'contact:' + key; dirty = false; }
  const leads = S.leads.filter(l => digits(l.phone).slice(-10) && digits(l.phone).slice(-10) === digits(draft.phone).slice(-10));
  const wa = waTo(draft.phone);
  return top(esc(draft.name || 'New contact'), `<button class="mini" data-sub="">← All contacts</button>`) + `<div class="detail"><div class="panel ed">
    <div class="two">${fieldHTML('name', 'Name')}${fieldHTML('phone', 'Phone')}</div><div class="two">${fieldHTML('email', 'Email')}${fieldHTML('city', 'City / area')}</div>
    ${fieldHTML('tag', 'Tag', 'select', () => TAGS)}${fieldHTML('notes', 'Notes', 'textarea')}
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-savecontactdraft>Save contact</button>${S.contacts.some(x => x.id === draft.id) ? `<button class="mini danger" data-delcontact="${esc(draft.id)}">Delete</button>` : ''}</div></div>
    <div class="panel"><h3>Reach out</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${digits(draft.phone) ? `<a class="btn sm" href="tel:${esc(draft.phone)}">Call</a>` : ''}${wa ? `<a class="btn sm ghost" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${draft.email ? `<a class="btn sm ghost" href="mailto:${esc(draft.email)}">Email</a>` : ''}</div>
    <h3 style="margin-top:22px">Enquiries</h3>${leads.length ? `<div class="list">${leads.map(leadRow).join('')}</div>` : '<p class="muted">None yet.</p>'}</div></div>`;
}

function vProjects() {
  if (sub) return vProject(sub);
  return top('Projects', `<button class="btn sm" data-sub="new">Add project</button>`) + `<div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:16px">${S.projects.length ? S.projects.map(p => `<button class="pcard" data-sub="${esc(p.id)}" style="border:1px solid var(--line);border-radius:18px;overflow:hidden;background:var(--card)"><div class="ph" style="border-radius:0;aspect-ratio:4/3">${(p.images || []).length ? `<img src="${blob(p.cover || p.images[0])}" alt="">` : ART.scene(p.art || 'living', p.palette || 'warm')}</div><div style="padding:14px 16px"><b>${esc(p.title || 'Untitled')}</b><small style="display:block;color:var(--muted)">${esc(p.category || '')} · ${p.published === false ? 'Hidden' : 'On the site'}${(p.images || []).length ? ' · ' + p.images.length + ' photos' : ' · no photos yet'}</small></div></button>`).join('') : '<div class="empty">No projects yet. Add your first one.</div>'}</div>`;
}
function vProject(id) {
  if (draftKind !== 'project:' + id) {
    const p = id === 'new' ? {id: newId('p'), title: '', category: 'Residential', published: true, featured: false, order: S.projects.length + 1, images: [], art: 'living', palette: 'warm'} : S.projects.find(x => x.id === id);
    if (!p) return top('Project') + '<div class="empty">Not found. <button class="mini" data-sub="">Back</button></div>';
    draft = structuredClone(p); draftKind = 'project:' + id; dirty = false;
  }
  const imgs = draft.images || [];
  return top(esc(draft.title || 'New project'), `<button class="mini" data-sub="">← All projects</button>`) + `
  <div class="panel"><h3>Photos</h3><p class="muted" style="font-size:14px">Upload real project photos. The gold-bordered one is the cover. Photos are resized before upload.</p>
  <div class="thumbs">${imgs.map((im, i) => `<div class="thumb ${im === draft.cover ? 'cover' : ''}"><img src="${blob(im)}" alt=""><div class="tb"><button type="button" data-cover="${i}">Cover</button><button type="button" data-pmove="${i}" data-d="-1" aria-label="Move left">←</button><button type="button" data-pdel="${i}">✕</button></div></div>`).join('')}
  <label class="thumb" style="display:grid;place-items:center;cursor:pointer;border:2px dashed var(--line)"><span style="font-size:14px;text-align:center">+ Add<br>photos</span><input type="file" accept="image/*" multiple class="sr" data-pimg="1"></label></div>
  ${S.web ? (S.me?.uploads ? '' : '<p class="fine">Photo uploads need a Vercel Blob store. You can also paste a photo link below.</p>') : S.assets ? '' : '<p class="fine">Photo uploads need editor access on this page.</p>'}
  ${S.web ? '<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="purl" type="url" placeholder="https://… photo link" style="flex:1;min-width:200px;border:1px solid var(--line);border-radius:999px;padding:10px 16px;background:var(--bg);font-size:16px" aria-label="Photo link"><button class="mini" data-addurl>Add link</button></div>' : ''}</div>
  ${editorHTML(PROJECT)}
  <div class="savebar"><span class="muted" id="saveNote">${dirty ? 'Unsaved changes' : ''}</span>${S.projects.some(p => p.id === draft.id) ? `<button class="mini danger" data-delproject="${esc(draft.id)}">Delete project</button>` : ''}<button class="btn" id="saveBtn" data-saveproject>Save project</button></div>`;
}

function vDoc(kind) {
  const src = kind === 'content' ? S.content : S.pricing;
  if (draftKind !== kind) { draft = structuredClone(src); draftKind = kind; dirty = false; }
  const ready = canSave();
  return top(kind === 'content' ? 'Website content' : 'Quote pricing', `<a class="btn sm ghost" href="#${kind === 'content' ? 'top' : 'quote'}">View on site</a>`) +
    (kind === 'pricing' ? `<div class="panel"><p class="muted" style="margin:0">The calculator adds each chosen room's base price, multiplies by the finish level and scope, then adds add-ons (per sq ft of carpet area or a flat amount). The visitor sees the total ± the range % and a timeline. Prices are placeholders until you set your own.</p></div>` : '') +
    editorHTML(kind === 'content' ? CONTENT : PRICING) +
    `<div class="savebar"><span class="muted" id="saveNote">${dirty ? 'Unsaved changes' : ''}</span><button class="mini" data-resetdoc>Undo changes</button><button class="btn" id="saveBtn" data-savedoc="${kind}" ${ready && dirty ? '' : 'disabled'}>Save &amp; publish</button></div>`;
}

/* ---------- render ---------- */
function render() {
  if (location.hash !== '#admin') return;
  if (!S.ready) { root.innerHTML = '<div class="gate"><div><h2>Opening admin…</h2></div></div>'; return; }
  if (!S.admin && S.web) {
    const m = S.me || {};
    root.innerHTML = `<div class="gate"><form id="loginForm" style="width:min(380px,100%)"><div class="label" style="justify-content:center">Admin</div><h2 style="margin-bottom:22px">Studio sign in</h2>
      ${m.passwordSet === false ? '<p>Add an ADMIN_PASSWORD environment variable in Vercel, then redeploy, to turn on the admin.</p>' : `<div class="field" style="text-align:left"><label for="pw">Admin password</label><input id="pw" type="password" autocomplete="current-password" required></div><button class="btn" style="width:100%" type="submit">Sign in</button>`}
      <p class="formnote" id="loginNote" role="status"></p><a class="textlink" href="#top">Back to the website</a></form></div>`;
    return;
  }
  if (!S.admin) { root.innerHTML = `<div class="gate"><div><div class="label" style="justify-content:center">Admin</div><h2>This area is for the studio team</h2><p>Only people with edit access to this site can manage projects, content and enquiries.</p><a class="btn" href="#top">Back to the website</a></div></div>`; return; }
  const y = scrollY;
  const views = {overview: vOverview, leads: vLeads, contacts: vContacts, projects: vProjects, content: () => vDoc('content'), pricing: () => vDoc('pricing')};
  shell(views[tab]());
  scrollTo(0, y);
}
window.renderAdmin = render;
const live = () => { if (location.hash === '#admin' && !(dirty && draftKind)) { const a = document.activeElement; if (a && root.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return; render(); } };
['leads', 'contacts', 'projects', 'auth'].forEach(e => on(e, live));
on('ready', live);
on('content', () => { if (draftKind !== 'content') live(); });
on('pricing', () => { if (draftKind !== 'pricing') live(); });

function go(t, s = null) {
  if (dirty && draftKind && !confirmLeave()) return;
  tab = t; sub = s; draftKind = null; draft = null; dirty = false; render(); scrollTo(0, 0);
}
let leaveArmed = 0;
function confirmLeave() { if (Date.now() - leaveArmed < 4000) return true; leaveArmed = Date.now(); toast('You have unsaved changes. Tap again to leave without saving.'); return false; }

/* ---------- actions ---------- */
let delArm = '';
const arm = (k, msg) => { if (delArm === k) { delArm = ''; return true; } delArm = k; toast(msg); setTimeout(() => { if (delArm === k) delArm = ''; }, 4000); return false; };
root.addEventListener('click', async e => {
  const b = e.target.closest('button,[data-tab]'); if (!b) return;
  const d = b.dataset;
  if (d.tab) return go(d.tab);
  if (d.go) { go(d.go, d.new !== undefined ? 'new' : null); return; }
  if (d.sub !== undefined) return go(tab, d.sub || null);
  if (d.lead) return go('leads', d.lead);
  if (d.contact) return go('contacts', d.contact);
  if (d.act) return structural(d.act, d.path, Number(d.i));
  if (b.id === 'logoutBtn') return V.logout();
  if (b.id !== 'csvBtn' && !canSave()) return toast(S.web ? 'Connect storage in Vercel first (see Overview).' : 'Saving is not available in this view.');
  try {
    if (d.savedoc) {
      b.disabled = true;
      const clean = d.savedoc === 'content' ? merge(DEF_C(), draft) : merge(DEF_PRICING, draft);
      await act('saveDoc', {kind: d.savedoc, data: clean});
      dirty = false; draftKind = null; toast('Saved. The website is updated.'); render();
    } else if (d.resetdoc !== undefined) { draftKind = null; dirty = false; render(); }
    else if (d.saveproject !== undefined) {
      if (!draft.title?.trim()) return toast('Give the project a name first.');
      const {id, sample, ...data} = draft; data.updatedAt = Date.now();
      b.disabled = true;
      await act('saveProject', {id, data});
      dirty = false; draftKind = null; toast('Project saved.'); go('projects');
    } else if (d.delproject) {
      if (!arm('p' + d.delproject, 'Tap Delete again to remove this project for good.')) return;
      await act('deleteProject', {id: d.delproject}); dirty = false; draftKind = null; toast('Project deleted.'); go('projects');
    } else if (d.addurl !== undefined) { const u = $('purl').value.trim(); if (!/^https:\/\//.test(u)) return toast('Paste a link that starts with https://'); draft.images = [...(draft.images || []), u]; if (!draft.cover) draft.cover = u; dirty = true; render(); }
    else if (d.cover) { draft.cover = draft.images[Number(d.cover)]; dirty = true; render(); }
    else if (d.pmove) { const i = Number(d.pmove); if (i > 0) { const a = draft.images; [a[i - 1], a[i]] = [a[i], a[i - 1]]; dirty = true; render(); } }
    else if (d.pdel) { const im = draft.images[Number(d.pdel)]; draft.images = draft.images.filter((_, i) => i !== Number(d.pdel)); if (draft.cover === im) draft.cover = draft.images[0] || ''; dirty = true; render(); }
    else if (d.savemeta) {
      await act('saveMeta', {id: d.savemeta, data: {status: $('lstatus').value, notes: $('lnotes').value, updatedAt: Date.now()}});
      toast('Follow-up saved.'); render();
    } else if (d.dellead) {
      if (!arm('l' + d.dellead, 'Tap Delete again to remove this enquiry for good.')) return;
      await act('deleteLead', {id: d.dellead});
      toast('Enquiry deleted.'); go('leads');
    } else if (d.savecontact) {
      const l = S.leads.find(x => x.id === d.savecontact);
      const ex = S.contacts.find(c => digits(c.phone).slice(-10) === digits(l.phone).slice(-10));
      if (ex) { toast('Already in contacts.'); return go('contacts', ex.id); }
      const c = {name: l.name, phone: l.phone, email: l.email || '', city: l.city || '', tag: 'Lead', notes: '', createdAt: Date.now()};
      const id = newId('c'); await act('saveContact', {id, data: c}); toast('Saved to contacts.'); go('contacts', id);
    } else if (d.savecontactdraft !== undefined) {
      if (!draft.name?.trim()) return toast('Add a name first.');
      const {id, key, derived, last, count, ...c} = draft; c.updatedAt = Date.now(); c.createdAt ||= Date.now();
      await act('saveContact', {id, data: c}); dirty = false; toast('Contact saved.'); draftKind = null; go('contacts', id);
    } else if (d.delcontact) {
      if (!arm('c' + d.delcontact, 'Tap Delete again to remove this contact.')) return;
      await act('deleteContact', {id: d.delcontact}); dirty = false; draftKind = null; toast('Contact deleted.'); go('contacts');
    } else if (b.id === 'csvBtn') {
      const rows = [['Name', 'Phone', 'Email', 'City', 'Tag', 'Enquiries', 'Notes'], ...contactsAll().map(c => [c.name, c.phone, c.email, c.city, c.tag, c.count, c.notes])];
      const csv = rows.map(r => r.map(x => '"' + String(x ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
      navigator.clipboard.writeText(csv).then(() => toast('Contacts copied. Paste them into a spreadsheet.'), () => toast('Copy was blocked in this browser.'));
    }
  } catch (err) {
    console.error(err); b.disabled = false;
    toast(err?.code === 'quota_exceeded' ? 'Storage is full. Delete old photos or enquiries first.' : err?.status === 401 ? 'Please sign in again.' : (S.web && err?.message) || 'Could not save. Check your connection and try again.');
  }
});
root.addEventListener('submit', async e => {
  if (e.target.id === 'loginForm') {
    e.preventDefault();
    const n = $('loginNote'); n.className = 'formnote'; n.textContent = 'Signing in…';
    try { await V.login($('pw').value); } catch (err) { n.className = 'formnote err'; n.textContent = err.message || 'Could not sign in'; }
    return;
  }
  if (e.target.id !== 'nlform') return;
  e.preventDefault();
  const v = id => $(id).value.trim();
  if (!v('nlName') || digits(v('nlPhone')).length < 8) return toast('Add a name and phone number.');
  if (!canSave() || (!S.web && !S.uid)) return toast('Saving is not available in this view.');
  const item = {id: newId('VE'), kind: 'enquiry', name: v('nlName'), phone: v('nlPhone'), email: v('nlEmail'), city: v('nlCity'), type: v('nlType'), message: v('nlMsg'), source: v('nlSrc'), createdAt: Date.now()};
  try { await act('addLead', {item}); toast('Enquiry added.'); go('leads', item.id); } catch { toast('Could not save. Try again.'); }
});
root.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'lq') { lf.q = t.value; refreshList(); }
  if (t.id === 'cq') { cf.q = t.value; refreshList(); }
});
root.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'lst') { lf.st = t.value; render(); }
  if (t.id === 'lkind') { lf.kind = t.value; render(); }
  if (t.id === 'ctag') { cf.tag = t.value; render(); }
});
function refreshList() {
  const a = document.activeElement, id = a?.id, pos = a?.selectionStart;
  render();
  const n = id && $(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch {} }
}
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
}
