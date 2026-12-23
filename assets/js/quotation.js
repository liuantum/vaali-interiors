/* Vaali Design and Build — prices, estimate maths and quotation builder.
   Shared by the website and admin (as a script tag) and by the API (as an import), so a
   quotation always comes out the same wherever it is made. Everything is on globalThis.VQ. */
{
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

/* What each room's price is made up of. `share` splits the room price between the lines. */
const DEF_WORK = {
  living: [{name: 'TV unit with wall panelling', text: 'Wall-mounted unit, storage and back panel', share: 38}, {name: 'Seating and centre table', text: 'Sofa, accent seating and table', share: 37}, {name: 'Lighting and curtains', text: 'Feature lights, curtains and rods', share: 15}, {name: 'Styling and decor', text: 'Rug, art and finishing pieces', share: 10}],
  kitchen: [{name: 'Base units', text: 'Carcass, shutters and drawers', share: 38}, {name: 'Wall and loft units', text: 'Overhead storage with shutters', share: 28}, {name: 'Hardware and accessories', text: 'Channels, hinges, baskets and organisers', share: 19}, {name: 'Countertop and backsplash', text: 'Counter, dado and edge finishing', share: 15}],
  dining: [{name: 'Dining table and chairs', text: 'Table with matching seating', share: 65}, {name: 'Crockery unit', text: 'Storage and display unit', share: 25}, {name: 'Pendant lighting', text: 'Lights above the table', share: 10}],
  master: [{name: 'Wardrobe with loft', text: 'Internal shelves, drawers and hanging space', share: 45}, {name: 'Bed with headboard', text: 'Bed, headboard panel and storage', share: 33}, {name: 'Side tables and dresser', text: 'Pair of side tables and mirror unit', share: 14}, {name: 'Curtains and lighting', text: 'Curtains, rods and bedside lights', share: 8}],
  bedroom: [{name: 'Wardrobe with loft', text: 'Internal shelves, drawers and hanging space', share: 50}, {name: 'Bed with headboard', text: 'Bed, headboard panel and storage', share: 35}, {name: 'Side tables and lighting', text: 'Side tables and bedside lights', share: 15}],
  kids: [{name: 'Wardrobe and toy storage', text: 'Shelves, drawers and hanging space', share: 42}, {name: 'Bed', text: 'Bed with storage', share: 30}, {name: 'Study table and shelves', text: 'Desk, shelves and pin-up board', share: 28}],
  bath: [{name: 'Vanity unit', text: 'Counter, cabinet and mirror', share: 50}, {name: 'Shower partition', text: 'Partition with fittings', share: 35}, {name: 'Accessories and lighting', text: 'Holders, shelves and mirror light', share: 15}],
  pooja: [{name: 'Pooja unit', text: 'Platform, drawers and back panel', share: 80}, {name: 'Lighting and detailing', text: 'Warm lighting and finishing detail', share: 20}],
  study: [{name: 'Study table', text: 'Table with drawers', share: 50}, {name: 'Bookshelf and storage', text: 'Open and closed shelves', share: 38}, {name: 'Task lighting', text: 'Table and shelf lights', share: 12}],
  foyer: [{name: 'Shoe rack with seating', text: 'Ventilated rack with seat', share: 65}, {name: 'Entry panel and mirror', text: 'Panel, mirror and light', share: 35}],
  balcony: [{name: 'Flooring and planters', text: 'Deck or tile finish with planters', share: 55}, {name: 'Seating and lighting', text: 'Outdoor seating and lights', share: 45}]
};
const COMMERCIAL_WORK = [{name: 'Partitions, ceiling and flooring', text: 'Civil and surface works', share: 32}, {name: 'Furniture and joinery', text: 'Made-to-measure furniture and storage', share: 40}, {name: 'Electrical and lighting', text: 'Wiring, points and light fittings', share: 20}, {name: 'Finishing and signage', text: 'Paint, branding and final detailing', share: 8}];
for (const r of DEF_PRICING.rooms) r.work = DEF_WORK[r.id];
for (const c of DEF_PRICING.commercial) c.work = COMMERCIAL_WORK;

/* Quotation wording and rules, all editable in the admin under Quotation setup. */
const DEF_QDOC = {
  auto: 'on', prefix: 'VDB', validDays: 15, gstin: '',
  intro: 'Thank you for considering us for your space. Here is the quotation you requested, with every item listed room by room.',
  message: 'Hi {name}, We hope you are doing good. Here is the quote that you requested. Please review and reach out to us, for any questions.\n{link}',
  payments: [{name: 'On confirmation', pct: 10}, {name: 'Before production starts', pct: 50}, {name: 'When material reaches the site', pct: 35}, {name: 'On handover', pct: 5}],
  terms: [
    'This quotation is valid until the date shown above.',
    'Quantities are based on the details shared so far and are finalised after site measurement.',
    'Work not listed here is quoted separately and starts only after your approval.',
    'Changes requested after design sign-off may alter the price and the timeline.',
    'The timeline starts once the design is signed off and the confirmation payment is received.',
    'Natural materials such as wood and stone can vary slightly in colour and grain from samples.'
  ]
};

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

/* ---------- quotation ---------- */
const num = (v, d = 0) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
const str = (v, n = 300) => String(v ?? '').trim().slice(0, n);
const pos = (v, max = 1e10) => Math.min(max, Math.max(0, num(v)));
const to100 = v => Math.round(v / 100) * 100;
const withDefaults = pr => ({...DEF_PRICING, ...(pr || {})});
const qdocWith = d => ({...DEF_QDOC, ...(d || {})});

// Dates are plain YYYY-MM-DD in India time, so "valid until" does not shift with the server's clock.
const today = (addDays = 0) => new Date(Date.now() + 5.5 * 36e5 + addDays * 864e5).toISOString().slice(0, 10);
const isExpired = d => !!d.validUntil && d.validUntil < today();

/* A quotation has categories (sections) with items. A sub-category is a heading row inside the
   items, {head: true, name}: the items after it belong to it, up to the next heading. */
const heading = name => ({head: true, name, text: '', qty: 0, unit: '', rate: 0});
// Items of a category as [{name, at, items}]; the first group has no name when items come before any heading.
function groupsOf(s) {
  const out = [];
  (s.items || []).forEach((it, at) => { if (it.head) out.push({name: it.name, at, items: []}); else { if (!out.length) out.push({name: '', at: -1, items: []}); out[out.length - 1].items.push(it); } });
  return out;
}
// Work lines ordered so that each sub-category stays together, with ungrouped lines first.
function byGroup(list) {
  const keys = ['', ...new Set(list.map(w => str(w.group, 120)).filter(Boolean))];
  return keys.flatMap(k => list.filter(w => str(w.group, 120) === k));
}
const cleanSections = L => (Array.isArray(L) ? L : []).slice(0, 60).map(s => ({name: str(s?.name, 120), note: str(s?.note, 300), items: (Array.isArray(s?.items) ? s.items : []).slice(0, 150).map(it => it?.head ? heading(str(it.name, 120)) : {name: str(it?.name, 160), text: str(it?.text, 600), qty: pos(it?.qty, 1e7), unit: str(it?.unit, 20), rate: pos(it?.rate)})}));

// The saved list of categories and items starts from the rates: one category per room, plus the add-ons.
function listFromRates(pricing) {
  const pr = withDefaults(pricing), k = num(pr.finishes[0]?.mult, 1);
  const work = (kind, x) => x.work || DEF_PRICING[kind].find(d => d.id === x.id)?.work;
  const out = pr.rooms.map(r => ({name: r.name, note: '', items: split(to100(r.base * k), work('rooms', r), 1, 'nos')}));
  out.push(...pr.commercial.map(c => ({name: c.name + ' fit-out', note: '', items: split(Math.round(c.rate * k), work('commercial', c), 1, 'sq ft')})));
  out.push({name: 'Add-ons', note: '', items: pr.addons.map(a => ({name: a.name, text: '', qty: 1, unit: a.type === 'sqft' ? 'sq ft' : 'lot', rate: num(a.rate)}))});
  return {sections: cleanSections(out.filter(s => s.items.length))};
}

// Splits one price into lines by share; the last line takes the rounding difference.
function split(price, work, qty, unit) {
  const list = byGroup((work || []).filter(w => w?.name && num(w.share) > 0)), sum = list.reduce((s, w) => s + num(w.share), 0);
  let left = price;
  return list.flatMap((w, i) => {
    const rate = i === list.length - 1 ? left : Math.round(price * num(w.share) / sum / (price > 5000 ? 100 : 1)) * (price > 5000 ? 100 : 1);
    left -= rate;
    const it = {name: w.name, text: w.text || '', qty, unit, rate}, g = str(w.group, 120);
    return g && g !== str(list[i - 1]?.group, 120) ? [heading(g), it] : [it];
  });
}

// Turns the choices made in the calculator into quotation sections.
function buildSections(q, pricing) {
  const pr = withDefaults(pricing), out = [];
  const fin = pr.finishes.find(f => f.id === q.finish) || pr.finishes[0] || {mult: 1, name: '', note: ''};
  const scope = pr.scopes.find(s => s.id === q.scope) || pr.scopes[1] || pr.scopes[0] || {type: 'mult', rate: 1, name: ''};
  const calc = calcQuote(q, pr), area = calc.area;
  if (scope.type === 'sqft') return [{name: scope.name, note: scope.note || '', items: [{name: 'Design fee', text: scope.note || '', qty: area, unit: 'sq ft', rate: num(scope.rate)}]}];
  const extra = num(scope.rate, 1) > 1 ? num(scope.rate) - 1 : 0, factor = extra ? 1 : num(scope.rate, 1);
  const note = [fin.name && fin.name + ' finish', fin.note].filter(Boolean).join(': ');
  if (q.mode === 'commercial') {
    const c = pr.commercial.find(c => c.id === q.ctype) || pr.commercial[0];
    if (c && area) {
      const rate = Math.round(c.rate * fin.mult * factor), work = c.work || DEF_PRICING.commercial.find(x => x.id === c.id)?.work;
      const items = split(rate, work, area, 'sq ft');
      out.push({name: c.name + ' fit-out', note, items: items.length ? items : [{name: 'Complete fit-out', text: '', qty: area, unit: 'sq ft', rate}]});
    }
  } else for (const r of pr.rooms) {
    const n = num(q.rooms?.[r.id]); if (n <= 0) continue;
    const rate = to100(r.base * fin.mult * factor), work = r.work || DEF_PRICING.rooms.find(x => x.id === r.id)?.work;
    const items = split(rate, work, n, 'nos');
    out.push({name: r.name + (n > 1 ? ' × ' + n : ''), note, items: items.length ? items : [{name: 'Complete ' + r.name.toLowerCase(), text: '', qty: n, unit: 'nos', rate}]});
  }
  if (extra && out.length) {
    const base = out.reduce((s, x) => s + sectionTotal(x), 0);
    out.push({name: scope.name + ' works', note: '', items: [{name: scope.name + ' execution', text: scope.note || '', qty: 1, unit: 'lot', rate: to100(base * extra)}]});
  }
  const adds = pr.addons.filter(a => q.addons?.includes(a.id)).map(a => a.type === 'sqft' ? {name: a.name, text: '', qty: area, unit: 'sq ft', rate: num(a.rate)} : {name: a.name, text: '', qty: 1, unit: 'lot', rate: to100(a.rate * (a.id === 'decor' ? fin.mult : 1))}).filter(a => a.qty > 0);
  if (adds.length) out.push({name: 'Add-ons', note: '', items: adds});
  return out;
}

const lineTotal = it => Math.round(num(it.qty) * num(it.rate));
const sectionTotal = s => (s.items || []).reduce((t, it) => t + lineTotal(it), 0);
function totals(d) {
  const subtotal = (d.sections || []).reduce((t, s) => t + sectionTotal(s), 0);
  const discount = Math.min(subtotal, Math.max(0, Math.round(d.discountType === 'pct' ? subtotal * num(d.discount) / 100 : num(d.discount))));
  const taxable = subtotal - discount, gst = Math.round(taxable * num(d.gstPct) / 100), total = taxable + gst;
  const pays = d.payments || [], full = Math.abs(pays.reduce((s, p) => s + num(p.pct), 0) - 100) < .01;
  let left = total;
  const payments = pays.map((p, i) => { const amt = full && i === pays.length - 1 ? left : Math.round(total * num(p.pct) / 100); left -= amt; return {...p, amt}; });
  return {subtotal, discount, taxable, gst, total, payments, paymentsFull: full};
}

// A new quotation. `q` holds calculator choices; without it, `lines` (from an older saved estimate) are used.
function buildQuotation({q, lines, who = {}, pricing, qdoc, stage = 'draft', leadId = ''}) {
  const pr = withDefaults(pricing), qd = qdocWith(qdoc), calc = q ? calcQuote(q, pr) : null;
  const home = q?.mode === 'home' && pr.homes.find(h => h.id === q.home);
  const type = !q ? str(who.type) : q.mode === 'commercial' ? (pr.commercial.find(c => c.id === q.ctype)?.name || 'Commercial') : home ? home.name : 'Selected rooms';
  const name = str(who.name, 100);
  return normalize({
    stage, leadId, customer: {name, greet: name && q?.mode !== 'commercial' ? name + ' & Family' : name, phone: who.phone, email: who.email},
    property: '', type, city: who.city, area: calc?.area || num(who.area), scope: calc?.scope || who.scope || '', finish: calc && !(pr.scopes.find(s => s.id === q.scope)?.type === 'sqft') ? calc.finish : who.finish || '',
    weeks: calc ? calc.weeks : num(who.weeks), date: today(), validUntil: today(num(qd.validDays, 15)),
    sections: q ? buildSections(q, pr) : lines?.length ? [{name: 'Scope of work', note: '', items: lines.map(l => ({name: l.name, text: '', qty: 1, unit: 'lot', rate: to100(num(l.amt))}))}] : [],
    discountType: 'flat', discount: 0, gstPct: num(pr.gstPct), payments: qd.payments, intro: qd.intro, terms: qd.terms
  });
}

// Keeps only known fields with sane types, so a stored quotation can always be shown.
function normalize(d) {
  const day = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : '';
  return {
    id: str(d.id, 60), no: str(d.no, 40), rev: num(d.rev, 1), stage: ['draft', 'estimate', 'final'].includes(d.stage) ? d.stage : 'draft', leadId: str(d.leadId, 60),
    customer: {name: str(d.customer?.name, 100), greet: str(d.customer?.greet, 120), phone: str(d.customer?.phone, 30), email: str(d.customer?.email, 120)},
    property: str(d.property, 160), type: str(d.type, 80), city: str(d.city, 120), area: pos(d.area, 1e7), scope: str(d.scope, 80), finish: str(d.finish, 80), weeks: pos(d.weeks, 520),
    date: day(d.date) || today(), validUntil: day(d.validUntil),
    sections: cleanSections(d.sections),
    discountType: d.discountType === 'pct' ? 'pct' : 'flat', discount: pos(d.discount), gstPct: pos(d.gstPct, 100),
    payments: (Array.isArray(d.payments) ? d.payments : []).slice(0, 20).map(p => ({name: str(p?.name, 120), pct: pos(p?.pct, 100)})),
    intro: str(d.intro, 1500), terms: (Array.isArray(d.terms) ? d.terms : []).slice(0, 40).map(t => str(t, 600)).filter(Boolean),
    notes: str(d.notes, 3000), createdAt: num(d.createdAt), updatedAt: num(d.updatedAt)
  };
}
// What the customer's link may show: no phone, email, internal notes or enquiry reference.
function publicView(d) { const {leadId, notes, customer, ...rest} = normalize(d); return {...rest, customer: {name: customer.name, greet: customer.greet}}; }

globalThis.VQ = {DEF_PRICING, DEF_QDOC, calcQuote, withDefaults, qdocWith, buildSections, buildQuotation, normalize, publicView, totals, lineTotal, sectionTotal, today, isExpired, heading, groupsOf, cleanSections, listFromRates};
}
