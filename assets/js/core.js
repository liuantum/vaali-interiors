/* Vaali Interiors — shared data, defaults and layout */
{
const U = (id, w = 1600) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&q=78&w=' + w;
const IMG = {
  heroBed: U('1766733041960-0de62f403e7b'), living1: U('1600210492493-0946911123ea'), living2: U('1583847268964-b28dc8f51f92'), living3: U('1560448204-e02f11c3d0e2'),
  living4: U('1502672260266-1c1ef2d93688'), living5: U('1522708323590-d24dbb6b0267'), living6: U('1616047006789-b7af5afb8c20'), chairYellow: U('1586023492125-27b2c045efd7'),
  bed1: U('1616594039964-ae9021a400a0'), bed2: U('1615529162924-f8605388461d'), bed3: U('1560185893-a55cbc8c57e8'), bed4: U('1595526051245-4506e0005bd0'),
  kit1: U('1600684388091-627109f3cd60'), kit2: U('1758565811145-619f5e20f196'), kit3: U('1484154218962-a197022b5858'), kit4: U('1610276173132-c47d148ab626'), kit5: U('1535230387253-9cd5be991a86'),
  din1: U('1617806118233-18e1de247200'), din2: U('1604578762246-41134e37f9cc'), din3: U('1505409628601-edc9af17fda6'), din4: U('1616486338812-3dadae4b4ace'), din5: U('1617098709804-705581f844eb'),
  off1: U('1565791380713-1756b9a05343'), off2: U('1613575831056-0acd5da8f085'), off3: U('1585128833500-ec98262cb4f5')
};
const CUT = {chair: '/assets/img/cutouts/chair-ring.webp', armchair: '/assets/img/cutouts/armchair-leather.webp', plant: '/assets/img/cutouts/plant-zz.webp', monstera: '/assets/img/cutouts/plant-monstera.webp'};

const DEF_CONTENT = {
  brand: 'VAALI', brandSub: 'INTERIORS', logo: '',
  phone: '+91 90000 00000', whatsapp: '+91 90000 00000', email: 'hello@vaaliinteriors.com',
  address: 'Studio address, City, State', hours: 'Mon to Sat, 10 am to 7 pm', mapLink: '',
  instagram: '', facebook: '', youtube: '', pinterest: '',
  footerTitle1: 'Let’s shape a space', footerTitle2: 'you’ll love coming home to.',
  seoDescription: 'Vaali Interiors designs and builds calm, warm homes and workspaces, with an instant online quote.',
  stats: [],
  process: [
    {name: 'Meet', text: 'A free call or site visit to understand your space, needs and budget.'},
    {name: 'Design', text: 'Layouts, moodboards and 3D views, revised with you until it feels right.'},
    {name: 'Quote', text: 'An itemised quotation with materials, finishes and timeline fixed.'},
    {name: 'Build', text: 'Our own team manufactures and installs, with weekly progress updates.'},
    {name: 'Move in', text: 'Deep clean, styling and a walkthrough before we hand over the keys.'}
  ],
  materials: [
    {name: 'Walnut', text: 'Warm veneers', tx: 'walnut'}, {name: 'Travertine', text: 'Soft stone', tx: 'trav'},
    {name: 'Terrazzo', text: 'Playful floors', tx: 'terr'}, {name: 'Fluted glass', text: 'Light, not views', tx: 'glass'},
    {name: 'Linen', text: 'Breathable fabric', tx: 'linen'}, {name: 'Brushed brass', text: 'Quiet accents', tx: 'brass'}
  ],
  testimonials: [],
  faqs: [
    {q: 'How accurate is the instant quote?', a: 'It uses our typical rates for the rooms, finish and scope you pick, so it is a good starting budget. Your final quotation follows a site visit and measurements.'},
    {q: 'How long does a full home take?', a: 'Most apartments take 8 to 14 weeks from final design to handover, depending on size, finishes and site readiness.'},
    {q: 'Do you work with my existing furniture?', a: 'Yes. We plan around pieces you love and suggest what to refresh, reupholster or replace.'},
    {q: 'Is design available without execution?', a: 'Yes. Our design-only package gives you layouts, 3D views and drawings you can build with any contractor.'}
  ],
  pages: {
    home: {
      heroLabel: 'Interior design & turnkey studio', heroTitle1: 'Spaces that feel', heroTitle2: 'unmistakably yours.',
      heroText: 'Vaali Interiors designs and builds homes and workspaces that are calm, warm and made to last, from the first sketch to the final cushion.',
      heroImage: IMG.heroBed, heroCutout: CUT.chair, heroChips: ['Full home interiors', 'Modular kitchens', 'Turnkey execution'],
      cardValue: '2 min', cardLabel: 'to an itemised estimate',
      introTitle1: 'Designed around', introTitle2: 'the way you live',
      introText: 'We start with how you move through a day: where the light falls in the morning, where everyone gathers at night, what needs a place to hide. Then we shape materials, colour and storage around it, and our own team builds it.',
      introImage1: IMG.living1, introImage2: IMG.bed1, introImage3: IMG.chairYellow,
      servicesTitle1: 'Everything a space needs,', servicesTitle2: 'in one studio',
      projectsTitle1: 'Rooms we’ve', projectsTitle2: 'shaped',
      galleryTitle1: 'A closer look at', galleryTitle2: 'the details',
      ctaTitle1: 'Know your budget', ctaTitle2: 'in two minutes', ctaText: 'Pick your rooms, finish and scope and get an itemised estimate instantly. Save it and we’ll call you back.'
    },
    about: {
      title1: 'A studio for', title2: 'calm, lasting homes', intro: 'Vaali Interiors is an interior design and build studio. We plan, design and make every space ourselves, so what you approve is exactly what you get.',
      image: IMG.living2, storyTitle1: 'Our', storyTitle2: 'story',
      story: 'Vaali began with a simple belief: a well-designed home should feel easy to live in, not just good to look at. Today our designers, carpenters and site team work together under one roof, from the first measurement to the last styling touch.',
      story2: 'Add your studio’s own story here from the admin: when you started, who you are and what you care about.',
      image2: IMG.din2,
      values: [
        {name: 'Honest pricing', text: 'Itemised quotes, no hidden costs, and a clear schedule of payments.'},
        {name: 'Made to last', text: 'Durable materials and hardware chosen for daily family life.'},
        {name: 'One team', text: 'Design and execution together, with one point of contact.'},
        {name: 'Calm process', text: 'Weekly updates and a site plan you can always see.'}
      ],
      team: []
    },
    services: {
      title1: 'Services for', title2: 'every room', intro: 'From a single wardrobe to a full villa, choose design only, design with furnishing, or a complete turnkey project.',
      items: [
        {name: 'Full home interiors', text: 'Complete design and execution for apartments and villas, from layout to styling.', image: IMG.living1, quote: 'home', includes: 'Space planning and 3D views\nWoodwork, wardrobes and storage\nFalse ceiling, lighting and paint\nFurniture, decor and styling'},
        {name: 'Modular kitchens', text: 'Ergonomic layouts, durable finishes and storage planned around how you cook.', image: IMG.kit1, quote: 'kitchen', includes: 'L, U, parallel and island layouts\nMoisture-resistant carcass\nSoft-close hardware and accessories\nCountertops and appliances'},
        {name: 'Wardrobes & storage', text: 'Made-to-measure wardrobes, lofts and walk-ins that keep every room clear.', image: IMG.bed2, quote: 'master', includes: 'Sliding and hinged wardrobes\nWalk-in closets\nLofts and overhead storage\nInternal organisers'},
        {name: 'Bedrooms & living', text: 'Restful bedrooms and living rooms with soft lighting and tactile materials.', image: IMG.heroBed, quote: 'living', includes: 'Headboards and wall panelling\nTV units and display\nCustom beds and side tables\nCurtains and soft furnishing'},
        {name: 'Offices & commercial', text: 'Workspaces, studios, cafés and showrooms that work hard and look calm.', image: IMG.off1, quote: 'commercial', includes: 'Workstations and cabins\nReception and display areas\nAcoustic and lighting design\nBranding in the space'},
        {name: 'Design consultation', text: 'Layouts, 3D views and a material palette you can build with any contractor.', image: IMG.din1, quote: 'design', includes: 'Site measurement\nFurniture layout drawings\n3D renders of key rooms\nMaterial and finish board'}
      ]
    },
    projects: {title1: 'Selected', title2: 'projects', intro: 'Homes and workspaces we have designed and built. Tap a project to see its full gallery.'},
    gallery: {title1: 'The', title2: 'gallery', intro: 'Rooms, details and finishes from our work. Tap any photo to see it larger.'},
    quote: {title1: 'Instant', title2: 'quotation', intro: 'Choose your space, rooms and finish. The estimate updates as you go, and you can save it so our team calls you back.'},
    contact: {title1: 'Tell us about', title2: 'your space', intro: 'Share a few details and we will get back to you within one working day to plan a call or site visit.'}
  }
};

const DEF_PRICING = {
  rangePct: 10, gstPct: 18,
  finishes: [
    {id: 'essential', name: 'Essential', mult: 1, note: 'Quality laminates, soft-close hardware'},
    {id: 'premium', name: 'Premium', mult: 1.45, note: 'Veneers, acrylics, branded fittings'},
    {id: 'luxury', name: 'Luxury', mult: 2.1, note: 'Natural stone, lacquer, designer lighting'}
  ],
  scopes: [
    {id: 'design', name: 'Design only', type: 'sqft', rate: 150, note: 'Layouts, 3D views, drawings'},
    {id: 'furnish', name: 'Design + furnishing', type: 'mult', rate: 1, note: 'Woodwork, furniture, decor'},
    {id: 'turnkey', name: 'Turnkey', type: 'mult', rate: 1.3, note: 'Everything, including civil and electrical'}
  ],
  rooms: [
    {id: 'living', name: 'Living room', base: 150000, size: 250}, {id: 'kitchen', name: 'Modular kitchen', base: 180000, size: 110},
    {id: 'dining', name: 'Dining', base: 60000, size: 120}, {id: 'master', name: 'Master bedroom', base: 140000, size: 180},
    {id: 'bedroom', name: 'Bedroom', base: 110000, size: 140}, {id: 'kids', name: 'Kids room', base: 120000, size: 130},
    {id: 'bath', name: 'Bathroom', base: 60000, size: 50}, {id: 'pooja', name: 'Pooja unit', base: 45000, size: 20},
    {id: 'study', name: 'Study', base: 70000, size: 100}, {id: 'foyer', name: 'Foyer & shoe rack', base: 40000, size: 40},
    {id: 'balcony', name: 'Balcony', base: 35000, size: 60}
  ],
  homes: [
    {id: '1bhk', name: '1 BHK', area: 600, rooms: {living: 1, kitchen: 1, master: 1, bath: 1, foyer: 1}},
    {id: '2bhk', name: '2 BHK', area: 1000, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 1, bath: 2, foyer: 1}},
    {id: '3bhk', name: '3 BHK', area: 1450, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 1, kids: 1, bath: 3, pooja: 1, foyer: 1}},
    {id: '4bhk', name: '4 BHK', area: 2000, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 2, kids: 1, bath: 4, pooja: 1, study: 1, foyer: 1, balcony: 1}},
    {id: 'villa', name: 'Villa', area: 3200, rooms: {living: 2, kitchen: 1, dining: 1, master: 1, bedroom: 3, kids: 1, bath: 5, pooja: 1, study: 1, foyer: 1, balcony: 2}}
  ],
  commercial: [{id: 'office', name: 'Office', rate: 1600}, {id: 'retail', name: 'Retail / showroom', rate: 2000}, {id: 'cafe', name: 'Café / restaurant', rate: 2400}, {id: 'clinic', name: 'Clinic / salon', rate: 1900}],
  addons: [
    {id: 'ceiling', name: 'False ceiling & cove lights', type: 'sqft', rate: 120}, {id: 'paint', name: 'Painting & wall finishes', type: 'sqft', rate: 45},
    {id: 'electric', name: 'Electrical & lighting', type: 'sqft', rate: 85}, {id: 'smart', name: 'Smart home automation', type: 'flat', rate: 120000},
    {id: 'decor', name: 'Decor & soft furnishing', type: 'flat', rate: 90000}, {id: 'appliances', name: 'Kitchen appliances', type: 'flat', rate: 180000}
  ],
  weeksBase: 5, weeksPerLakh: 0.25
};

const g = (url, caption) => ({url, caption});
const SAMPLE_PROJECTS = [
  {id: 'sample-living', title: 'Warm 3 BHK apartment', category: 'Residential', area: 1450, scope: 'Turnkey, full home', summary: 'A calm family home in soft neutrals, walnut and linen, with a low sofa by the window.', story: 'Sample project. Replace it from the admin with your own: add the brief, what you changed and how the family uses the home now.', cover: IMG.living2, gallery: [g(IMG.living2, 'Living room'), g(IMG.living3, 'Lounge corner'), g(IMG.din3, 'Dining nook'), g(IMG.bed2, 'Guest bedroom')], featured: true},
  {id: 'sample-bedroom', title: 'Arched master suite', category: 'Bedroom', area: 220, scope: 'Bedroom and wardrobe', summary: 'Lit arch niches, an upholstered bed and fluted wood panelling.', story: 'Sample project. Replace it from the admin with your own project story.', cover: IMG.heroBed, gallery: [g(IMG.heroBed, 'Arched headboard wall'), g(IMG.bed1, 'Upholstered bed'), g(IMG.bed3, 'Bedside detail'), g(IMG.bed4, 'Linen layers')], featured: true},
  {id: 'sample-kitchen', title: 'Matte black kitchen', category: 'Kitchen', area: 140, scope: 'Modular kitchen', summary: 'Handleless matte cabinets, warm oak floors and plenty of daylight.', story: 'Sample project. Replace it from the admin with your own project story.', cover: IMG.kit1, gallery: [g(IMG.kit1, 'Handleless run'), g(IMG.kit2, 'Island and stools'), g(IMG.kit3, 'Tall units'), g(IMG.kit5, 'Clean cupboards')], featured: true},
  {id: 'sample-dining', title: 'Emerald dining room', category: 'Living', area: 180, scope: 'Design + furnishing', summary: 'Velvet chairs, a round mirror and a sculptural pendant.', story: 'Sample project. Replace it from the admin with your own project story.', cover: IMG.din1, gallery: [g(IMG.din1, 'Dining room'), g(IMG.din2, 'Table setting'), g(IMG.din4, 'Round table'), g(IMG.din5, 'Breakfast corner')]},
  {id: 'sample-office', title: 'Sunlit studio office', category: 'Office', area: 900, scope: 'Commercial fit-out', summary: 'A quiet workspace with timber tables and soft natural light.', story: 'Sample project. Replace it from the admin with your own project story.', cover: IMG.off1, gallery: [g(IMG.off1, 'Studio table'), g(IMG.off2, 'Home office'), g(IMG.off3, 'Desk detail')]},
  {id: 'sample-villa', title: 'Garden-view villa', category: 'Villa', area: 3200, scope: 'Turnkey, full villa', summary: 'Generous living spaces opening to the garden, in warm timber and stone.', story: 'Sample project. Replace it from the admin with your own project story.', cover: IMG.living1, gallery: [g(IMG.living1, 'Double-height living'), g(IMG.living6, 'Family lounge'), g(IMG.living4, 'Reading corner'), g(IMG.kit4, 'Pantry')]}
].map((p, i) => ({...p, location: 'Sample location', year: '2026', order: i + 1, published: true, sample: true}));
const SAMPLE_GALLERY = [
  [IMG.living2, 'Living room', 'Living'], [IMG.heroBed, 'Arched bedroom wall', 'Bedroom'], [IMG.kit2, 'Island kitchen', 'Kitchen'], [IMG.din1, 'Emerald dining', 'Dining'],
  [IMG.living3, 'Neutral lounge', 'Living'], [IMG.bed1, 'Upholstered bed', 'Bedroom'], [IMG.kit1, 'Matte black kitchen', 'Kitchen'], [IMG.off1, 'Studio workspace', 'Office'],
  [IMG.chairYellow, 'Accent chair', 'Details'], [IMG.din3, 'Dining set', 'Dining'], [IMG.living5, 'Tidy living room', 'Living'], [IMG.bed2, 'Timber bed', 'Bedroom'],
  [IMG.kit3, 'Tall units', 'Kitchen'], [IMG.off2, 'Home office', 'Office'], [IMG.living6, 'Leather sectional', 'Living'], [IMG.din2, 'Wooden dining', 'Dining']
].map(([url, caption, category], i) => ({id: 'sg' + i, url, caption, category, order: i + 1, published: true, sample: true}));

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const safeUrl = u => (typeof u === 'string' && (/^https:\/\//.test(u) || /^\/(assets|api)\//.test(u))) ? u : '';
const inr = v => '₹' + Math.round(v).toLocaleString('en-IN');
const lakh = v => v >= 1e7 ? '₹' + (v / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : v >= 1e5 ? '₹' + (v / 1e5).toFixed(1).replace(/\.0$/, '') + ' L' : inr(v);
const digits = s => String(s || '').replace(/\D/g, '');
const tc = x => String(x || '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
function mergeDeep(def, v) {
  if (!isObj(v)) return structuredClone(def);
  const o = structuredClone(def);
  for (const k in v) {
    if (v[k] === undefined || v[k] === null) continue;
    if (isObj(def?.[k]) && isObj(v[k])) o[k] = mergeDeep(def[k], v[k]);
    else if (isObj(def?.[k]) && !isObj(v[k])) continue;
    else o[k] = v[k];
  }
  return o;
}
const fmtDate = ts => { if (!ts) return ''; const d = new Date(ts); return d.toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'}) + ', ' + d.toLocaleTimeString('en-IN', {hour: 'numeric', minute: '2-digit'}); };
const newId = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const $ = id => document.getElementById(id);

/* ---------- quote engine ---------- */
function calcQuote(q, pr) {
  const fin = pr.finishes.find(f => f.id === q.finish) || pr.finishes[0] || {mult: 1, name: ''};
  const scope = pr.scopes.find(s => s.id === q.scope) || pr.scopes[1] || {type: 'mult', rate: 1, name: ''};
  const lines = [];
  let area = Number(q.area) || 0;
  if (q.mode === 'commercial') {
    const c = pr.commercial.find(c => c.id === q.ctype) || pr.commercial[0];
    if (c && scope.type !== 'sqft') lines.push({name: c.name + ' fit-out, ' + area.toLocaleString('en-IN') + ' sq ft', amt: area * c.rate * fin.mult});
  } else {
    for (const r of pr.rooms) {
      const qty = q.rooms?.[r.id] || 0;
      if (qty > 0 && scope.type !== 'sqft') lines.push({name: r.name + (qty > 1 ? ' × ' + qty : ''), amt: r.base * qty * fin.mult});
    }
    if (q.mode === 'rooms' && !q.areaTouched) area = pr.rooms.reduce((s, r) => s + (q.rooms?.[r.id] || 0) * r.size, 0);
  }
  if (scope.type === 'sqft') lines.push({name: 'Design fee, ' + area.toLocaleString('en-IN') + ' sq ft', amt: area * scope.rate});
  else if (scope.rate !== 1) for (const l of lines) l.amt *= scope.rate;
  if (scope.type !== 'sqft') for (const a of pr.addons) if (q.addons?.includes(a.id)) lines.push({name: a.name, amt: a.type === 'sqft' ? area * a.rate : a.rate * (a.id === 'decor' ? fin.mult : 1)});
  const total = lines.reduce((s, l) => s + l.amt, 0);
  const r = (Number(pr.rangePct) || 0) / 100;
  const weeks = Math.max(3, Math.round((Number(pr.weeksBase) || 5) + total / 1e5 * (Number(pr.weeksPerLakh) || 0)));
  return {lines: lines.sort((a, b) => b.amt - a.amt), total, low: total * (1 - r), high: total * (1 + r), area, weeks, finish: fin.name, scope: scope.name, gst: Number(pr.gstPct) || 0};
}

/* ---------- data ---------- */
const S = {content: structuredClone(DEF_CONTENT), pricing: structuredClone(DEF_PRICING), projects: SAMPLE_PROJECTS, gallery: SAMPLE_GALLERY, loaded: false, storage: false};
const subs = [];
const onData = f => { subs.push(f); if (S.loaded) f(); };
async function api(path, data) {
  const opt = data === undefined ? {credentials: 'same-origin'} : {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data), credentials: 'same-origin'};
  const r = await fetch('/api/' + path, opt);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'Request failed'), {status: r.status});
  return j;
}
const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999);
function applySite(s) {
  S.storage = !!s?.configured;
  S.content = mergeDeep(DEF_CONTENT, s?.content);
  S.pricing = mergeDeep(DEF_PRICING, s?.pricing);
  S.projects = (s?.projectsSaved ? s.projects : SAMPLE_PROJECTS).filter(p => p.published !== false).sort(byOrder);
  S.gallery = (s?.gallerySaved ? s.gallery : SAMPLE_GALLERY).filter(p => p.published !== false).sort(byOrder);
}
async function load() {
  try { applySite(await api('site')); } catch { applySite(null); }
  S.loaded = true; subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
}
async function saveLead(item) { await api('lead', item); }

/* ---------- layout ---------- */
const PAGES = [['/', 'Home'], ['/about', 'Studio'], ['/services', 'Services'], ['/projects', 'Projects'], ['/gallery', 'Gallery'], ['/contact', 'Contact']];
const bn = () => (tc(S.content.brand || 'Vaali') + ' ' + tc(S.content.brandSub || '')).trim();
const waLink = text => { let n = digits(S.content.whatsapp || S.content.phone); if (n.length === 10) n = '91' + n; return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : ''; };
function renderChrome() {
  const c = S.content, page = document.body.dataset.page;
  const cur = {home: '/', about: '/about', services: '/services', projects: '/projects', project: '/projects', gallery: '/gallery', contact: '/contact'}[page];
  const logo = safeUrl(c.logo) ? `<img src="${esc(c.logo)}" alt="${esc(bn())}">` : `<span>${esc(c.brand || 'VAALI')}</span><small>${esc(c.brandSub || '')}</small>`;
  $('nav').innerHTML = `<div class="wrap"><a class="logo" href="/" aria-label="${esc(bn())} home">${logo}</a>
    <nav class="links" id="links" aria-label="Main">${PAGES.map(([h, l]) => `<a href="${h}" ${h === cur ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    <div class="cta">${themeBtn()}<a class="btn sm ghost hide-sm" href="/contact">Book a visit</a><a class="btn sm hide-xs" href="/quote">Instant quote</a>
    <button class="round burger" id="burger" aria-label="Menu" aria-expanded="false"><svg width="18" height="12" viewBox="0 0 18 12"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" stroke-width="1.6"/></svg></button></div></div>`;
  $('burger').onclick = () => { const l = $('links'), o = !l.classList.contains('open'); l.classList.toggle('open', o); $('burger').setAttribute('aria-expanded', o); };
  const tel = digits(c.phone);
  const soc = [['Instagram', c.instagram], ['Facebook', c.facebook], ['YouTube', c.youtube], ['Pinterest', c.pinterest]].filter(s => safeUrl(s[1]));
  $('footer').innerHTML = `<div class="wrap">
    <h2 class="bigline">${esc(c.footerTitle1)} <em>${esc(c.footerTitle2)}</em></h2>
    <div class="actions"><a class="btn" href="/quote">Get an instant quote <span class="dot">→</span></a><a class="btn ghost" href="/contact">Book a site visit</a></div>
    <div class="fcols">
      <div><h4>Explore</h4>${PAGES.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="/quote">Instant quote</a></div>
      <div><h4>Services</h4>${(c.pages.services.items || []).slice(0, 6).map(s => `<a href="/services#${esc(slug(s.name))}">${esc(s.name)}</a>`).join('')}</div>
      <div><h4>Contact</h4>${tel ? `<a href="tel:+${tel}">${esc(c.phone)}</a>` : ''}${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}<span>${esc(c.address)}</span><span>${esc(c.hours)}</span></div>
      ${soc.length ? `<div><h4>Follow</h4>${soc.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div>` : ''}
    </div>
    <div class="wordmark" aria-hidden="true">${esc(c.brand || 'VAALI')}</div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${esc(bn())}. All rights reserved.</span><span>Photos: Unsplash · <a href="/admin">Admin</a></span></div></div>`;
  const wa = waLink(`Hi ${bn()}, I'd like to talk about my space.`);
  bottomNav(c, tel, wa, page);
  const w = $('wa');
  if (w) { w.hidden = !wa; if (wa) w.href = wa; }
  const t = document.body.dataset.title;
  document.title = (t ? t + ' · ' : '') + bn();
  document.querySelector('meta[name=description]')?.setAttribute('content', c.seoDescription || '');
}
/* ---------- theme ---------- */
const getTheme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('vaali-theme', t); } catch {}
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#121010' : '#FAF6F0');
  document.querySelectorAll('.theme').forEach(b => b.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
}
const SUN = '<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const MOON = '<svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
const themeBtn = () => `<button class="round theme" type="button" aria-label="${getTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}">${SUN}${MOON}</button>`;
document.addEventListener('click', e => { if (e.target.closest('.theme')) setTheme(getTheme() === 'dark' ? 'light' : 'dark'); });
setTheme(getTheme());

/* ---------- phone bottom bar ---------- */
const IC = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
  call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a3 3 0 0 1-3 3A15.5 15.5 0 0 1 2 6.5a3 3 0 0 1 3-3z"/></svg>',
  quote: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 11.5h2M13.5 11.5h2M8.5 15.5h2M13.5 15.5h2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="7" height="9" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/><rect x="3.5" y="15.5" width="7" height="5" rx="2"/></svg>'
};
function bottomNav(c, tel, wa, page) {
  let b = $('bnav');
  if (!b) { b = document.createElement('nav'); b.id = 'bnav'; b.className = 'bnav'; b.setAttribute('aria-label', 'Quick actions'); document.body.append(b); }
  const map = safeUrl(c.mapLink) || (c.address ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address) : '/contact');
  const ext = h => /^https:/.test(h) ? 'target="_blank" rel="noopener"' : '';
  const telH = tel ? 'tel:+' + (tel.length === 10 ? '91' + tel : tel) : '/contact';
  const cur = p => page === p || (p === 'projects' && page === 'project') ? 'aria-current="page"' : '';
  b.innerHTML = `<a href="${esc(map)}" ${ext(map)}>${IC.pin}<span>Location</span></a>
    <a href="${esc(telH)}">${IC.call}<span>Call</span></a>
    <a class="q" href="/quote" ${cur('quote')}><span class="ic">${IC.quote}</span><span>Quote</span></a>
    <a class="wa-i" href="${esc(wa || '/contact')}" ${ext(wa)}>${IC.wa}<span>WhatsApp</span></a>
    <a href="/projects" ${cur('projects')}>${IC.grid}<span>Projects</span></a>`;
}
const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- effects ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
function reveal() { document.querySelectorAll('.rv:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function tilt(root = document) {
  if (reduce || matchMedia('(hover: none)').matches) return;
  root.querySelectorAll('.tilt:not([data-t])').forEach(el => {
    el.dataset.t = 1;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}
function parallax(stage) {
  if (!stage || reduce || matchMedia('(hover: none)').matches) return;
  const layers = [...stage.querySelectorAll('[data-depth]')];
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    for (const l of layers) { const d = Number(l.dataset.depth); l.style.transform = `translate3d(${x * d * 40}px,${y * d * 30}px,0) rotateY(${x * d * 6}deg)`; }
  });
  stage.addEventListener('pointerleave', () => layers.forEach(l => { l.style.transform = ''; }));
}
let tt;
const toast = msg => { const t = $('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200); };

/* lightbox */
let lbList = [], lbI = 0;
function lightbox(list, i) {
  lbList = list; lbI = i;
  let lb = $('lb');
  if (!lb) {
    lb = document.createElement('div'); lb.id = 'lb'; lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `<img id="lbImg" alt=""><div class="cap" id="lbCap"></div><button class="round x" data-lb="x" aria-label="Close">✕</button><button class="round pv" data-lb="-1" aria-label="Previous">←</button><button class="round nx" data-lb="1" aria-label="Next">→</button>`;
    document.body.append(lb);
    lb.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) { b.dataset.lb === 'x' ? closeLb() : stepLb(Number(b.dataset.lb)); } else if (e.target === lb) closeLb(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });
  }
  showLb(); lb.classList.add('open'); lb.querySelector('.x').focus();
}
function showLb() { const it = lbList[lbI]; $('lbImg').src = safeUrl(it.url); $('lbImg').alt = it.caption || ''; $('lbCap').textContent = it.caption || ''; const many = lbList.length > 1; $('lb').querySelector('.pv').hidden = !many; $('lb').querySelector('.nx').hidden = !many; }
function stepLb(d) { lbI = (lbI + d + lbList.length) % lbList.length; showLb(); }
function closeLb() { $('lb')?.classList.remove('open'); }

addEventListener('scroll', () => $('nav')?.classList.toggle('scrolled', scrollY > 12), {passive: true});

window.V = {setTheme, getTheme, themeBtn, U, IMG, CUT, DEF_CONTENT, DEF_PRICING, SAMPLE_PROJECTS, SAMPLE_GALLERY, S, api, load, onData, saveLead, calcQuote, esc, safeUrl, inr, lakh, digits, tc, mergeDeep, fmtDate, newId, $, bn, waLink, renderChrome, reveal, tilt, parallax, toast, lightbox, slug, byOrder};
}
