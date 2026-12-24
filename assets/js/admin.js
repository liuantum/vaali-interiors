/* Vaali Design and Build — admin panel */
{
const {DEF_CONTENT, DEF_PRICING, SAMPLE_PROJECTS, SAMPLE_GALLERY, api, esc, safeUrl, inr, lakh, digits, mergeDeep, mergeContent, fmtDate, newId, $, toast, slug, byOrder, CUT} = V;
const A = {me: null, d: null, tab: 'overview', sub: 'home', edit: null, q: null, qDirty: false, opened: new Set(), leadF: 'all', leadQ: '', open: {}, busy: false};
let C, PR, G, GDel = new Set(), dirty = {content: false, pricing: false, gallery: false, catalogue: false};
const clone = x => structuredClone(x);
const get = (o, p) => p.reduce((a, k) => a?.[k], o);
const set = (o, p, v) => { const last = p[p.length - 1]; const t = p.slice(0, -1).reduce((a, k) => a[k] ??= (typeof k === 'number' ? [] : {}), o); t[last] = v; };
const STATUS = [['new', 'New'], ['contacted', 'Contacted'], ['visit', 'Site visit'], ['quoted', 'Quoted'], ['won', 'Won'], ['lost', 'Lost']];
const ICON = p => `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const NAV = [
  ['Work', [
    ['overview', 'Overview', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'],
    ['leads', 'Enquiries', '<path d="M4 5h16v11H9l-5 4z"/>'],
    ['quotes', 'Quotations', '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3"/>'],
    ['contacts', 'Contacts', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.6c1.900 .9 3 2.800 3 5.400"/>']]],
  ['Quotation setup', [
    ['items', 'Categories & items', '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>'],
    ['pricing', 'Rates', '<path d="M7 5h11M7 9h11M15 5c0 5-3 7-8 7l7 8"/>'],
    ['qsetup', 'Wording & rules', '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>']]],
  ['Website', [
    ['projects', 'Projects', '<rect x="4" y="4" width="7" height="9" rx="1.5"/><rect x="14" y="4" width="6" height="5" rx="1.5"/><rect x="14" y="12" width="6" height="8" rx="1.5"/><rect x="4" y="16" width="7" height="4" rx="1.5"/>'],
    ['gallery', 'Gallery', '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M4 16l4.500-4.500 4 4 3-3L20 17"/><circle cx="15.500" cy="9" r="1.300"/>'],
    ['pages', 'Page content', '<path d="M5 5h14M5 10h14M5 15h9M5 19h6"/>'],
    ['site', 'Site settings', '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>']]],
  ['Account', [
    ['account', 'Login & security', '<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2"/>']]]
];

/* ---------- schemas ---------- */
const T = (key, label, o = {}) => ({key, label, type: 'text', ...o});
const TA = (key, label, o = {}) => ({key, label, type: 'textarea', ...o});
const IM = (key, label, o = {}) => ({key, label, type: 'image', ...o});
const NUM = (key, label, o = {}) => ({key, label, type: 'number', ...o});
const ARR = (key, label, fields, o = {}) => ({key, label, type: 'array', fields, ...o});
const LINES = (key, label, o = {}) => ({key, label, type: 'lines', ...o});
const SEL = (key, label, options, o = {}) => ({key, label, type: 'select', options, ...o});
const head = (k) => [T('title1', 'Title (first line)', {half: 1}), T('title2', 'Title (gold italic)', {half: 1}), TA('intro', 'Intro text')];
const PAGE_SCHEMA = {
  home: {label: 'Home', url: '/', groups: [
    ['Hero', [T('heroLabel', 'Small label'), T('heroTitle1', 'Headline', {half: 1}), T('heroTitle2', 'Headline (gold italic)', {half: 1}), TA('heroText', 'Intro text'), IM('heroCutout', 'Main picture (PNG or WebP with transparent background)', {cutouts: 1}), LINES('heroChips', 'Chips under the buttons (one per line)'), T('cardValue', 'Floating card value', {half: 1}), T('cardLabel', 'Floating card text', {half: 1})]],
    ['Studio intro', [T('introTitle1', 'Title', {half: 1}), T('introTitle2', 'Title (gold italic)', {half: 1}), TA('introText', 'Text'), IM('introImage1', 'Large arch photo'), IM('introImage2', 'Small photo 1', {half: 1}), IM('introImage3', 'Small photo 2', {half: 1}), IM('introCutout', 'Cutout in front', {cutouts: 1})]],
    ['Construction', [T('buildTitle1', 'Title', {half: 1}), T('buildTitle2', 'Title (gold italic)', {half: 1}), TA('buildText', 'Text'), IM('buildImage', 'Picture', {cutouts: 1})]],
    ['Section titles', [T('servicesTitle1', 'Services title', {half: 1}), T('servicesTitle2', 'Services title (gold)', {half: 1}), T('projectsTitle1', 'Projects title', {half: 1}), T('projectsTitle2', 'Projects title (gold)', {half: 1}), T('galleryTitle1', 'Gallery title', {half: 1}), T('galleryTitle2', 'Gallery title (gold)', {half: 1})]],
    ['Quote banner', [T('ctaTitle1', 'Title', {half: 1}), T('ctaTitle2', 'Title (gold italic)', {half: 1}), TA('ctaText', 'Text')]]]},
  about: {label: 'Studio', url: '/about', groups: [
    ['Page header', [...head(), IM('image', 'Wide banner photo')]],
    ['Story', [T('storyTitle1', 'Title', {half: 1}), T('storyTitle2', 'Title (gold italic)', {half: 1}), TA('story', 'Story, first paragraph'), TA('story2', 'Story, second paragraph'), IM('image2', 'Arch photo'), IM('image3', 'Small photo 1', {half: 1}), IM('image4', 'Small photo 2', {half: 1})]],
    ['How interiors are made', [T('makingTitle1', 'Title', {half: 1}), T('makingTitle2', 'Title (gold italic)', {half: 1}), ARR('making', 'Steps', [T('name', 'Step'), TA('text', 'Description')], {item: 'step'})]],
    ['Quality promises', [T('promisesTitle1', 'Title', {half: 1}), T('promisesTitle2', 'Title (gold italic)', {half: 1}), LINES('promises', 'Promises (one per line)', {str: 1})]],
    ['Values', [ARR('values', 'Values', [T('name', 'Value'), TA('text', 'Description')], {item: 'value'})]],
    ['Team', [ARR('team', 'Team members', [T('name', 'Name', {half: 1}), T('role', 'Role', {half: 1}), IM('photo', 'Photo')], {item: 'person', hint: 'Leave empty to hide the team section.'})]]]},
  services: {label: 'Services', url: '/services', groups: [
    ['Page header', head()],
    ['Services', [ARR('items', 'Services', [T('name', 'Service name', {half: 1}), SEL('quote', 'Opens the quote as', () => [['', 'No estimate, book a site visit'], ['home', 'Full home'], ...PR.rooms.map(r => [r.id, r.name]), ['commercial', 'Commercial'], ['design', 'Design only']], {half: 1}), TA('text', 'Short description'), TA('details', 'More detail (services page and its own page)'), LINES('includes', 'What’s included (one per line)', {str: 1}), IM('image', 'Photo'), IM('cutout', 'Small cutout over the photo (optional)', {cutouts: 1}), T('link', 'Page to open for more, e.g. /construction (optional)')], {item: 'service'})]]]},
  construction: {label: 'Construction', url: '/construction', groups: [
    ['Page header', head()],
    ['New homes', [T('startTitle1', 'Title', {half: 1}), T('startTitle2', 'Title (gold italic)', {half: 1}), TA('startText', 'Text'), IM('startImage', 'Picture', {cutouts: 1}), ARR('stages', 'What is included', [T('name', 'Name'), TA('text', 'Description')], {item: 'stage'})]],
    ['How we build', [T('processTitle1', 'Title', {half: 1}), T('processTitle2', 'Title (gold italic)', {half: 1}), ARR('process', 'Steps', [T('name', 'Name'), TA('text', 'Description')], {item: 'step'})]],
    ['Quality', [T('promisesTitle1', 'Title', {half: 1}), T('promisesTitle2', 'Title (gold italic)', {half: 1}), LINES('promises', 'Promises (one per line)', {str: 1})]],
    ['Renovation (also on the home page)', [T('renoTitle1', 'Title', {half: 1}), T('renoTitle2', 'Title (gold italic)', {half: 1}), TA('renoText', 'Text'), LINES('renoList', 'Points (one per line)', {str: 1}), IM('renoBefore', 'Before', {half: 1, cutouts: 1}), IM('renoAfter', 'After (same size and angle)', {half: 1, cutouts: 1})]],
    ['Turnkey', [T('turnTitle1', 'Title', {half: 1}), T('turnTitle2', 'Title (gold italic)', {half: 1}), TA('turnText', 'Text'), LINES('turnList', 'Points (one per line)', {str: 1}), IM('turnImage', 'Picture', {cutouts: 1})]],
    ['Questions', [ARR('faqs', 'Questions', [T('q', 'Question'), TA('a', 'Answer')], {item: 'question'})]]]},
  projects: {label: 'Projects page', url: '/projects', groups: [['Page header', head()]]},
  gallery: {label: 'Gallery page', url: '/gallery', groups: [['Page header', head()]]},
  quote: {label: 'Quote page', url: '/quote', groups: [['Page header', head()]]},
  contact: {label: 'Contact page', url: '/contact', groups: [['Page header', head()]]}
};
const TX = [['walnut', 'Walnut'], ['trav', 'Travertine'], ['terr', 'Terrazzo'], ['glass', 'Fluted glass'], ['linen', 'Linen'], ['brass', 'Brass'], ['marble', 'Marble'], ['cane', 'Cane']];
const SITE_SCHEMA = [
  ['Brand', [T('brand', 'Brand name', {half: 1}), T('brandSub', 'Second line', {half: 1}), T('tagline', 'Line under the footer logo'), IM('logo', 'Logo (optional, replaces the built-in logo)')]],
  ['Contact details', [T('phone', 'Phone', {half: 1}), T('whatsapp', 'WhatsApp number', {half: 1}), T('email', 'Email', {half: 1}), T('hours', 'Opening hours', {half: 1}), TA('address', 'Studio address'), T('mapLink', 'Google Maps link (https://…)')]],
  ['Social links', [T('instagram', 'Instagram link', {half: 1}), T('facebook', 'Facebook link', {half: 1}), T('youtube', 'YouTube link', {half: 1}), T('pinterest', 'Pinterest link', {half: 1})]],
  ['Footer & search', [T('footerTitle1', 'Footer line', {half: 1}), T('footerTitle2', 'Footer line (gold)', {half: 1}), TA('seoDescription', 'Search engine description (home page)'), T('googleVerify', 'Google Search Console code (paste the HTML tag or its content value)')]],
  ['Numbers', [ARR('stats', 'Stats', [T('value', 'Number, e.g. 120+', {half: 1}), T('label', 'Label, e.g. homes delivered', {half: 1})], {item: 'stat', hint: 'Shown on Home and Studio. Leave empty until you have real numbers.'})]],
  ['Warranty', [T('warrantyValue', 'Warranty, e.g. 15 years (empty hides it)', {half: 1}), T('warrantyLabel', 'What it covers', {half: 1})]],
  ['Process steps', [ARR('process', 'Steps', [T('name', 'Step'), TA('text', 'Description')], {item: 'step'})]],
  ['Materials', [ARR('materials', 'Materials', [T('name', 'Name', {half: 1}), SEL('tx', 'Texture', TX, {half: 1}), T('text', 'Short line')], {item: 'material'})]],
  ['Client words', [ARR('testimonials', 'Testimonials', [TA('quote', 'What they said'), T('name', 'Name', {half: 1}), T('place', 'Area or project', {half: 1})], {item: 'testimonial', hint: 'Add real client words only. The section stays hidden while empty.'})]],
  ['FAQs', [ARR('faqs', 'Questions', [T('q', 'Question'), TA('a', 'Answer')], {item: 'question'})]]
];
const QSETUP_SCHEMA = [
  ['Automatic quotations', [SEL('auto', 'When a visitor saves a quote on the website', [['on', 'Create a quotation and show them the link'], ['off', 'Only save the enquiry']]), NUM('validDays', 'Valid for (days)', {half: 1}), T('prefix', 'Number starts with', {half: 1}), T('gstin', 'GSTIN (shown at the bottom)', {half: 1})]],
  ['Message to the customer', [TA('message', 'Used for WhatsApp and email. {name}, {link}, {number} and {total} are filled in for you.')]],
  ['Text on the quotation', [TA('intro', 'Opening note'), LINES('terms', 'Terms and conditions (one per line)')]],
  ['Payment schedule', [ARR('payments', 'Stages', [T('name', 'Stage', {half: 1}), NUM('pct', 'Percent of total', {half: 1})], {item: 'stage', hint: 'The percentages should add up to 100.'})]]
];
const WORK = ARR('work', 'What the price includes', [T('name', 'Item', {half: 1}), NUM('share', 'Share of the price', {half: 1}), T('group', 'Sub-category (optional)', {half: 1}), T('text', 'Detail', {half: 1})], {item: 'item', hint: 'These become the lines on a quotation. The price is split between them by share.'});
const PRICING_SCHEMA = [
  ['General', [NUM('rangePct', 'Estimate range ± %', {half: 1}), NUM('gstPct', 'GST %', {half: 1}), NUM('weeksBase', 'Base timeline (weeks)', {half: 1}), NUM('weeksPerLakh', 'Extra weeks per ₹1 lakh', {half: 1, step: .05})]],
  ['Finish levels', [ARR('finishes', 'Finishes', [T('name', 'Name', {half: 1}), NUM('mult', 'Price multiplier', {half: 1, step: .05}), T('note', 'Short note'), T('id', 'Code', {half: 1, code: 1})], {item: 'finish'})]],
  ['Scope of work', [ARR('scopes', 'Scopes', [T('name', 'Name', {half: 1}), SEL('type', 'Priced by', [['mult', 'Multiplier on rooms'], ['sqft', 'Per sq ft (design fee)']], {half: 1}), NUM('rate', 'Multiplier or ₹ per sq ft', {half: 1, step: .05}), T('note', 'Short note', {half: 1}), T('id', 'Code', {half: 1, code: 1})], {item: 'scope'})]],
  ['Rooms', [ARR('rooms', 'Rooms', [T('name', 'Room', {half: 1}), NUM('base', 'Base price ₹ (essential)', {half: 1}), NUM('size', 'Typical size sq ft', {half: 1}), T('id', 'Code', {half: 1, code: 1}), WORK], {item: 'room'})]],
  ['Home sizes', [ARR('homes', 'Layouts', [T('name', 'Name', {half: 1}), NUM('area', 'Area sq ft', {half: 1}), {key: 'rooms', label: 'Rooms (code: count, comma separated)', type: 'roommap'}, T('id', 'Code', {half: 1, code: 1})], {item: 'layout'})]],
  ['Commercial', [ARR('commercial', 'Space types', [T('name', 'Type', {half: 1}), NUM('rate', '₹ per sq ft (essential)', {half: 1}), T('id', 'Code', {half: 1, code: 1}), WORK], {item: 'space type'})]],
  ['Add-ons', [ARR('addons', 'Add-ons', [T('name', 'Name'), SEL('type', 'Priced', [['sqft', 'Per sq ft'], ['flat', 'Flat amount']], {half: 1}), NUM('rate', 'Rate ₹', {half: 1}), T('id', 'Code', {half: 1, code: 1})], {item: 'add-on'})]]
];

/* ---------- field rendering ---------- */
const P = p => esc(JSON.stringify(p));
function imgField(f, path, v, root) {
  const u = safeUrl(v);
  return `<div class="imgf"><div class="thumb ${f.cutouts ? 'cut' : ''}">${u ? `<img src="${esc(u)}" alt="">` : '<span>No photo</span>'}</div><div class="imgc">
    <input type="url" data-root="${root}" data-path="${P(path)}" value="${esc(v || '')}" placeholder="https://… or upload">
    <div class="row"><label class="btn sm ghost upl">Upload<input type="file" accept="image/*" hidden data-up="${root}" data-path="${P(path)}"></label>
    <button type="button" class="btn sm ghost" data-pick="${root}" data-path="${P(path)}" data-cut="${f.cutouts ? 1 : ''}">Choose from library</button>${u ? `<button type="button" class="btn sm ghost" data-clear="${root}" data-path="${P(path)}">Remove</button>` : ''}</div></div></div>`;
}
function fieldHTML(f, base, obj, root) {
  const path = [...base, f.key], v = get(obj, path), id = 'f' + Math.random().toString(36).slice(2, 8);
  const lab = `<label for="${id}">${esc(f.label)}</label>`, cls = `field ${f.half ? 'half' : ''} ${f.code ? 'code' : ''}`;
  const attrs = `id="${id}" data-root="${root}" data-path="${P(path)}"`;
  switch (f.type) {
    case 'textarea': return `<div class="${cls}">${lab}<textarea ${attrs} rows="3">${esc(v || '')}</textarea></div>`;
    case 'number': return `<div class="${cls}">${lab}<input type="number" inputmode="decimal" step="${f.step || 1}" data-num="1" ${attrs} value="${esc(v ?? '')}"></div>`;
    case 'lines': return `<div class="${cls}">${lab}<textarea ${attrs} data-lines="${f.str ? 'str' : 'arr'}" rows="4">${esc(Array.isArray(v) ? v.join('\n') : v || '')}</textarea></div>`;
    case 'select': { const opts = typeof f.options === 'function' ? f.options() : f.options; return `<div class="${cls}">${lab}<select ${attrs}>${opts.map(([k, l]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}${v && !opts.some(o => o[0] === v) ? `<option selected value="${esc(v)}">${esc(v)}</option>` : ''}</select></div>`; }
    case 'roommap': return `<div class="field">${lab}<input ${attrs} data-map="1" value="${esc(Object.entries(v || {}).map(([k, n]) => k + ': ' + n).join(', '))}"></div>`;
    case 'image': return `<div class="field ${f.half ? 'half' : ''}"><label>${esc(f.label)}</label>${imgField(f, path, v, root)}</div>`;
    case 'array': {
      const arr = Array.isArray(v) ? v : [];
      return `<div class="field arr"><div class="arrhead"><b>${esc(f.label)}</b><span class="muted">${arr.length}</span></div>${f.hint ? `<p class="hint">${esc(f.hint)}</p>` : ''}
        ${arr.map((it, i) => { const key = root + JSON.stringify([...path, i]); return `<details class="item" data-key="${esc(key)}" ${A.opened.has(key) ? 'open' : ''}><summary class="itemhead"><span>${esc(it?.name || it?.q || it?.value || it?.title || (f.item + ' ' + (i + 1)))}</span><div class="mini">
          <button type="button" data-mv="-1" data-root="${root}" data-path="${P(path)}" data-i="${i}" aria-label="Move up" ${i ? '' : 'disabled'}>↑</button><button type="button" data-mv="1" data-root="${root}" data-path="${P(path)}" data-i="${i}" aria-label="Move down" ${i < arr.length - 1 ? '' : 'disabled'}>↓</button><button type="button" data-del="${i}" data-root="${root}" data-path="${P(path)}" aria-label="Delete">✕</button></div></summary>
          <div class="grid">${f.fields.map(sf => fieldHTML(sf, [...path, i], obj, root)).join('')}</div></details>`; }).join('')}
        <button type="button" class="btn sm ghost" data-add="${root}" data-path="${P(path)}">+ Add ${esc(f.item)}</button></div>`;
    }
    default: return `<div class="${cls}">${lab}<input ${attrs} value="${esc(v ?? '')}"></div>`;
  }
}
const groupsHTML = (groups, base, obj, root) => groups.map(([g, fs]) => `<section class="panel"><h3>${esc(g)}</h3><div class="grid">${fs.map(f => fieldHTML(f, base, obj, root)).join('')}</div></section>`).join('');
const ROOTS = {content: () => C, pricing: () => PR, edit: () => A.edit, quote: () => A.q, catalogue: () => A.cat};
const markDirty = root => { if (root === 'edit') A.editDirty = true; else if (root === 'quote') A.qDirty = true; else dirty[root] = true; saveBar(); };

/* ---------- upload ---------- */
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || !self.createImageBitmap) return file;
  try {
    const bm = await createImageBitmap(file), max = 2400, s = Math.min(1, max / Math.max(bm.width, bm.height));
    if (s === 1 && file.size < 3.5e6) return file;
    const cv = document.createElement('canvas'); cv.width = Math.round(bm.width * s); cv.height = Math.round(bm.height * s);
    cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height);
    const type = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
    return await new Promise(r => cv.toBlob(b => r(b || file), type, .86));
  } catch { return file; }
}
async function upload(file) {
  if (!A.me?.uploads) throw new Error('The uploads folder is not ready on the server. You can paste a photo link instead.');
  const f = await shrink(file);
  const r = await fetch('/api/upload?name=' + encodeURIComponent(file.name || 'photo'), {method: 'POST', headers: {'Content-Type': f.type || file.type}, body: f, credentials: 'same-origin'});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Upload failed');
  return j.url;
}
async function uploadMany(files, onEach) {
  let n = 0;
  for (const f of files) { toast(`Uploading ${++n} of ${files.length}…`); try { onEach(await upload(f)); } catch (e) { toast(e.message); return n - 1; } }
  return n;
}

/* ---------- photo library picker ---------- */
function library(cut) {
  const seen = new Set(), out = [];
  const add = (u, c) => { if (safeUrl(u) && !seen.has(u)) { seen.add(u); out.push([u, c || '']); } };
  if (cut) Object.values(CUT).forEach(u => add(u, 'Cutout'));
  (G || []).forEach(g => add(g.url, g.caption));
  (A.d.projects.length ? A.d.projects : SAMPLE_PROJECTS).forEach(p => { add(p.cover, p.title); (p.gallery || []).forEach(g => add(g.url, g.caption)); });
  Object.values(V.IMG).forEach(u => add(u, ''));
  return out;
}
function pick(cut, done) {
  const d = document.createElement('dialog'); d.className = 'picker';
  d.innerHTML = `<div class="pickhead"><h3>Choose a photo</h3><button class="round" value="x" aria-label="Close">✕</button></div><div class="pickgrid">${library(cut).map(([u, c]) => `<button type="button" data-u="${esc(u)}" title="${esc(c)}"><img src="${esc(u)}" alt="${esc(c)}" loading="lazy"></button>`).join('')}</div>`;
  document.body.append(d); d.showModal();
  d.onclick = e => { const b = e.target.closest('button'); if (e.target === d || b?.value === 'x') { d.close(); d.remove(); } else if (b?.dataset.u) { done(b.dataset.u); d.close(); d.remove(); } };
}

/* ---------- dialogs ---------- */
function dialog(html, cls = '') {
  const d = document.createElement('dialog'); d.className = 'sheet ' + cls; d.innerHTML = html; document.body.append(d); d.showModal();
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); });
  d.addEventListener('close', () => d.remove());
  return d;
}
const ask = (text, yes = 'Yes') => new Promise(done => {
  const d = dialog(`<div class="dbody"><p class="askt">${esc(text)}</p></div><div class="dfoot"><div class="row"><button type="button" class="btn sm ghost" data-x>Cancel</button><button type="button" class="btn sm" data-yes>${esc(yes)}</button></div></div>`, 'small');
  let ok = false; d.querySelector('[data-yes]').onclick = () => { ok = true; d.close(); };
  d.addEventListener('close', () => done(ok));
});
const askLinks = () => new Promise(done => {
  const d = dialog('<div class="dhead"><h2>Add photos by link</h2><button type="button" class="round" data-x aria-label="Close">✕</button></div><div class="dbody"><div class="field"><label for="lks">Photo links, one per line</label><textarea id="lks" rows="4" placeholder="https://…"></textarea></div></div><div class="dfoot"><div class="row"><button type="button" class="btn sm" data-yes>Add photos</button></div></div>');
  let v = ''; d.querySelector('[data-yes]').onclick = () => { v = d.querySelector('#lks').value; d.close(); };
  d.addEventListener('close', () => done(v));
});

/* ---------- shell ---------- */
function shell(inner) {
  const nl = newLeads();
  const nq = Q.list().filter(d => ['review', 'changes'].includes(Q.state(d))).length, count = {leads: nl, quotes: nq};
  $('app').innerHTML = `<aside class="side"><a class="logo" href="/" target="_blank" rel="noopener" aria-label="Open the website">${V.logoHTML(C)}</a>
    <nav aria-label="Admin">${NAV.map(([g, tabs]) => `<div class="navg"><span>${g}</span>${tabs.map(([k, l, ic]) => `<button data-tab="${k}" ${A.tab === k ? 'aria-current="true"' : ''}>${ICON(ic)}<span>${l}</span>${count[k] ? `<span class="pill">${count[k]}</span>` : ''}</button>`).join('')}</div>`).join('')}</nav>
    <div class="sidefoot"><div class="themerow"><span>Theme</span>${V.themeBtn()}</div><a href="/" target="_blank" rel="noopener">View website ↗</a><button id="logout">Sign out</button></div></aside>
    <section class="mainp" id="mainp">${inner}</section><div class="savebar" id="savebar" hidden></div>`;
  saveBar();
  const cur = document.querySelector('.side nav [aria-current]'), nav = document.querySelector('.side nav');
  if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - 60;
}
const newLeads = () => (A.d?.leads || []).filter(l => (A.d.meta[l.id]?.status || 'new') === 'new').length;
function saveBar() {
  const b = $('savebar'); if (!b) return;
  const k = A.edit ? 'edit' : A.q ? 'quote' : A.tab === 'pricing' ? 'pricing' : A.tab === 'gallery' ? 'gallery' : A.tab === 'items' ? 'catalogue' : ['pages', 'site', 'qsetup'].includes(A.tab) ? 'content' : '';
  const on = k === 'edit' ? A.editDirty : k === 'quote' ? A.qDirty : dirty[k];
  b.hidden = !on;
  if (on) b.innerHTML = `<span>You have unsaved changes</span><button class="btn sm ghost" data-discard="${k}">Discard</button><button class="btn sm" data-save="${k}">${k === 'edit' ? 'Save project' : k === 'quote' ? 'Save quotation' : 'Save changes'}</button>`;
}
function render() {
  if (!A.me?.admin || resetToken()) return loginView();
  const R = {overview, leads, quotes: Q.view, items: Q.listView, contacts, projects, gallery, pages, site, pricing, qsetup, account};
  shell(A.edit ? projectEditor() : A.q ? Q.editor() : R[A.tab]());
  if (A.tab === 'account') bindAccount();
}
const unsaved = () => dirty.content || dirty.pricing || dirty.gallery || dirty.catalogue || A.editDirty || A.qDirty;
const warnUnsaved = async () => !unsaved() || await ask('You have unsaved changes. Leave without saving?', 'Leave');

/* ---------- login ---------- */
const pwField = (id, label, auto, o = {}) => `<div class="field ${o.half ? 'half' : ''}"><label for="${id}">${label}</label><div class="pwbox"><input id="${id}" type="password" autocomplete="${auto}" ${auto === 'new-password' ? 'minlength="10"' : ''} maxlength="200" required><button type="button" data-eye="${id}" aria-label="Show password" aria-pressed="false">Show</button></div></div>`;
const emailField = (id, label, v = '', half = 0) => `<div class="field ${half ? 'half' : ''}"><label for="${id}">${label}</label><input id="${id}" type="email" autocomplete="username" value="${esc(v)}" maxlength="190" required></div>`;
// Runs a small form: shows progress, then the server's message if it fails.
function onForm(id, busy, run) {
  $(id)?.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, n = f.querySelector('.formnote'), b = f.querySelector('.btn:not([type=button])');
    n.className = 'formnote'; n.textContent = busy; b.disabled = true;
    try { await run(n); } catch (er) { n.className = 'formnote err'; n.textContent = er.message; } finally { b.disabled = false; }
  });
}
const NOTE = '<div class="formnote" role="status"></div>';
const twice = (a, b) => { if ($(a).value !== $(b).value) throw new Error('The two new passwords are not the same'); return $(a).value; };
const resetToken = () => (/^#reset=([\w-]+)$/.exec(location.hash) || [])[1];
const clearToken = () => history.replaceState(null, '', location.pathname);
function loginView() {
  const m = A.me || {}, token = resetToken();
  document.body.classList.add('lg');
  let view;
  if (m.offline) view = '<h1>Can\'t <em>connect</em></h1><p>The website server is not answering. Check your internet connection and reload the page.</p>';
  else if (!m.storage || (!m.account && !m.setupPassword)) view = `<h1>Set up <em>admin</em></h1><p>Finish these steps in Hostinger and restart the app. If this worked before, the database may be briefly unavailable, so reload in a minute.</p>${setupList()}`;
  else if (token) view = `<h1>New <em>password</em></h1><p class="muted">Choose a new password, at least 10 characters. Other devices will be signed out.</p>
    <form id="rform">${pwField('np', 'New password', 'new-password')}${pwField('np2', 'New password again', 'new-password')}<button class="btn wide">Save and sign in</button>${NOTE}</form><button type="button" class="linkbtn" data-lview="forgot">Send me a new link</button>`;
  else if (A.lview === 'forgot') view = `<h1>Forgot <em>password</em></h1>${m.mail ? `<p class="muted">Enter your admin email and we'll send you a link to choose a new password.</p>
    <form id="fform">${emailField('fe', 'Email')}<button class="btn wide">Send reset link</button>${NOTE}</form>` : '<p>Reset emails are not set up yet. In Hostinger, add the <code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code> and <code>SMTP_PASSWORD</code> environment variables and restart the app.</p>'}<button type="button" class="linkbtn" data-lview="">Back to sign in</button>`;
  else view = `<h1>${m.account ? 'Welcome <em>back</em>' : 'First <em>sign-in</em>'}</h1><p class="muted">${m.account ? 'Sign in to manage projects, photos, quotations and enquiries.' : 'Enter the email you want to sign in with, and the ADMIN_PASSWORD you set in Hostinger. Password reset links will go to this email.'}</p>
    <form id="lform">${emailField('em', 'Email')}${pwField('pw', 'Password', 'current-password')}<button class="btn wide">${m.account ? 'Sign in' : 'Create my admin account'}</button>${NOTE}</form>${m.account ? '<button type="button" class="linkbtn" data-lview="forgot">Forgot password?</button>' : ''}`;
  $('app').innerHTML = `<div class="login"><div class="ltheme">${V.themeBtn()}</div><div class="lcard"><img class="lcut" src="${CUT.after}" alt=""><div class="logo">${V.logoHTML(C)}</div>${view}<a class="muted back" href="/">← Back to website</a></div></div>`;
  onForm('lform', 'Signing in…', async () => { await api('login', {email: $('em').value, password: $('pw').value}); await boot(); });
  onForm('fform', 'Sending…', async n => { await api('password', {action: 'forgot', email: $('fe').value}); n.className = 'formnote ok'; n.textContent = 'If that is the admin email, a link is on its way. It works for 30 minutes. Check spam too.'; });
  onForm('rform', 'Saving…', async () => { await api('password', {action: 'reset', token, password: twice('np', 'np2')}); clearToken(); A.lview = ''; await boot(); toast('Password changed. You are signed in.'); });
}
const setupList = () => { const m = A.me || {}; const row = (ok, t, h) => `<li class="${ok ? 'ok' : ''}"><b>${ok ? '✓' : '○'}</b><div><span>${t}</span>${ok ? '' : `<small>${h}</small>`}</div></li>`;
  return `<ul class="setup">${row(m.storage, 'MySQL database', 'In Hostinger, open Databases, create a Hostinger MySQL database and add it to this app.')}${m.storage && !m.uploads ? row(false, 'Uploads folder', 'The app cannot write to its uploads folder. In Hostinger File Manager, create a folder named uploads inside your domain folder.') : ''}${row(m.account || m.setupPassword, 'First password', 'In Hostinger, open Environment variables and add ADMIN_PASSWORD. You use it once, to create your admin account.')}${row(m.mail, 'Alert and password reset emails', 'In Hostinger, open Environment variables and add SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD.')}</ul>`; };

/* ---------- login & security ---------- */
function account() {
  const m = A.me, al = A.d.alerts || {to: '', now: ''};
  return `<div class="ph"><div><h1>Login & security</h1><p class="sub">Signed in as ${esc(m.email)}</p></div></div>
    <form class="panel" id="pwform"><h3>Change password</h3><div class="grid">${pwField('cp', 'Current password', 'current-password')}${pwField('np', 'New password (10 characters or more)', 'new-password', {half: 1})}${pwField('np2', 'New password again', 'new-password', {half: 1})}</div><button class="btn sm">Change password</button><p class="hint">You stay signed in here. Every other device is signed out.</p>${NOTE}</form>
    <form class="panel" id="emform"><h3>Sign-in email</h3><div class="grid">${emailField('ne', 'Email for signing in and reset links', m.email, 1)}${pwField('ep', 'Current password', 'current-password', {half: 1})}</div><button class="btn sm">Change email</button>${NOTE}</form>
    <form class="panel" id="alform"><h3>Email alerts</h3><p class="muted">You get an email for every contact enquiry, saved quote, and quotation a customer accepts or wants changed.</p>${m.mail ? `<div class="grid"><div class="field"><label for="alto">Send alerts to (separate addresses with a comma)</label><input id="alto" value="${esc(al.to)}" placeholder="${esc(al.now)}" maxlength="600" inputmode="email" autocapitalize="off" spellcheck="false"></div></div><button class="btn sm">Save</button> <button type="button" class="btn sm ghost" id="altest">Send a test alert</button><p class="hint">${al.to ? '' : `Empty means ${esc(al.now)}, the contact email on the website. `}${al.log ? (al.log.ok ? 'Last alert sent ' : 'Last alert failed ') + esc(fmtDate(al.log.at)) + (al.log.ok ? '.' : ': ' + esc(al.log.error)) : 'No alerts sent yet.'}</p>${NOTE}` : '<p class="hint">Alerts are off until SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD are added in Hostinger and the app is restarted.</p>'}</form>
    <section class="panel"><h3>Password reset emails</h3>${m.mail ? `<p class="muted">Send yourself a test to be sure “Forgot password” will reach you.</p><button type="button" class="btn sm ghost" id="mtest">Send a test email</button>` : '<p class="muted">Not set up yet, so “Forgot password” cannot work. In Hostinger, open Environment variables, add SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD, then restart the app.</p>'}</section>`;
}
function bindAccount() {
  onForm('alform', 'Saving…', async () => { const r = await api('admin', {action: 'saveAlerts', to: $('alto').value}); Object.assign(A.d.alerts, {to: r.to, now: r.now}); render(); toast('Alerts go to ' + r.now + '.'); });
  onForm('pwform', 'Saving…', async () => { await api('admin', {action: 'changePassword', current: $('cp').value, password: twice('np', 'np2')}); render(); toast('Password changed.'); });
  onForm('emform', 'Saving…', async () => { A.me.email = (await api('admin', {action: 'changeEmail', current: $('ep').value, email: $('ne').value})).email; render(); toast('Email changed. Use it next time you sign in.'); });
}

/* ---------- overview ---------- */
const stOf = l => A.d.meta[l.id]?.status || 'new';
function overview() {
  const L = [...A.d.leads].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)), D = Q.list(), by = k => D.filter(d => Q.state(d) === k);
  const sum = X => X.reduce((s, d) => s + Q.totals(d).total, 0), open = [...by('sent'), ...by('viewed')], won = by('accepted'), today = VQ.today();
  const card = (n, l, note, tab) => `<button class="stat" data-tab="${tab}"><span>${l}</span><b>${n}</b><small>${note}</small></button>`;
  const quote = (d, why) => `<button class="lrow" data-qopen="${esc(d.id)}"><div><b>${esc(d.customer.name)}</b><span class="muted">${why} · ${inr(Q.totals(d).total)}</span></div>${Q.chip(d)}</button>`;
  const due = L.filter(l => { const m = A.d.meta[l.id]; return m?.follow && m.follow <= today && !['won', 'lost'].includes(m.status); });
  const todo = [...by('changes').map(d => quote(d, 'Asked for changes')), ...by('review').map(d => quote(d, 'Check and confirm')), ...due.map(l => `<button class="lrow" data-openlead="${esc(l.id)}"><div><b>${esc(l.name)}</b><span class="muted">Follow up${A.d.meta[l.id].follow < today ? ', overdue' : ' today'}</span></div><span class="st">Call</span></button>`)];
  const ready = A.me.storage && A.me.uploads && A.me.mail;
  return `<div class="ph"><div><h1>Overview</h1><p class="sub">What needs you today, and how quotations are doing.</p></div><button class="btn sm" id="qnew">+ New quotation</button></div>
    <div class="stats4">${card(newLeads(), 'New enquiries', 'not contacted yet', 'leads')}${card(by('review').length + by('changes').length, 'To review', 'quotations', 'quotes')}${card(lakh(sum(open)), 'Awaiting reply', open.length + ' quotation' + (open.length === 1 ? '' : 's'), 'quotes')}${card(lakh(sum(won)), 'Accepted', won.length + ' quotation' + (won.length === 1 ? '' : 's'), 'quotes')}</div>
    ${ready ? '' : `<section class="panel"><h3>Finish setting up</h3>${setupList()}</section>`}
    <div class="two-col even"><section class="panel"><h3>To do</h3>${todo.slice(0, 8).join('') || '<p class="muted">Nothing waiting. New website quotes and customer replies show up here.</p>'}</section>
    <section class="panel"><h3>Latest enquiries</h3>${L.slice(0, 6).map(l => `<button class="lrow" data-openlead="${esc(l.id)}"><div><b>${esc(l.name)}</b><span class="muted">${l.quote ? lakh(l.quote.low) + ' – ' + lakh(l.quote.high) : esc(l.type || 'Enquiry')} · ${esc(fmtDate(l.createdAt))}</span></div><span class="st st-${esc(stOf(l))}">${esc((STATUS.find(s => s[0] === stOf(l)) || [])[1])}</span></button>`).join('') || '<p class="muted">No enquiries yet. Forms from the website land here.</p>'}</section></div>
    <section class="panel"><h3>Shortcuts</h3><div class="quick"><button data-tab="pricing">Change rates</button><button data-tab="projects">Add a project</button><button data-tab="gallery">Upload photos</button><button data-goto="home">Edit home page</button><button data-tab="site">Phone, email and address</button></div></section>`;
}

/* ---------- leads ---------- */
function leads() {
  const q = A.leadQ.toLowerCase();
  const L = [...A.d.leads].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).filter(l => {
    const st = A.d.meta[l.id]?.status || 'new';
    if (A.leadF === 'quote' && l.kind !== 'quote') return false;
    if (A.leadF === 'enquiry' && l.kind === 'quote') return false;
    if (STATUS.some(s => s[0] === A.leadF) && st !== A.leadF) return false;
    return !q || [l.name, l.phone, l.email, l.city, l.id, l.type, l.message].join(' ').toLowerCase().includes(q);
  });
  return `<div class="ph"><div><h1>Enquiries</h1><p class="sub">${A.d.leads.length} in total, newest first.</p></div><div class="row"><button class="btn ghost sm" id="csv">Export CSV</button><button class="btn sm" id="addlead">+ Add lead</button></div></div>
    <div class="toolbar"><input type="search" id="lq" placeholder="Search name, phone, city…" value="${esc(A.leadQ)}"><div class="seg">${[['all', 'All'], ['quote', 'From calculator'], ['enquiry', 'From contact form'], ...STATUS].map(([k, l]) => `<button data-lf="${k}" aria-pressed="${A.leadF === k}">${l}</button>`).join('')}</div></div>
    <div id="addleadbox"></div>
    <div class="leads">${L.map(leadCard).join('') || '<div class="empty">No leads match.</div>'}</div>`;
}
function leadCard(l) {
  const m = A.d.meta[l.id] || {}, st = m.status || 'new', open = A.open[l.id], tel = digits(l.phone), wa = tel ? 'https://wa.me/' + (tel.length === 10 ? '91' + tel : tel) : '';
  return `<article class="lead ${open ? 'open' : ''}" id="lead-${esc(l.id)}"><button class="lhead" data-toggle="${esc(l.id)}" aria-expanded="${!!open}"><div><b>${esc(l.name)}</b><span class="muted">${esc(l.kind === 'quote' ? 'Calculator' : 'Enquiry')} · ${esc(fmtDate(l.createdAt))}${l.city ? ' · ' + esc(l.city) : ''}</span></div>
    <div class="lr">${l.quote ? `<b>${lakh(l.quote.low)} – ${lakh(l.quote.high)}</b>` : l.budget ? `<span class="muted">${esc(l.budget)}</span>` : ''}<span class="st st-${esc(st)}">${esc((STATUS.find(s => s[0] === st) || [, st])[1])}</span></div></button>
    ${open ? `<div class="lbody"><div class="ldet"><div><span>Reference</span><b>${esc(l.id)}</b></div><div><span>Phone</span><b>${tel ? `<a href="tel:+${tel.length === 10 ? '91' + tel : tel}">${esc(l.phone)}</a>` : esc(l.phone)}</b></div>${l.email ? `<div><span>Email</span><b><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></b></div>` : ''}${l.type ? `<div><span>Project</span><b>${esc(l.type)}</b></div>` : ''}${l.budget ? `<div><span>Budget</span><b>${esc(l.budget)}</b></div>` : ''}${l.source ? `<div><span>Source</span><b>${esc(l.source)}</b></div>` : ''}</div>
      ${l.message ? `<p class="msg">${esc(l.message)}</p>` : ''}
      ${l.quote ? `<div class="qbox"><div class="qtop"><span>${esc(l.quote.scope)}${l.quote.scope?.includes('Design only') ? '' : ', ' + esc(l.quote.finish)} · ${Number(l.quote.area || 0).toLocaleString('en-IN')} sq ft · about ${l.quote.weeks} weeks</span><b>${inr(l.quote.total)}</b></div>${(l.quote.lines || []).map(x => `<div class="ql"><span>${esc(x.name)}</span><span>${inr(x.amt)}</span></div>`).join('')}${l.quote.gst ? `<p class="muted" style="margin:8px 0 0">Before ${l.quote.gst}% GST. Range ${inr(l.quote.low)} to ${inr(l.quote.high)}.</p>` : ''}</div>` : ''}
      <div class="grid"><div class="field half"><label>Status</label><select data-meta="${esc(l.id)}" data-k="status">${STATUS.map(([k, t]) => `<option value="${k}" ${k === st ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div class="field half"><label>Follow-up date</label><input type="date" data-meta="${esc(l.id)}" data-k="follow" value="${esc(m.follow || '')}"></div>
      <div class="field"><label>Notes</label><textarea data-meta="${esc(l.id)}" data-k="note" rows="3">${esc(m.note || '')}</textarea></div></div>
      <div class="row"><button class="btn sm" data-savemeta="${esc(l.id)}">Save</button><button class="btn sm ghost" data-leadquote="${esc(l.id)}">${Q.list().some(d => d.id === l.quotation) ? 'Open quotation' : 'Create quotation'}</button>${wa ? `<a class="btn sm ghost" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}<button class="btn sm ghost" data-tocontact="${esc(l.id)}">Add to contacts</button><button class="btn sm ghost danger" data-dellead="${esc(l.id)}">Delete</button></div></div>` : ''}</article>`;
}
function csv() {
  const rows = [['Reference', 'Date', 'Type', 'Name', 'Phone', 'Email', 'City', 'Project', 'Budget', 'Estimate low', 'Estimate high', 'Status', 'Follow-up', 'Notes', 'Message']];
  for (const l of A.d.leads) { const m = A.d.meta[l.id] || {}; rows.push([l.id, fmtDate(l.createdAt), l.kind, l.name, l.phone, l.email, l.city, l.type || l.quote?.scope, l.budget, l.quote ? Math.round(l.quote.low) : '', l.quote ? Math.round(l.quote.high) : '', m.status || 'new', m.follow, m.note, l.message]); }
  const s = rows.map(r => r.map(x => { const v = String(x ?? ''); return /^[=+\-@]/.test(v) ? `"'${v.replace(/"/g, '""')}"` : `"${v.replace(/"/g, '""')}"`; }).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + s], {type: 'text/csv'})); a.download = 'vaali-leads.csv'; a.click();
}

/* ---------- contacts ---------- */
const CTYPES = ['Client', 'Prospect', 'Vendor', 'Contractor', 'Architect', 'Other'];
function contacts() {
  const L = [...A.d.contacts].sort((a, b) => String(a.name).localeCompare(b.name));
  return `<div class="ph"><div><h1>Contacts</h1><p class="sub">${L.length} ${L.length === 1 ? 'person' : 'people'}: clients, vendors and contractors.</p></div><button class="btn sm" data-editcontact="">+ Add contact</button></div>
    <div id="cedit"></div>
    <div class="ctable">${L.map(c => { const tel = digits(c.phone); return `<div class="crow"><div><b>${esc(c.name)}</b><span class="muted">${esc([c.type, c.company, c.city].filter(Boolean).join(' · '))}</span></div><div class="muted">${tel ? `<a href="tel:+${tel.length === 10 ? '91' + tel : tel}">${esc(c.phone)}</a>` : ''}${c.email ? `<br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}</div><div class="row"><button class="btn sm ghost" data-newquote="${esc(c.id)}">Quote</button><button class="btn sm ghost" data-editcontact="${esc(c.id)}">Edit</button><button class="btn sm ghost danger" data-delcontact="${esc(c.id)}">Delete</button></div></div>`; }).join('') || '<div class="empty">No contacts yet. Add clients, vendors and contractors, or add a lead from Enquiries.</div>'}</div>`;
}
function contactForm(c) {
  return `<form class="panel" id="cform"><h3>${c.id ? 'Edit contact' : 'New contact'}</h3><div class="grid">
    ${[['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['company', 'Company'], ['city', 'City / area']].map(([k, l]) => `<div class="field half"><label>${l}</label><input name="${k}" value="${esc(c[k] || '')}" ${k === 'name' ? 'required' : ''}></div>`).join('')}
    <div class="field half"><label>Type</label><select name="type">${CTYPES.map(t => `<option ${t === c.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="field"><label>Notes</label><textarea name="notes" rows="3">${esc(c.notes || '')}</textarea></div></div>
    <input type="hidden" name="id" value="${esc(c.id || '')}"><input type="hidden" name="lead" value="${esc(c.lead || '')}"><div class="row"><button class="btn sm">Save contact</button><button type="button" class="btn sm ghost" id="ccancel">Cancel</button></div></form>`;
}

/* ---------- projects ---------- */
const sampleMode = () => !A.d.projects.length && !A.d.flags.projects;
const plist = () => [...A.d.projects].sort(byOrder);
function projects() {
  const L = sampleMode() ? SAMPLE_PROJECTS : plist();
  return `<div class="ph"><div><h1>Projects</h1><p class="sub">${L.length} on the website list.</p></div><div class="row"><a class="btn ghost sm" href="/projects" target="_blank" rel="noopener">View page ↗</a><button class="btn sm" id="newproj">+ Add project</button></div></div>
    ${sampleMode() ? `<div class="notice"><div><b>Your site is showing ${SAMPLE_PROJECTS.length} sample projects.</b><p>Import them to edit, reorder or delete them one by one, or start fresh. Adding your first project also replaces the samples.</p></div><div class="row"><button class="btn sm" id="impproj">Import samples to edit</button><button class="btn sm ghost" id="clearproj">Remove samples</button></div></div>` : ''}
    <div class="plist">${L.map((p, i) => `<article class="pitem ${p.published === false ? 'off' : ''}"><div class="pth">${safeUrl(p.cover || p.gallery?.[0]?.url) ? `<img src="${esc((p.cover || p.gallery[0].url))}" alt="" loading="lazy">` : ''}${p.featured ? '<span class="fstar" title="Featured on home">★</span>' : ''}</div>
      <div class="pin"><b>${esc(p.title || 'Untitled')}</b><span class="muted">${esc([p.category, p.location, (p.gallery || []).length + ' photos'].filter(Boolean).join(' · '))}</span>${p.published === false ? '<span class="st st-lost">Hidden</span>' : ''}</div>
      ${sampleMode() ? '' : `<div class="row"><button class="mini-b" data-pmv="-1" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Move up">↑</button><button class="mini-b" data-pmv="1" data-i="${i}" ${i < L.length - 1 ? '' : 'disabled'} aria-label="Move down">↓</button><button class="btn sm ghost" data-feat="${esc(p.id)}">${p.featured ? 'Unfeature' : 'Feature'}</button><button class="btn sm ghost" data-pub="${esc(p.id)}">${p.published === false ? 'Show' : 'Hide'}</button><button class="btn sm" data-editproj="${esc(p.id)}">Edit</button><button class="btn sm ghost danger" data-delproj="${esc(p.id)}">Delete</button></div>`}</article>`).join('') || '<div class="empty">No projects yet. Add your first one.</div>'}</div>`;
}
const PFIELDS = [T('title', 'Project name'), T('category', 'Type (used for filters)', {half: 1, list: 'cats'}), T('location', 'Location', {half: 1}), NUM('area', 'Area (sq ft)', {half: 1}), T('year', 'Year', {half: 1}), T('scope', 'Scope', {half: 1}), T('budget', 'Budget (optional, shown publicly)', {half: 1}), TA('summary', 'One-line summary'), TA('story', 'Project story')];
function projectEditor() {
  const p = A.edit, cats = [...new Set([...A.d.projects, ...SAMPLE_PROJECTS].map(x => x.category).filter(Boolean))];
  const gal = p.gallery || [];
  return `<div class="ph"><div><button class="textbtn" id="pback">← All projects</button><h1>${p._new ? 'New <em>project</em>' : esc(p.title || 'Project')}</h1></div><div class="row">${p._new ? '' : `<a class="btn ghost sm" href="/project?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">View ↗</a>`}<button class="btn sm" data-save="edit">Save project</button></div></div>
    <datalist id="cats">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
    <div class="two-col wide"><section class="panel"><h3>Details</h3><div class="grid">${PFIELDS.map(f => fieldHTML(f, [], p, 'edit').replace('<input id', f.list ? `<input list="${f.list}" id` : '<input id')).join('')}
      <label class="check"><input type="checkbox" data-flag="published" ${p.published !== false ? 'checked' : ''}><span>Show on website</span></label><label class="check"><input type="checkbox" data-flag="featured" ${p.featured ? 'checked' : ''}><span>Feature on home page</span></label></div></section>
    <section class="panel"><h3>Cover photo</h3>${imgField({}, ['cover'], p.cover, 'edit')}<p class="hint">Used on cards and at the top of the project page. If empty, the first gallery photo is used.</p></section></div>
    <section class="panel"><div class="arrhead"><h3>Project gallery <span class="muted">${gal.length} photos</span></h3><div class="row"><label class="btn sm">Upload photos<input type="file" accept="image/*" multiple hidden id="pgup"></label><button class="btn sm ghost" id="pgurl">Add by link</button><button class="btn sm ghost" id="pglib">From library</button></div></div>
      <p class="hint">Drag the arrows to reorder. The star sets the cover. Captions show in the lightbox.</p>
      <div class="ggrid">${gal.map((g, i) => `<div class="gitem"><div class="gimg">${safeUrl(g.url) ? `<img src="${esc(g.url)}" alt="" loading="lazy">` : ''}${p.cover === g.url ? '<span class="fstar">★ Cover</span>' : ''}</div>
        <input data-root="edit" data-path="${P(['gallery', i, 'caption'])}" value="${esc(g.caption || '')}" placeholder="Caption">
        <div class="mini"><button type="button" data-gmv="-1" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Move left">←</button><button type="button" data-gmv="1" data-i="${i}" ${i < gal.length - 1 ? '' : 'disabled'} aria-label="Move right">→</button><button type="button" data-gcover="${i}" title="Set as cover">★</button><button type="button" data-gdel="${i}" aria-label="Remove">✕</button></div></div>`).join('') || '<div class="empty">No photos yet. Upload or add by link.</div>'}</div></section>`;
}
function openProject(id) {
  const src = id ? plist().find(p => p.id === id) : null;
  A.edit = src ? clone(src) : {_new: true, id: newId('p'), title: '', category: '', published: true, featured: false, gallery: [], order: (Math.max(0, ...A.d.projects.map(p => p.order || 0)) + 1)};
  A.editDirty = false; render(); scrollTo(0, 0);
}
async function saveProject() {
  const p = clone(A.edit); delete p._new; p.sample = false;
  if (!p.title?.trim()) return toast('Add a project name first.');
  p.area = p.area === '' ? '' : Number(p.area) || p.area;
  p.gallery = (p.gallery || []).filter(g => safeUrl(g.url));
  if (p.cover && !safeUrl(p.cover)) p.cover = '';
  await call('saveProject', {id: p.id, data: p});
  const i = A.d.projects.findIndex(x => x.id === p.id); if (i >= 0) A.d.projects[i] = p; else A.d.projects.push(p);
  A.d.flags.projects = true; A.edit = null; A.editDirty = false; toast('Project saved. It’s live on the website.'); render();
}

/* ---------- gallery ---------- */
const gSample = () => !A.d.gallery.length && !A.d.flags.gallery;
let gfilter = 'All';
function gallery() {
  const cats = ['All', ...new Set(G.map(g => g.category).filter(Boolean))];
  if (!cats.includes(gfilter)) gfilter = 'All';
  const L = G.map((g, i) => [g, i]).filter(([g]) => gfilter === 'All' || g.category === gfilter);
  return `<div class="ph"><div><h1>Gallery</h1><p class="sub">${G.length} photos.</p></div><div class="row"><a class="btn ghost sm" href="/gallery" target="_blank" rel="noopener">View page ↗</a><label class="btn sm">Upload photos<input type="file" accept="image/*" multiple hidden id="gup"></label><button class="btn sm ghost" id="gurl">Add by link</button></div></div>
    ${gSample() ? `<div class="notice"><div><b>Your gallery is showing ${SAMPLE_GALLERY.length} sample photos.</b><p>Edit them below and save to make them yours, or remove them all and upload your own.</p></div><button class="btn sm ghost" id="gclear">Remove all samples</button></div>` : ''}
    <div class="toolbar"><div class="seg">${cats.map(c => `<button data-gf="${esc(c)}" aria-pressed="${c === gfilter}">${esc(c)}</button>`).join('')}</div><span class="muted">New uploads go to: <select id="gcat">${[...new Set(['Living', 'Bedroom', 'Kitchen', 'Dining', 'Office', 'Details', ...G.map(g => g.category).filter(Boolean)])].map(c => `<option ${c === (A.gcat || 'Living') ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></span></div>
    <datalist id="gcats">${[...new Set(['Living', 'Bedroom', 'Kitchen', 'Dining', 'Office', 'Details', ...G.map(g => g.category).filter(Boolean)])].map(c => `<option value="${esc(c)}">`).join('')}</datalist>
    <div class="ggrid big">${L.map(([g, i]) => `<div class="gitem ${g.published === false ? 'off' : ''}"><div class="gimg">${safeUrl(g.url) ? `<img src="${esc(g.url)}" alt="" loading="lazy">` : ''}${g.published === false ? '<span class="fstar">Hidden</span>' : ''}</div>
      <input data-g="${i}" data-k="caption" value="${esc(g.caption || '')}" placeholder="Caption"><input data-g="${i}" data-k="category" list="gcats" value="${esc(g.category || '')}" placeholder="Category">
      <div class="mini"><button type="button" data-gm="-1" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Move earlier">←</button><button type="button" data-gm="1" data-i="${i}" ${i < G.length - 1 ? '' : 'disabled'} aria-label="Move later">→</button><button type="button" data-gp="${i}" title="${g.published === false ? 'Show' : 'Hide'}">${g.published === false ? '◌' : '●'}</button><button type="button" data-gx="${i}" aria-label="Delete">✕</button></div></div>`).join('') || '<div class="empty">No photos yet. Upload some or add by link.</div>'}</div>`;
}
async function saveGallery() {
  const items = G.filter(g => safeUrl(g.url)).map((g, i) => { const {sample, ...r} = g; return {...r, order: i + 1}; });
  for (const id of GDel) if (A.d.gallery.some(g => g.id === id)) await call('deleteGallery', {id});
  await call('saveMany', {kind: 'gallery', items});
  A.d.gallery = clone(items); A.d.flags.gallery = true; GDel.clear(); dirty.gallery = false; G = clone(items);
  toast('Gallery saved. It’s live on the website.'); render();
}

/* ---------- content ---------- */
function pages() {
  const s = PAGE_SCHEMA[A.sub] ? A.sub : 'home', sc = PAGE_SCHEMA[s];
  return `<div class="ph"><div><h1>Page content</h1><p class="sub">Text and photos on each page of the website.</p></div><a class="btn ghost sm" href="${sc.url}" target="_blank" rel="noopener">View page ↗</a></div>
    <div class="seg tabs2">${Object.entries(PAGE_SCHEMA).map(([k, v]) => `<button data-sub="${k}" aria-pressed="${k === s}">${esc(v.label)}</button>`).join('')}</div>
    ${groupsHTML(sc.groups, ['pages', s], C, 'content')}
    ${s === 'projects' ? '<p class="hint">Projects themselves are managed in the Projects tab.</p>' : s === 'gallery' ? '<p class="hint">Photos are managed in the Gallery tab.</p>' : s === 'quote' ? '<p class="hint">Prices and options are managed in Rates.</p>' : ''}`;
}
function site() { return `<div class="ph"><div><h1>Site settings</h1><p class="sub">Brand, contact details and shared sections, used on every page.</p></div></div>${groupsHTML(SITE_SCHEMA, [], C, 'content')}`; }
function pricing() {
  return `<div class="ph"><div><h1>Rates</h1><p class="sub">Used by the website calculator and for every new quotation.</p></div><a class="btn ghost sm" href="/quote" target="_blank" rel="noopener">Try the calculator ↗</a></div>
    <p class="hint" style="margin-top:-10px">Room and commercial prices are for the Essential finish; each finish multiplies them. Codes link layouts and services to rooms, so change them with care.</p>${groupsHTML(PRICING_SCHEMA, [], PR, 'pricing')}`;
}
function qsetup() { return `<div class="ph"><div><h1>Wording & rules</h1><p class="sub">Starting points for new quotations. You can still change each one.</p></div></div>${groupsHTML(QSETUP_SCHEMA, ['quoteDoc'], C, 'content')}`; }
function normPricing(p) {
  const n = clone(p);
  for (const k of ['finishes', 'scopes', 'rooms', 'homes', 'commercial', 'addons']) n[k] = (n[k] || []).map(x => ({...x, id: slug(x.id || x.name) || newId('x')}));
  return n;
}

/* ---------- actions ---------- */
async function call(action, p = {}) {
  try { return await api('admin', {action, ...p}); }
  catch (e) { if (e.status === 401) { A.me.admin = false; render(); } toast(e.message || 'Something went wrong'); throw e; }
}
function bind() {
  const app = $('app');
  app.addEventListener('click', async e => {
    const b = e.target.closest('button,[data-tab]'); if (!b) return;
    const d = b.dataset;
    if (A.me?.admin && await Q.click(b)) return;
    if (d.tab) { if (!await warnUnsaved()) return; resetDirty(); A.tab = d.tab; A.edit = null; render(); scrollTo(0, 0); return; }
    if (d.goto) { if (!await warnUnsaved()) return; resetDirty(); A.tab = 'pages'; A.sub = d.goto; render(); return; }
    if (d.lview !== undefined) { A.lview = d.lview; if (resetToken()) clearToken(); render(); return; }
    if (d.eye) { const i = $(d.eye), show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); return; }
    if (b.id === 'mtest') { b.disabled = true; toast('Sending…'); try { await call('testMail'); toast('Test email sent to ' + A.me.email + '.'); } catch {} finally { b.disabled = false; } return; }
    if (b.id === 'altest') { b.disabled = true; toast('Sending…'); try { const r = await call('testAlert'); A.d.alerts.log = {ok: true, at: Date.now()}; render(); toast('Test alert sent to ' + r.to + '.'); } catch {} finally { b.disabled = false; } return; }
    if (d.sub) { A.sub = d.sub; render(); return; }
    if (b.id === 'logout') { if (!await warnUnsaved()) return; await api('logout', {}).catch(() => {}); A.me.admin = false; A.tab = 'overview'; resetDirty(); render(); return; }
    // generic array editing
    if (d.add || d.del !== undefined || d.mv) {
      const root = d.add || d.root, obj = ROOTS[root](), path = JSON.parse(d.path), arr = get(obj, path) || [];
      if (d.add) { const f = findField(path); arr.push(f ? blank(f.fields) : {}); A.opened.add(root + JSON.stringify([...path, arr.length - 1])); }
      else if (d.del !== undefined) { if (!await ask('Remove this item?')) return; arr.splice(Number(d.del), 1); }
      else { const i = Number(d.i), j = i + Number(d.mv); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      set(obj, path, arr); markDirty(root); keepScroll(render); return;
    }
    if (d.pick) { const root = d.pick, path = JSON.parse(d.path); pick(!!d.cut, u => { set(ROOTS[root](), path, u); markDirty(root); keepScroll(render); }); return; }
    if (d.clear) { set(ROOTS[d.clear](), JSON.parse(d.path), ''); markDirty(d.clear); keepScroll(render); return; }
    if (d.save) {
      if (A.busy) return; A.busy = true; b.disabled = true;
      try {
        if (d.save === 'edit') await saveProject();
        else if (d.save === 'quote') await Q.save();
        else if (d.save === 'catalogue') { await Q.saveList(A.cat); dirty.catalogue = false; toast('List saved. You can pick from it in any quotation.'); render(); }
        else if (d.save === 'gallery') await saveGallery();
        else if (d.save === 'content') { await call('saveDoc', {kind: 'content', data: C}); A.d.content = clone(C); dirty.content = false; toast('Saved. The website shows it now.'); render(); }
        else if (d.save === 'pricing') { PR = normPricing(PR); await call('saveDoc', {kind: 'pricing', data: PR}); A.d.pricing = clone(PR); dirty.pricing = false; toast('Prices saved. New quotes use them now.'); render(); }
      } catch {} finally { A.busy = false; if (b.isConnected) b.disabled = false; }
      return;
    }
    if (d.discard) { if (!await ask('Discard your unsaved changes?')) return; if (d.discard === 'edit') { A.edit = null; A.editDirty = false; } else if (d.discard === 'quote') { A.q = null; A.qDirty = false; } else resetDirty(); render(); return; }
    // leads
    if (d.lf) { A.leadF = d.lf; render(); return; }
    if (d.toggle) { A.open[d.toggle] = !A.open[d.toggle]; keepScroll(render); return; }
    if (d.openlead) { A.tab = 'leads'; A.open[d.openlead] = true; render(); $('lead-' + d.openlead)?.scrollIntoView({block: 'center'}); return; }
    if (d.savemeta) { const id = d.savemeta, m = {...(A.d.meta[id] || {})}; app.querySelectorAll(`[data-meta="${CSS.escape(id)}"]`).forEach(i => m[i.dataset.k] = i.value); m.updatedAt = Date.now(); await call('saveMeta', {id, data: m}); A.d.meta[id] = m; toast('Lead updated.'); keepScroll(render); return; }
    if (d.dellead) { if (!await ask('Delete this lead permanently? This cannot be undone.')) return; await call('deleteLead', {id: d.dellead}); A.d.leads = A.d.leads.filter(l => l.id !== d.dellead); delete A.d.meta[d.dellead]; toast('Lead deleted.'); render(); return; }
    if (d.tocontact) { const l = A.d.leads.find(x => x.id === d.tocontact); A.tab = 'contacts'; render(); $('cedit').innerHTML = contactForm({name: l.name, phone: l.phone, email: l.email, city: l.city, type: 'Prospect', notes: [l.type, l.message].filter(Boolean).join('\n'), lead: l.id}); return; }
    if (b.id === 'csv') return csv();
    if (b.id === 'addlead') { $('addleadbox').innerHTML = `<form class="panel" id="lform2"><h3>Add a lead</h3><div class="grid">${[['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['city', 'City / area'], ['type', 'Project'], ['budget', 'Budget']].map(([k, l]) => `<div class="field half"><label>${l}</label><input name="${k}" ${k === 'name' || k === 'phone' ? 'required' : ''}></div>`).join('')}<div class="field half"><label>Source</label><select name="source"><option>Phone call</option><option>Walk-in</option><option>Instagram</option><option>Referral</option><option>Other</option></select></div><div class="field"><label>Message</label><textarea name="message" rows="2"></textarea></div></div><div class="row"><button class="btn sm">Add lead</button><button type="button" class="btn sm ghost" onclick="this.closest('form').remove()">Cancel</button></div></form>`; return; }
    // contacts
    if (d.editcontact !== undefined) { $('cedit').innerHTML = contactForm(A.d.contacts.find(c => c.id === d.editcontact) || {}); $('cedit').scrollIntoView({block: 'start'}); return; }
    if (b.id === 'ccancel') { $('cedit').innerHTML = ''; return; }
    if (d.delcontact) { if (!await ask('Delete this contact?')) return; await call('deleteContact', {id: d.delcontact}); A.d.contacts = A.d.contacts.filter(c => c.id !== d.delcontact); render(); return; }
    // projects
    if (b.id === 'newproj') return openProject(null);
    if (d.editproj) return openProject(d.editproj);
    if (b.id === 'pback') { if (A.editDirty && !await ask('Leave without saving this project?')) return; A.edit = null; A.editDirty = false; render(); return; }
    if (b.id === 'impproj') { const items = SAMPLE_PROJECTS.map(p => clone(p)); await call('saveMany', {kind: 'projects', items}); A.d.projects = items; A.d.flags.projects = true; toast('Samples imported. Edit or delete them as you like.'); render(); return; }
    if (b.id === 'clearproj') { if (!await ask('Remove all sample projects from the website? The projects page will be empty until you add one.')) return; await call('saveMany', {kind: 'projects', items: []}); A.d.flags.projects = true; toast('Samples removed.'); render(); return; }
    if (d.pmv) { const L = plist(), i = Number(d.i), j = i + Number(d.pmv); [L[i], L[j]] = [L[j], L[i]]; L.forEach((p, k) => p.order = k + 1); await call('saveMany', {kind: 'projects', items: L}); A.d.projects = L; render(); return; }
    if (d.feat || d.pub) { const p = A.d.projects.find(x => x.id === (d.feat || d.pub)); if (d.feat) p.featured = !p.featured; else p.published = p.published === false; await call('saveProject', {id: p.id, data: p}); toast(d.feat ? (p.featured ? 'Featured on the home page.' : 'Removed from the home page.') : (p.published === false ? 'Hidden from the website.' : 'Shown on the website.')); render(); return; }
    if (d.delproj) { const p = A.d.projects.find(x => x.id === d.delproj); if (!await ask(`Delete “${p?.title || 'this project'}” and its gallery from the website? This cannot be undone.`)) return; await call('deleteProject', {id: d.delproj}); A.d.projects = A.d.projects.filter(x => x.id !== d.delproj); toast('Project deleted.'); render(); return; }
    // project gallery
    if (d.gmv || d.gdel !== undefined || d.gcover !== undefined) {
      const g = A.edit.gallery;
      if (d.gmv) { const i = Number(d.i), j = i + Number(d.gmv); [g[i], g[j]] = [g[j], g[i]]; }
      else if (d.gdel !== undefined) { const [r] = g.splice(Number(d.gdel), 1); if (A.edit.cover === r?.url) A.edit.cover = g[0]?.url || ''; }
      else A.edit.cover = g[Number(d.gcover)].url;
      markDirty('edit'); keepScroll(render); return;
    }
    if (b.id === 'pgurl' || b.id === 'gurl') { const s = await askLinks(); if (!s) return; const urls = s.split(/\s+/).filter(u => safeUrl(u)); if (!urls.length) return toast('Links must start with https://'); if (b.id === 'pgurl') { urls.forEach(url => A.edit.gallery.push({url, caption: ''})); if (!A.edit.cover) A.edit.cover = urls[0]; markDirty('edit'); } else { urls.forEach(url => G.unshift({id: newId('g'), url, caption: '', category: A.gcat || 'Living', published: true})); markDirty('gallery'); } render(); return; }
    if (b.id === 'pglib') { pick(false, url => { A.edit.gallery.push({url, caption: ''}); if (!A.edit.cover) A.edit.cover = url; markDirty('edit'); keepScroll(render); }); return; }
    // site gallery
    if (d.gf) { gfilter = d.gf; render(); return; }
    if (d.gm) { const i = Number(d.i), j = i + Number(d.gm); [G[i], G[j]] = [G[j], G[i]]; markDirty('gallery'); keepScroll(render); return; }
    if (d.gp !== undefined) { const g = G[Number(d.gp)]; g.published = g.published === false; markDirty('gallery'); keepScroll(render); return; }
    if (d.gx !== undefined) { if (!await ask('Remove this photo from the gallery?')) return; const [r] = G.splice(Number(d.gx), 1); if (r) GDel.add(r.id); markDirty('gallery'); keepScroll(render); return; }
    if (b.id === 'gclear') { if (!await ask('Remove all sample photos? Save to apply.')) return; G = []; markDirty('gallery'); render(); return; }
  });
  app.addEventListener('toggle', e => { const k = e.target.dataset?.key; if (k) A.opened[e.target.open ? 'add' : 'delete'](k); }, true);
  app.addEventListener('input', e => {
    const t = e.target, d = t.dataset;
    if (d.root && d.path && t.type !== 'file') {
      const path = JSON.parse(d.path); let v = t.value;
      if (d.num) v = t.value === '' ? '' : Number(t.value);
      if (d.lines === 'arr') v = t.value.split('\n').map(s => s.trim()).filter(Boolean);
      if (d.map) { v = {}; t.value.split(',').forEach(x => { const [k, n] = x.split(':').map(s => s.trim()); if (k && Number(n) > 0) v[slug(k)] = Math.round(Number(n)); }); }
      set(ROOTS[d.root](), path, v); markDirty(d.root);
      if (t.type === 'url') { const th = t.closest('.imgf')?.querySelector('.thumb'); if (th) th.innerHTML = safeUrl(v) ? `<img src="${esc(v)}" alt="">` : '<span>No photo</span>'; }
    }
    if (A.me?.admin) Q.input(t);
    if (d.flag && A.edit) { A.edit[d.flag] = t.checked; markDirty('edit'); }
    if (d.g !== undefined) { G[Number(d.g)][d.k] = t.value; markDirty('gallery'); }
    if (t.id === 'lq') { A.leadQ = t.value; const pos = t.selectionStart; render(); const n = $('lq'); n.focus(); n.setSelectionRange(pos, pos); }
    if (t.id === 'gcat') A.gcat = t.value;
  });
  app.addEventListener('change', async e => {
    const t = e.target;
    if (t.dataset.flag && A.edit) { A.edit[t.dataset.flag] = t.checked; markDirty('edit'); }
    if (t.id === 'gcat') A.gcat = t.value;
    if (t.type !== 'file' || !t.files?.length) return;
    const files = [...t.files]; t.value = '';
    if (t.dataset.up) { const root = t.dataset.up, path = JSON.parse(t.dataset.path); try { toast('Uploading…'); const url = await upload(files[0]); set(ROOTS[root](), path, url); markDirty(root); toast('Uploaded. Remember to save.'); keepScroll(render); } catch (er) { toast(er.message); } return; }
    if (t.id === 'pgup') { const ed = A.edit; const n = await uploadMany(files, url => { ed.gallery.push({url, caption: ''}); if (!ed.cover) ed.cover = url; }); if (n) { markDirty('edit'); toast(`${n} photo${n > 1 ? 's' : ''} added. Save the project to publish.`); keepScroll(render); } return; }
    if (t.id === 'gup') { const cat = A.gcat || 'Living'; const n = await uploadMany(files, url => G.unshift({id: newId('g'), url, caption: '', category: cat, published: true})); if (n) { markDirty('gallery'); toast(`${n} photo${n > 1 ? 's' : ''} added. Save to publish.`); render(); } }
  });
  app.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, fd = Object.fromEntries(new FormData(f));
    if (f.id === 'cform') { const id = fd.id || newId('c'); const {id: _, ...data} = fd; data.updatedAt = Date.now(); await call('saveContact', {id, data}); const i = A.d.contacts.findIndex(c => c.id === id); if (i >= 0) A.d.contacts[i] = {id, ...data}; else A.d.contacts.push({id, ...data}); toast('Contact saved.'); render(); }
    if (f.id === 'lform2') { const r = await call('addLead', {item: {...fd, kind: 'enquiry'}}); A.d.leads.push({...fd, id: r.id, kind: 'enquiry', createdAt: Date.now()}); toast('Lead added.'); render(); }
  });
  addEventListener('beforeunload', e => { if (unsaved()) { e.preventDefault(); e.returnValue = ''; } });
}
function findField(path) {
  const keys = path.filter(k => typeof k === 'string'), last = keys[keys.length - 1];
  const all = [...Object.values(PAGE_SCHEMA).flatMap(s => s.groups), ...SITE_SCHEMA, ...PRICING_SCHEMA, ...QSETUP_SCHEMA].flatMap(g => g[1]);
  return [...all, WORK].find(f => f.type === 'array' && f.key === last);
}
const blank = fields => Object.fromEntries(fields.map(f => [f.key, f.type === 'number' ? 0 : f.type === 'roommap' ? {} : f.type === 'select' ? ((typeof f.options === 'function' ? f.options() : f.options)[0]?.[0] || '') : '']));
function keepScroll(fn) { const y = scrollY; fn(); scrollTo(0, y); }
function resetDirty() { C = mergeContent(A.d.content); PR = mergeDeep(DEF_PRICING, A.d.pricing); fillWork(PR); G = clone(gSample() ? SAMPLE_GALLERY : [...A.d.gallery].sort(byOrder)); GDel.clear(); A.cat = clone(A.d.catalogue || VQ.listFromRates(PR)); dirty = {content: false, pricing: false, gallery: false, catalogue: false}; A.edit = null; A.editDirty = false; A.q = null; A.qDirty = false; }
// Rates saved before quotations existed have no breakdown yet; start them from the defaults.
function fillWork(p) { for (const k of ['rooms', 'commercial']) for (const x of p[k]) x.work ??= clone(DEF_PRICING[k].find(d => d.id === x.id)?.work || []); }

async function boot() {
  try { A.me = await api('admin', {action: 'me'}); } catch { A.me = {admin: false, offline: true}; }
  C = C || clone(DEF_CONTENT);
  if (A.me.admin) {
    try { A.d = await call('all'); } catch { return; }
    A.d.flags = A.d.flags || {}; A.d.quotes ||= [];
    document.body.classList.remove('lg');
    resetDirty();
  }
  render();
}
const Q = VAdminQuotes({A, call, render, keepScroll, markDirty, ask, dialog, fieldHTML, prices: () => PR, content: () => C});
bind();
addEventListener('hashchange', () => { if (resetToken()) render(); });
boot();
}
