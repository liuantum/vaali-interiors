/* Vaali Interiors — default content, pricing and data layer */
{
const DEF_CONTENT = {
  brand: 'VAALI', brandSub: 'INTERIORS', logoAsset: '',
  tagline: 'Interior design & turnkey studio',
  heroTitle1: 'Spaces that feel',
  heroTitle2: 'unmistakably yours.',
  heroText: 'Vaali Interiors designs and builds homes and workspaces that are calm, warm and made to last, from the first sketch to the final cushion.',
  heroImage: '',
  heroChips: ['Full home interiors', 'Modular kitchens', 'Turnkey execution'],
  aboutTitle1: 'Designed around',
  aboutTitle2: 'the way you live',
  aboutText: 'We start with how you move through a day: where the light falls in the morning, where everyone gathers at night, what needs a place to hide. Then we shape materials, colour and storage around it, and our own team builds it.',
  aboutText2: 'One studio, one point of contact, and a clear price before work begins.',
  aboutImage: '', aboutImage2: '',
  stats: [],
  services: [
    {name: 'Full home interiors', text: 'Complete design and execution for apartments and villas, from layout to styling.', icon: 'sofa', quote: 'home'},
    {name: 'Modular kitchens', text: 'Ergonomic layouts, durable finishes and storage planned around how you cook.', icon: 'island', quote: 'kitchen'},
    {name: 'Wardrobes & storage', text: 'Made-to-measure wardrobes, lofts and walk-ins that keep every room clear.', icon: 'wardrobe', quote: 'master'},
    {name: 'Bedrooms & living', text: 'Restful bedrooms and living rooms with soft lighting and tactile materials.', icon: 'bed', quote: 'living'},
    {name: 'Offices & commercial', text: 'Workspaces, studios, cafés and showrooms that work hard and look calm.', icon: 'desk', quote: 'commercial'},
    {name: 'Design consultation', text: 'Layouts, 3D views and a material palette you can build with any contractor.', icon: 'chair', quote: 'design'}
  ],
  process: [
    {name: 'Meet', text: 'A free call or site visit to understand your space, needs and budget.'},
    {name: 'Design', text: 'Layouts, moodboards and 3D views, revised with you until it feels right.'},
    {name: 'Quote', text: 'A detailed, itemised quotation with materials and timeline fixed.'},
    {name: 'Build', text: 'Our team manufactures and installs, with weekly progress updates.'},
    {name: 'Move in', text: 'Deep clean, styling and a walkthrough before we hand over the keys.'}
  ],
  materials: [
    {name: 'Walnut', text: 'Warm veneers', tx: 'walnut'},
    {name: 'Travertine', text: 'Soft stone', tx: 'trav'},
    {name: 'Terrazzo', text: 'Playful floors', tx: 'terr'},
    {name: 'Fluted glass', text: 'Light, not views', tx: 'glass'},
    {name: 'Linen', text: 'Breathable fabric', tx: 'linen'},
    {name: 'Brushed brass', text: 'Quiet accents', tx: 'brass'}
  ],
  testimonials: [],
  phone: '+91 90000 00000', whatsapp: '+91 90000 00000', email: 'hello@vaaliinteriors.com',
  address: 'Studio address, City, State', hours: 'Mon to Sat, 10 am to 7 pm',
  instagram: '', facebook: '', youtube: '',
  footerTitle1: 'Let’s shape a space', footerTitle2: 'you’ll love coming home to.',
  city: ''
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
    {id: 'living', name: 'Living room', base: 150000, size: 250},
    {id: 'kitchen', name: 'Modular kitchen', base: 180000, size: 110},
    {id: 'dining', name: 'Dining', base: 60000, size: 120},
    {id: 'master', name: 'Master bedroom', base: 140000, size: 180},
    {id: 'bedroom', name: 'Bedroom', base: 110000, size: 140},
    {id: 'kids', name: 'Kids room', base: 120000, size: 130},
    {id: 'bath', name: 'Bathroom', base: 60000, size: 50},
    {id: 'pooja', name: 'Pooja unit', base: 45000, size: 20},
    {id: 'study', name: 'Study', base: 70000, size: 100},
    {id: 'foyer', name: 'Foyer & shoe rack', base: 40000, size: 40},
    {id: 'balcony', name: 'Balcony', base: 35000, size: 60}
  ],
  homes: [
    {id: '1bhk', name: '1 BHK', area: 600, rooms: {living: 1, kitchen: 1, master: 1, bath: 1, foyer: 1}},
    {id: '2bhk', name: '2 BHK', area: 1000, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 1, bath: 2, foyer: 1}},
    {id: '3bhk', name: '3 BHK', area: 1450, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 1, kids: 1, bath: 3, pooja: 1, foyer: 1}},
    {id: '4bhk', name: '4 BHK', area: 2000, rooms: {living: 1, kitchen: 1, dining: 1, master: 1, bedroom: 2, kids: 1, bath: 4, pooja: 1, study: 1, foyer: 1, balcony: 1}},
    {id: 'villa', name: 'Villa', area: 3200, rooms: {living: 2, kitchen: 1, dining: 1, master: 1, bedroom: 3, kids: 1, bath: 5, pooja: 1, study: 1, foyer: 1, balcony: 2}}
  ],
  commercial: [
    {id: 'office', name: 'Office', rate: 1600},
    {id: 'retail', name: 'Retail / showroom', rate: 2000},
    {id: 'cafe', name: 'Café / restaurant', rate: 2400},
    {id: 'clinic', name: 'Clinic / salon', rate: 1900}
  ],
  addons: [
    {id: 'ceiling', name: 'False ceiling & cove lights', type: 'sqft', rate: 120},
    {id: 'paint', name: 'Painting & wall finishes', type: 'sqft', rate: 45},
    {id: 'electric', name: 'Electrical & lighting', type: 'sqft', rate: 85},
    {id: 'smart', name: 'Smart home automation', type: 'flat', rate: 120000},
    {id: 'decor', name: 'Decor & soft furnishing', type: 'flat', rate: 90000},
    {id: 'appliances', name: 'Kitchen appliances', type: 'flat', rate: 180000}
  ],
  weeksBase: 5, weeksPerLakh: 0.25
};

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inr = v => '₹' + Math.round(v).toLocaleString('en-IN');
const lakh = v => v >= 1e7 ? '₹' + (v / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : v >= 1e5 ? '₹' + (v / 1e5).toFixed(1).replace(/\.0$/, '') + ' L' : inr(v);
const digits = s => String(s || '').replace(/\D/g, '');
const merge = (def, v) => {
  if (!v || typeof v !== 'object') return structuredClone(def);
  const o = structuredClone(def);
  for (const k in v) if (v[k] !== undefined && v[k] !== null) o[k] = v[k];
  return o;
};
const blob = id => !id ? '' : /^https:\/\//.test(id) ? id : '/_blob/' + encodeURIComponent(id);
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = ts => { if (!ts) return ''; const d = new Date(ts); return d.toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'}) + ', ' + d.toLocaleTimeString('en-IN', {hour: 'numeric', minute: '2-digit'}); };
const newId = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- quote engine ---------- */
function calcQuote(q, pr) {
  const fin = pr.finishes.find(f => f.id === q.finish) || pr.finishes[0];
  const scope = pr.scopes.find(s => s.id === q.scope) || pr.scopes[1];
  const lines = [];
  let area = Number(q.area) || 0;
  if (q.mode === 'commercial') {
    const c = pr.commercial.find(c => c.id === q.ctype) || pr.commercial[0];
    if (scope.type !== 'sqft') lines.push({name: c.name + ' fit-out, ' + area.toLocaleString('en-IN') + ' sq ft', amt: area * c.rate * fin.mult});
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

/* ---------- photos for the hosted (Vercel) site ---------- */
const WEB = !self.claude?.use;
const U = id => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&q=75&w=1600';
const WEB_IMAGES = {heroImage: U('1766733041960-0de62f403e7b'), aboutImage: U('1600210492493-0946911123ea'), aboutImage2: U('1616594039964-ae9021a400a0')};
const SAMPLE_PROJECTS = [
  {id: 'sample-living', title: 'Warm 3 BHK apartment', category: 'Residential', area: 1450, scope: 'Turnkey, full home', summary: 'Sample project. A calm family home in walnut, linen and soft clay tones, with a low sofa by the window.', art: 'living', palette: 'warm', images: [U('1583847268964-b28dc8f51f92'), U('1560448204-e02f11c3d0e2')]},
  {id: 'sample-bedroom', title: 'Arched master suite', category: 'Bedroom', area: 220, scope: 'Bedroom and wardrobe', summary: 'Sample project. Lit arch niches, an upholstered bed and fluted wood panelling.', art: 'bedroom', palette: 'sage', images: [U('1766733041960-0de62f403e7b'), U('1615529162924-f8605388461d')]},
  {id: 'sample-kitchen', title: 'Matte black kitchen', category: 'Kitchen', area: 140, scope: 'Modular kitchen', summary: 'Sample project. Handleless matte cabinets, warm oak floors and plenty of daylight.', art: 'kitchen', palette: 'blush', images: [U('1600684388091-627109f3cd60'), U('1758565811145-619f5e20f196')]},
  {id: 'sample-dining', title: 'Emerald dining room', category: 'Living', area: 180, scope: 'Design + furnishing', summary: 'Sample project. Velvet chairs, a round mirror and a sculptural pendant.', art: 'dining', palette: 'dusk', images: [U('1617806118233-18e1de247200'), U('1604578762246-41134e37f9cc')]},
  {id: 'sample-office', title: 'Sunlit studio office', category: 'Office', area: 900, scope: 'Commercial fit-out', summary: 'Sample project. A quiet workspace with timber tables and soft natural light.', art: 'office', palette: 'warm', images: [U('1565791380713-1756b9a05343'), U('1613575831056-0acd5da8f085')]}
].map((p, i) => ({...p, location: 'Sample location', year: '2026', order: i + 1, published: true, sample: true}));
const DEF_C = () => WEB ? {...DEF_CONTENT, ...WEB_IMAGES} : DEF_CONTENT;

/* ---------- data layer ---------- */
const S = {
  web: WEB, db: null, user: null, assets: null, uid: null, admin: false, ready: false, me: null,
  content: structuredClone(DEF_C()), pricing: structuredClone(DEF_PRICING),
  projects: [], projectsLoaded: false,
  leads: [], meta: {}, contacts: []
};
const subs = {};
const on = (e, f) => (subs[e] ||= []).push(f);
const emit = e => (subs[e] || []).forEach(f => { try { f(); } catch (err) { console.error(err); } });

async function api(path, data) {
  const opt = data === undefined ? {} : {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data), credentials: 'same-origin'};
  const r = await fetch('/api/' + path, opt);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'Request failed'), {status: r.status});
  return j;
}

async function loadWebSite() {
  const s = await api('site').catch(() => null);
  S.storage = !!s?.configured;
  S.content = merge(DEF_C(), s?.content);
  S.pricing = merge(DEF_PRICING, s?.pricing);
  if (!S.admin) S.projects = (s?.projectsSaved ? s.projects : SAMPLE_PROJECTS).slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  S.projectsLoaded = true;
  emit('content'); emit('pricing'); emit('projects');
}
async function loadWebAdmin() {
  const a = await api('admin', {action: 'all'});
  S.leads = (a.leads || []).sort((x, y) => (y.createdAt || 0) - (x.createdAt || 0));
  S.meta = a.meta || {};
  S.contacts = a.contacts || [];
  S.projects = (a.projects?.length ? a.projects : SAMPLE_PROJECTS).slice().sort((x, y) => (x.order ?? 99) - (y.order ?? 99));
  emit('leads'); emit('contacts'); emit('projects');
}
async function initWeb() {
  S.me = await api('admin', {action: 'me'}).catch(() => null);
  S.admin = !!S.me?.admin;
  S.ready = true; emit('auth');
  await loadWebSite();
  if (S.admin) await loadWebAdmin().catch(() => {});
  emit('ready');
}
async function login(password) {
  await api('login', {password});
  await initWeb();
}
async function logout() { await api('logout', {}).catch(() => {}); S.admin = false; location.hash = '#top'; location.reload(); }

async function init() {
  if (WEB) return initWeb();
  const use = n => self.claude.use(n);
  const [db, user] = await Promise.all([use('db').catch(() => null), use('user').catch(() => null)]);
  S.db = db; S.user = user;
  if (user) {
    S.admin = !!(await user.canEdit?.().catch(() => false));
    S.uid = await user.id?.().catch(() => null);
  }
  if (S.admin) S.assets = await use('assets').catch(() => null);
  S.ready = true; emit('auth');
  if (!db) { emit('ready'); return; }
  db.doc('site/content').onSnapshot(s => { S.content = merge(DEF_C(), s.exists ? s.data() : null); emit('content'); }, () => {});
  db.doc('site/pricing').onSnapshot(s => { S.pricing = merge(DEF_PRICING, s.exists ? s.data() : null); emit('pricing'); }, () => {});
  db.collection('projects').onSnapshot(s => {
    S.projects = s.docs.map(d => ({id: d.id, ...d.data()})).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    S.projectsLoaded = true; emit('projects');
  }, () => { S.projectsLoaded = true; emit('projects'); });
  if (S.admin) {
    db.collection('leads').onSnapshot(s => {
      S.leads = s.docs.flatMap(d => (d.data().items || []).map(it => ({...it, _doc: d.id}))).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      emit('leads');
    }, () => {});
    db.collection('leadMeta').onSnapshot(s => { S.meta = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); emit('leads'); }, () => {});
    db.collection('contacts').onSnapshot(s => { S.contacts = s.docs.map(d => ({id: d.id, ...d.data()})); emit('contacts'); }, () => {});
  }
  emit('ready');
}

/* a visitor saves a quote or enquiry */
async function saveLead(item) {
  if (WEB) { await api('lead', item); return; }
  if (!S.db || !S.uid) throw new Error('offline');
  const ref = S.db.doc('leads/' + S.uid);
  const snap = await ref.get();
  const items = snap.exists ? [...(snap.data().items || [])] : [];
  items.push(item);
  await ref.set({items: items.slice(-50), updatedAt: Date.now()});
}

/* admin changes, the same calls in both places */
async function act(action, p = {}) {
  if (WEB) {
    await api('admin', {action, ...p});
    await Promise.all([loadWebAdmin(), ['saveDoc', 'saveProject', 'deleteProject'].includes(action) ? loadWebSite() : null]);
    return;
  }
  const db = S.db;
  if (!db) throw new Error('Saving is not available in this view.');
  switch (action) {
    case 'saveDoc': return db.doc('site/' + p.kind).set(p.data);
    case 'saveProject': return db.doc('projects/' + p.id).set(p.data);
    case 'deleteProject': return db.doc('projects/' + p.id).delete();
    case 'saveMeta': return db.doc('leadMeta/' + p.id).set(p.data);
    case 'deleteLead': {
      const l = S.leads.find(x => x.id === p.id); if (!l) return;
      const ref = db.doc('leads/' + l._doc); const s = await ref.get();
      if (s.exists) await ref.set({...s.data(), items: (s.data().items || []).filter(x => x.id !== l.id), updatedAt: Date.now()});
      return db.doc('leadMeta/' + l.id).delete();
    }
    case 'addLead': return saveLead(p.item);
    case 'saveContact': return db.doc('contacts/' + p.id).set(p.data);
    case 'deleteContact': return db.doc('contacts/' + p.id).delete();
  }
}

async function shrink(file, max = 1800) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise(r => c.toBlob(b => r(b || file), 'image/jpeg', .84));
}
async function upload(file) {
  const b = await shrink(file);
  if (WEB) {
    const r = await fetch('/api/upload', {method: 'POST', headers: {'Content-Type': b.type || 'image/jpeg'}, body: b, credentials: 'same-origin'});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Upload failed');
    return j.url;
  }
  if (!S.assets) throw new Error('Photo uploads are not available here.');
  return (await S.assets.upload(b)).id;
}

window.V = {DEF_CONTENT, DEF_PRICING, DEF_C, S, on, emit, init, saveLead, upload, act, login, logout, calcQuote, esc, inr, lakh, digits, blob, today, fmtDate, newId, merge};
}
