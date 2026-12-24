/* Vaali Design and Build — shared data, defaults and layout */
{
const {DEF_PRICING, DEF_QDOC, calcQuote} = VQ; // from quotation.js
const photo = n => `/assets/img/photos/${n}.webp`, cutout = n => `/assets/img/cutouts/${n}.webp`;
const IMG = {
  tvMarble: photo('tv-wall-marble'), tvWood: photo('tv-unit-wood'), tvWall: photo('living-tv-wall'), pooja: photo('pooja-room'), kitchen: photo('kitchen-green'), study: photo('study-room'),
  loungeTv: photo('lounge-tv-wall'), loungeSofa: photo('lounge-sofa'), dining: photo('dining'), island: photo('kitchen-island'), wardrobeOpen: photo('wardrobe-open'),
  desk: photo('office-desk'), shelves: photo('office-shelves'), villaLiving: photo('villa-living'), entrance: photo('entrance'), site: photo('site-work')
};
// Transparent pictures. They are shown whole, never cropped.
const CUT = {
  turnkey: cutout('turnkey-home'), living: cutout('living-dining-kitchen'), office: cutout('home-office'), wardrobe: cutout('wardrobe'), mandir: cutout('pooja-mandir'),
  villa: cutout('villa-construction'), home: cutout('home-construction'), before: cutout('house-before'), after: cutout('house-after')
};
const isCut = u => String(u || '').startsWith('/assets/img/cutouts/');

const DEF_CONTENT = {
  brand: 'VAALI', brandSub: 'Design and Build', tagline: 'Interior | Construction | Beyond', logo: '',
  phone: '+91 97392 54258', whatsapp: '+91 97392 54258', email: 'vaalienterprises92@gmail.com',
  address: 'No 21, 3rd cross, 5th main, SR Nagar, Bengaluru 560027', hours: 'Mon to Sat, 10 am to 7 pm', mapLink: '',
  instagram: '', facebook: '', youtube: '', pinterest: '',
  footerTitle1: 'Let’s shape a space', footerTitle2: 'you’ll love coming home to.',
  seoDescription: 'Interior designers and builders in Bengaluru (Bangalore). Home interiors, house construction, renovation and turnkey projects, with an instant online quote.', googleVerify: '',
  quoteDoc: DEF_QDOC,
  warrantyValue: '15 years', warrantyLabel: 'warranty on interiors',
  stats: [],
  process: [
    {name: 'Meeting', text: 'A call or site visit to understand your space or plot, your needs and your budget.'},
    {name: 'Discussion', text: 'Layouts, 3D views, materials and options, worked through with you until the plan feels right.'},
    {name: 'Agreement', text: 'An itemised quotation with the scope, finishes, timeline and payment stages in writing.'},
    {name: 'Deliver', text: 'We build, make and install, check the quality with you, and hand over the keys.'}
  ],
  materials: [
    {name: 'Walnut', text: 'Warm veneers', tx: 'walnut'}, {name: 'Travertine', text: 'Soft stone', tx: 'trav'},
    {name: 'Terrazzo', text: 'Playful floors', tx: 'terr'}, {name: 'Fluted glass', text: 'Light, not views', tx: 'glass'},
    {name: 'Linen', text: 'Breathable fabric', tx: 'linen'}, {name: 'Brushed brass', text: 'Quiet accents', tx: 'brass'}
  ],
  testimonials: [],
  faqs: [
    {q: 'How accurate is the instant quote?', a: 'It uses our typical rates for the rooms, finish and scope you pick, so it is a good starting budget for interiors. Your final quotation follows a site visit and measurements.'},
    {q: 'Do you handle construction as well as interiors?', a: 'Yes. One team can take your project from planning and structure through to interiors and handover, or handle only the part you need.'},
    {q: 'What warranty do you give?', a: 'Our interiors come with a 15-year warranty. We confirm what it covers in your agreement.'},
    {q: 'What materials do you use for interiors?', a: 'Only plywood, with 2mm edge banding, and WPVC or BWP boards in areas that get wet. Most of the work is finished at the factory before it reaches your home.'},
    {q: 'Is design available without execution?', a: 'Yes. Our design-only package gives you layouts, 3D views and drawings you can build with any contractor.'}
  ],
  pages: {
    home: {
      heroLabel: 'Value | Assurance | Aesthetic | Legacy | Integrity', heroTitle1: 'Spaces that feel', heroTitle2: 'unmistakably yours.',
      heroText: 'From concept to completion, Vaali Design and Build designs, constructs and finishes homes and workspaces in Bengaluru. One team for the building and the interiors.',
      heroCutout: CUT.turnkey, heroChips: ['Interior', 'Construction', 'Renovation', 'Turnkey Projects'],
      cardValue: '2 min', cardLabel: 'to an itemised estimate',
      introTitle1: 'Designed around', introTitle2: 'the way you live',
      introText: 'Vaali Design and Build is an interior design and construction studio in Bengaluru for beautifully crafted homes. We give every project individual, personal attention and hold it to a high standard of design, so the result reflects your style and the way your family lives.',
      introImage1: IMG.loungeTv, introImage2: IMG.wardrobeOpen, introImage3: IMG.dining, introCutout: CUT.wardrobe,
      servicesTitle1: 'Everything a space needs,', servicesTitle2: 'in one studio',
      buildTitle1: 'Construction,', buildTitle2: 'start to finish',
      buildText: 'One team for the building and the interiors, from concept to completion. We plan, build and finish your home, so there is one agreement, one schedule and one point of contact.', buildImage: CUT.home,
      projectsTitle1: 'Spaces to', projectsTitle2: 'imagine yourself in',
      galleryTitle1: 'A closer look at', galleryTitle2: 'the details',
      ctaTitle1: 'Know your budget', ctaTitle2: 'in two minutes', ctaText: 'Pick your rooms, finish and scope and get an itemised estimate instantly. Save it and we’ll call you back.'
    },
    about: {
      title1: 'A studio for', title2: 'calm, lasting homes', intro: 'We take on interiors, construction, renovation and turnkey projects, and oversee every part of the work so what you approve is what you get.',
      image: CUT.living, storyTitle1: 'Our', storyTitle2: 'story',
      story: 'Vaali Design and Build is a comprehensive design studio in Bengaluru, known for beautifully crafted interiors. Our aim is an individual, personal service that keeps the standard of design uncompromisingly high.',
      story2: 'Working with architects and the specific trades, we oversee every element of your project for a smooth, stress-free experience. Working this closely together means your project is unique and reflects your personal style and requirements.',
      image2: IMG.tvWood, image3: IMG.shelves, image4: IMG.kitchen,
      makingTitle1: 'How your interiors', makingTitle2: 'are made',
      making: [
        {name: 'Procurement of materials', text: 'Boards, laminates and hardware are bought to match the finishes you approved.'},
        {name: 'Pasting of laminates', text: 'Laminates are bonded to the boards and pressed for an even, lasting surface.'},
        {name: 'Cutting', text: 'Panels are cut to the sizes measured at your site.'},
        {name: 'Edge banding', text: 'Every exposed edge is sealed with 2mm banding, so there are no sharp edges.'},
        {name: 'Assembly and quality check', text: 'Units are assembled and checked at the factory before they leave.'},
        {name: 'Pack and dispatch', text: 'Finished units are packed and sent to your site for installation.'}
      ],
      promisesTitle1: 'Our quality', promisesTitle2: 'promises',
      promises: 'Only plywood\n2mm edge banded\nMaximum factory finished\nNo sharp edges whatsoever\nPolished outlook\nWPVC/BWP boards for water-prone areas',
      values: [
        {name: 'Honest pricing', text: 'Itemised quotes, no hidden costs, and a clear schedule of payments.'},
        {name: 'Made to last', text: 'Plywood, sealed edges and a 15-year warranty on interiors.'},
        {name: 'One team', text: 'Building and interiors together, with one point of contact.'},
        {name: 'Calm process', text: 'Weekly updates and a site plan you can always see.'}
      ],
      team: []
    },
    services: {
      title1: 'Everything a space needs,', title2: 'in one studio', intro: 'Interiors, construction, renovation and complete turnkey projects in Bengaluru, from a single wardrobe to a full villa.',
      items: [
        {name: 'Interior Design', text: 'Complete design and execution for apartments, villas and independent homes, from the layout to the last light.', image: CUT.living, quote: 'home', includes: 'Space planning and 3D views\nWoodwork, wardrobes and storage\nFalse ceiling, lighting and paint\nFurniture, decor and styling'},
        {name: 'Construction Services', text: 'New homes built from the ground up, with planning, structure, services and finishing under one team.', image: CUT.villa, quote: '', link: '/construction', includes: 'Planning and design\nFoundation and structure\nBrickwork and plastering\nElectrical and plumbing\nFlooring and painting\nInteriors and handover'},
        {name: 'Renovation & Remodelling', text: 'A tired house made new again: repairs, a fresh elevation, better layouts and modern interiors.', image: CUT.after, quote: '', link: '/construction#renovation', includes: 'Site inspection and repair plan\nPlaster, crack and damp repairs\nNew elevation, windows and doors\nWiring and plumbing upgrades\nKitchen and bathroom remodelling\nFlooring and painting'},
        {name: 'Turnkey Solutions', text: 'One agreement for the building and the interiors. We manage everything and hand you a home that is ready to live in.', image: CUT.turnkey, quote: '', link: '/construction#turnkey', includes: 'Design, construction and interiors\nOne schedule and payment plan\nMaterials and vendor coordination\nSite supervision and quality checks\nCleaning and handover'},
        {name: 'Modular Kitchens', text: 'Practical layouts, durable finishes and storage planned around how you cook.', image: IMG.kitchen, quote: 'kitchen', includes: 'L, U, parallel and island layouts\nWater-resistant boards near wet areas\nSoft-close hardware and organisers\nCountertops and backsplash'},
        {name: 'Wardrobes & Furniture', text: 'Made-to-measure wardrobes, lofts and furniture that keep every room clear.', image: CUT.wardrobe, quote: 'master', includes: 'Hinged and sliding wardrobes\nOpen shelves with warm lighting\nLofts, drawers and organisers\nBeds, study tables and side units'},
        {name: 'Pooja Rooms', text: 'Carved wooden mandirs and lit pooja rooms, sized for your home.', image: IMG.pooja, cutout: CUT.mandir, quote: 'pooja', includes: 'Carved wood mandirs\nBacklit panels and jaali work\nGlass doors and side panels\nDrawers and storage for essentials'},
        {name: 'TV Units & Living Rooms', text: 'TV walls, panelling and lighting that give the living room its centre.', image: IMG.tvMarble, quote: 'living', includes: 'Stone, wood and fluted panels\nFloating consoles and display shelves\nConcealed wiring\nCove and accent lighting'},
        {name: 'Office Interiors', text: 'Home offices, cabins and commercial spaces that work hard and look calm.', image: CUT.office, quote: 'commercial', includes: 'Workstations and cabins\nStorage and display walls\nTask and ambient lighting\nReception and meeting areas'}
      ]
    },
    construction: {
      title1: 'We build', title2: 'our vision', intro: 'New homes, renovations and complete turnkey projects in Bengaluru. One team for the building and the interiors, from concept to completion.',
      startTitle1: 'Construction,', startTitle2: 'start to finish', startImage: CUT.home,
      startText: 'Building a home usually means running after an architect, a contractor, an electrician and an interior designer. We bring that work together, so you always know who is responsible, what happens next and what it costs.',
      stages: [
        {name: 'Planning & design', text: 'Floor plans, elevation, 3D views and working drawings, shaped around your plot, your budget and your family.'},
        {name: 'Foundation & structure', text: 'Excavation, footings, columns, beams and slabs, built to the structural drawings.'},
        {name: 'Brickwork & plastering', text: 'Walls raised in line and level, then plastered to a smooth, even base for finishing.'},
        {name: 'Electrical & plumbing', text: 'Concealed wiring, water and drainage lines, planned with the interiors so points land where you need them.'},
        {name: 'Flooring & painting', text: 'Tiles, stone and wood flooring, wall finishes, doors and windows.'},
        {name: 'Interiors & handover', text: 'Kitchen, wardrobes, ceilings and lighting, then a final walkthrough before you get the keys.'}
      ],
      processTitle1: 'How we', processTitle2: 'build',
      process: [
        {name: 'Site survey and marking', text: 'We measure the plot, check the levels and mark the building lines.'},
        {name: 'Excavation and footing', text: 'The ground is dug to depth and footings are laid on a firm base.'},
        {name: 'Column, beam and slab work', text: 'Steel is tied and checked, then the concrete frame goes up floor by floor.'},
        {name: 'Curing and site checks', text: 'Concrete is kept wet for the time it needs, and each stage is checked before the next.'},
        {name: 'Masonry and plastering', text: 'Brick walls, service lines and plaster turn the frame into rooms.'},
        {name: 'Finishing and handover', text: 'Flooring, paint, fittings and interiors, then a walkthrough with you.'}
      ],
      promisesTitle1: 'Our construction', promisesTitle2: 'promises',
      promises: 'Quality cement and steel\nProper curing at each stage\nLine and level checks\nWaterproofing in wet areas\nSafe, concealed wiring\nRegular site supervision',
      renoTitle1: 'Renovation &', renoTitle2: 'remodelling',
      renoText: 'A good house rarely needs to come down. We repair what is worn, rework what no longer suits you and give the whole home a new face, inside and out. Drag the handle to see what that can look like.',
      renoList: 'Crack, plaster and damp repairs\nNew elevation, windows and doors\nWiring and plumbing upgrades\nKitchen, bathroom and layout changes',
      renoBefore: CUT.before, renoAfter: CUT.after,
      turnTitle1: 'Turnkey', turnTitle2: 'solutions', turnImage: CUT.turnkey,
      turnText: 'You approve the design, the scope and the price once. We take care of the rest: materials, trades, supervision, interiors and cleaning. You walk into a finished home.',
      turnList: 'One agreement for building and interiors\nOne schedule with clear payment stages\nOne person to call\nReady to move in at handover',
      faqs: [
        {q: 'What do you need from me to start?', a: 'Your plot or house details, any drawings you already have, a rough budget and when you would like to move in. We then arrange a site visit.'},
        {q: 'How is the cost worked out?', a: 'It depends on the built-up area, soil and structure, the finishes you choose and the interiors. After a site visit we give you an itemised quotation with payment stages.'},
        {q: 'Can you work with my architect?', a: 'Yes. We work alongside architects and the specific trades, and can build from drawings you already have.'},
        {q: 'Can you take on only part of the work?', a: 'Yes. You can choose construction alone, a renovation, interiors for a finished building, or everything together.'}
      ]
    },
    projects: {title1: 'Designs and', title2: 'projects', intro: 'Homes, rooms and workspaces across interiors, construction and renovation. Tap one to see more.'},
    gallery: {title1: 'The', title2: 'gallery', intro: 'Rooms, details and buildings to help you picture yours. Tap any photo to see it larger.'},
    quote: {title1: 'Instant', title2: 'quotation', intro: 'Choose your space, rooms and finish for an instant interiors estimate. Building or renovating? Ask us for a site visit instead.'},
    contact: {title1: 'Tell us about', title2: 'your space', intro: 'Share a few details and we will get back to you within one working day to plan a call or site visit.'}
  }
};

// Text the site shipped with under the old branding. The admin saves every field, so a saved
// copy of one of these is replaced by the current default; anything the studio wrote itself stays.
const OLD_CONTENT = {
  brandSub: 'INTERIORS', email: 'hello@vaaliinteriors.com', phone: '+91 90000 00000', whatsapp: '+91 90000 00000', address: 'Studio address, City, State',
  seoDescription: 'Vaali Interiors designs and builds calm, warm homes and workspaces, with an instant online quote.',
  pages: {
    home: {
      heroLabel: 'Interior design & turnkey studio',
      heroText: 'Vaali Interiors designs and builds homes and workspaces that are calm, warm and made to last, from the first sketch to the final cushion.',
      heroChips: ['Full home interiors', 'Modular kitchens', 'Turnkey execution']
    },
    about: {intro: 'Vaali Interiors is an interior design and build studio. We plan, design and make every space ourselves, so what you approve is exactly what you get.'}
  }
};
const OLD_VALUES = {warrantyValue: '10 years', pages: {home: {heroLabel: 'Value | Assurance | Aesthetic | Longevity | Integrity'}}};
// The stock photos and lists the site first shipped with. Old pictures no longer exist, so the current defaults take over.
const oldPicture = u => typeof u === 'string' && /images\.unsplash\.com|cutouts\/(chair-ring|armchair-leather|plant-)/.test(u);
const OLD_LISTS = ['Meet|Design|Quote|Build|Move in', 'Full home interiors|Modular kitchens|Wardrobes & storage|Bedrooms & living|Offices & commercial|Design consultation'];
// Saved sentences from before the warranty became 15 years.
const NEW_TEXT = {
  'Our interiors come with a 10-year warranty. We confirm what it covers in your agreement.': 'Our interiors come with a 15-year warranty. We confirm what it covers in your agreement.',
  'Plywood, sealed edges and a 10-year warranty on interiors.': 'Plywood, sealed edges and a 15-year warranty on interiors.'
};
function dropPictures(v) {
  if (typeof v === 'string') return NEW_TEXT[v] || v;
  if (Array.isArray(v)) return v.map(x => oldPicture(x) ? '' : dropPictures(x));
  if (!isObj(v)) return v;
  return Object.fromEntries(Object.entries(v).filter(([, x]) => !oldPicture(x) && !(Array.isArray(x) && OLD_LISTS.includes(x.map(i => i?.name).join('|')))).map(([k, x]) => [k, dropPictures(x)]));
}
function dropOld(v, old) {
  if (!isObj(v)) return v;
  const o = {...v};
  for (const k in old) {
    if (isObj(old[k])) { if (isObj(o[k])) o[k] = dropOld(o[k], old[k]); }
    else if (JSON.stringify(o[k]) === JSON.stringify(old[k])) delete o[k];
  }
  return o;
}
const mergeContent = saved => mergeDeep(DEF_CONTENT, dropPictures(dropOld(dropOld(saved, OLD_CONTENT), OLD_VALUES)));

const g = (url, caption) => ({url, caption});
const SAMPLE_PROJECTS = [
  {id: 'sample-turnkey', title: 'Brickwork to dream home', category: 'Turnkey', scope: 'Construction and interiors', summary: 'One house shown in two halves: the structure as it goes up, and the finished home it becomes.', story: 'This is what turnkey means in one picture. The same team pours the slab, raises the walls, lays the stairs and fits the kitchen, so the interiors are planned before the first brick and nothing has to be broken open later.', cover: CUT.turnkey, gallery: [g(CUT.turnkey, 'From structure to finished home'), g(IMG.villaLiving, 'Living room and open kitchen'), g(CUT.villa, 'Structure and formwork')], featured: true},
  {id: 'sample-living', title: 'Open living, dining and kitchen', category: 'Interiors', scope: 'Full home interiors', summary: 'Fluted wood, travertine and soft curves in one connected family space.', story: 'The living room, dining table and kitchen share one long room, so the materials do the zoning. Fluted wood marks the TV wall, a carved jaali screens the dining side and a stone island closes the kitchen. Cove lighting ties the three together in the evening.', cover: IMG.loungeTv, gallery: [g(CUT.living, 'The whole space'), g(IMG.loungeTv, 'TV wall with lit shelves'), g(IMG.loungeSofa, 'Curved sofa and stone table'), g(IMG.dining, 'Dining with jaali screen'), g(IMG.island, 'Kitchen island')], featured: true},
  {id: 'sample-renovation', title: 'An old house, made new', category: 'Renovation', scope: 'Exterior renovation', summary: 'Stained plaster and rusted grilles give way to a clean, warm elevation.', story: 'The structure and the openings stay where they are. The plaster is repaired, the parapet and balcony get a new finish, the grilles make way for new windows, and wood, glass and warm light do the rest.', cover: CUT.after, gallery: [g(CUT.before, 'Before'), g(CUT.after, 'After'), g(IMG.entrance, 'New entrance')], featured: true},
  {id: 'sample-build', title: 'Two-storey home on site', category: 'Construction', scope: 'New construction', summary: 'Columns, slabs and brickwork for an independent two-storey home.', story: 'At this stage the frame is up, the brick walls are being closed and the next slab is on its supports. This is when line, level and curing matter most, because everything after it depends on them.', cover: CUT.home, gallery: [g(CUT.home, 'Brickwork and scaffolding'), g(CUT.villa, 'Slab formwork'), g(IMG.site, 'Mixing on site')]},
  {id: 'sample-kitchen', title: 'Sea-green modular kitchen', category: 'Interiors', scope: 'Modular kitchen', summary: 'A U-shaped kitchen with dark counters, white lofts and lit work surfaces.', story: 'Three full walls of storage keep the counters clear. Lights under the wall units brighten the work surface, and white lofts carry the storage up to the ceiling without making the room feel smaller.', cover: IMG.kitchen, gallery: [g(IMG.kitchen, 'U-shaped layout'), g(IMG.island, 'Island option')]},
  {id: 'sample-pooja', title: 'Carved mandir and pooja room', category: 'Interiors', scope: 'Pooja room', summary: 'A carved wooden mandir, and a lit pooja room with wood and jaali panels.', story: 'Two ways to make room for prayer at home: a free-standing carved mandir with glass sides, or a dedicated room with backlit panels and niches.', cover: IMG.pooja, gallery: [g(IMG.pooja, 'Pooja room with lit niches'), g(CUT.mandir, 'Carved wooden mandir')]},
  {id: 'sample-tv', title: 'Three TV walls', category: 'Interiors', scope: 'Living rooms', summary: 'Blue marble, dark wood and lit timber diamonds.', story: 'The same job done three ways: a marble-look wall with a fluted recess, a dark wood unit with lit side shelves, and a grey wall with timber diamonds and a floating console.', cover: IMG.tvMarble, gallery: [g(IMG.tvMarble, 'Marble-look wall'), g(IMG.tvWood, 'Wood unit with lit shelves'), g(IMG.tvWall, 'Timber diamonds')]},
  {id: 'sample-office', title: 'Walnut home office', category: 'Office', scope: 'Office interiors', summary: 'A long timber desk, fluted panelling and warm shelf lighting.', story: 'The desk faces into the room with the window to one side, so there is daylight without glare on the screen. Closed cabinets keep papers out of sight below the lit shelves.', cover: IMG.desk, gallery: [g(CUT.office, 'The whole room'), g(IMG.desk, 'Desk and panelling'), g(IMG.shelves, 'Lit shelves'), g(IMG.study, 'Study room option')]}
].map((p, i) => ({...p, order: i + 1, published: true, sample: true}));
const SAMPLE_GALLERY = [
  [IMG.loungeTv, 'Fluted TV wall', 'Living'], [CUT.turnkey, 'From brickwork to home', 'Construction'], [IMG.kitchen, 'Sea-green kitchen', 'Kitchen'], [CUT.wardrobe, 'Wardrobe with lit shelves', 'Wardrobes'],
  [IMG.tvMarble, 'Marble-look TV wall', 'Living'], [CUT.mandir, 'Carved wooden mandir', 'Pooja'], [CUT.after, 'Renovated elevation', 'Renovation'], [IMG.loungeSofa, 'Curved sofa and stone table', 'Living'],
  [CUT.villa, 'Slab formwork on site', 'Construction'], [IMG.dining, 'Dining with jaali screen', 'Dining'], [IMG.desk, 'Walnut desk', 'Office'], [IMG.pooja, 'Pooja room with lit niches', 'Pooja'],
  [IMG.wardrobeOpen, 'Open wardrobe', 'Wardrobes'], [IMG.island, 'Kitchen island', 'Kitchen'], [CUT.before, 'Before renovation', 'Renovation'], [IMG.tvWood, 'Wood TV unit', 'Living'],
  [CUT.home, 'Two-storey home on site', 'Construction'], [IMG.shelves, 'Lit shelves', 'Office'], [IMG.tvWall, 'Timber diamond wall', 'Living'], [IMG.study, 'Study room', 'Office'],
  [IMG.entrance, 'New entrance', 'Renovation'], [CUT.living, 'Living, dining and kitchen', 'Living']
].map(([url, caption, category], i) => ({id: 'sg' + i, url, caption, category, order: i + 1, published: true, sample: true}));

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const safeUrl = u => (typeof u === 'string' && (/^https:\/\//.test(u) || /^\/(assets|uploads)\//.test(u))) ? u : '';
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
  S.content = mergeContent(s?.content);
  S.pricing = mergeDeep(DEF_PRICING, s?.pricing);
  S.projects = (s?.projectsSaved ? s.projects : SAMPLE_PROJECTS).filter(p => p.published !== false).sort(byOrder);
  S.gallery = (s?.gallerySaved ? s.gallery : SAMPLE_GALLERY).filter(p => p.published !== false).sort(byOrder);
}
async function load() {
  // Pages from our server carry their data, so nothing has to be fetched before the first paint.
  const ready = $('site-data');
  if (ready) applySite(JSON.parse(ready.textContent));
  else try { applySite(await api('site')); } catch { applySite(null); }
  S.loaded = true; subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
}
const saveLead = item => api('lead', item);

/* ---------- layout ---------- */
const PAGES = [['/', 'Home'], ['/about', 'Studio'], ['/services', 'Services'], ['/construction', 'Construction'], ['/projects', 'Projects'], ['/gallery', 'Gallery'], ['/contact', 'Contact']];
const bn = () => (tc(S.content.brand || 'Vaali') + ' ' + tc(S.content.brandSub || '').replace(/\bAnd\b/g, 'and')).trim();
const waLink = text => { let n = digits(S.content.whatsapp || S.content.phone); if (n.length === 10) n = '91' + n; return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : ''; };
// One image per theme; site.css shows the matching one.
const themed = (name, w, h, alt = '') => ['', '-dark'].map(t => `<img class="${t ? 'on-dark' : 'on-light'}" src="/assets/img/brand/${name}${t}.webp" width="${w}" height="${h}" alt="${esc(alt)}">`).join('');
// The logo artwork spells out VAALI, Design and Build, so a different name set in the admin falls back to text.
const ownArt = c => c.brand === DEF_CONTENT.brand;
const logoHTML = c => safeUrl(c.logo) ? `<img src="${esc(c.logo)}" alt="${esc(bn())}">` : `<span class="mark">${themed('mark', 419, 240)}</span><span class="name">${ownArt(c) ? themed('name-full', 768, 242) : `<b>${esc(c.brand || 'VAALI')}</b>`}</span>`;
// Letters set apart one by one, so the line can be stretched to the exact width of the word above it.
const spread = t => [...String(t).trim().toUpperCase()].map(ch => ch === ' ' ? '<i></i>' : `<span>${esc(ch)}</span>`).join('');
// The large footer name. Each letter is drawn (Syne, 640 high) so that the value it stands for can sit under it at the letter's exact width.
const LETTERS = {V: [1120, 'M388 640 0 0H282L613 615H511L842 0H1120L736 640Z'], A: [1140, 'M224 543V393H908V543ZM0 640 429 0H707L1140 640H865L494 67H643L275 640Z'], L: [833, 'M250 0V450H833V640H0V0Z'], I: [250, 'M0 0H250V640H0Z']};
function bigName(c) {
  const name = c.brand || 'VAALI', words = String(c.pages.home.heroLabel || '').split('|').map(w => w.trim()).filter(Boolean);
  if (!ownArt(c)) return `<div class="wordmark">${esc(name)}</div>`;
  const fits = words.length === name.length && words.every((w, i) => w[0].toUpperCase() === name[i]);
  return `<svg width="0" height="0" style="position:absolute"><linearGradient id="wmfill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="640"><stop class="wm1"/><stop class="wm2" offset="1"/></linearGradient></svg>
    <div class="wletters">${[...name].map((ch, i) => `<div class="wl ${ch === 'I' ? 'thin' : ''}"><svg viewBox="0 0 ${LETTERS[ch][0]} 640"><path fill="url(#wmfill)" d="${LETTERS[ch][1]}"/></svg>${fits ? `<div class="wword">${[...words[i]].map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>`;
}
function setMenu(open) {
  const l = $('links'), b = $('burger');
  if (!l || !b) return;
  l.classList.toggle('open', open); document.body.classList.toggle('menu', open);
  b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
}
// A tap outside the open phone menu, or Escape, closes it.
document.addEventListener('click', e => { if (document.body.classList.contains('menu') && (!e.target.closest('#nav') || e.target.closest('.links a'))) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { setMenu(false); $('burger').focus(); } });
function renderChrome() {
  const c = S.content, page = document.body.dataset.page;
  const cur = {home: '/', about: '/about', services: '/services', service: '/services', construction: '/construction', projects: '/projects', project: '/projects', gallery: '/gallery', contact: '/contact'}[page];
  const logo = logoHTML(c);
  $('nav').innerHTML = `<div class="wrap"><a class="logo" href="/" aria-label="${esc(bn())} home">${logo}</a>
    <nav class="links" id="links" aria-label="Main">${PAGES.map(([h, l]) => `<a href="${h}" ${h === cur ? 'aria-current="page"' : ''}>${l}</a>`).join('')}<div class="mcta"><a class="btn ghost" href="/contact">Book a visit</a><a class="btn" href="/quote">Instant quote</a></div></nav>
    <div class="cta">${themeBtn()}<a class="btn sm ghost hide-sm" href="/contact">Book a visit</a><a class="btn sm hide-xs" href="/quote">Instant quote</a>
    <button class="round burger" id="burger" aria-label="Menu" aria-expanded="false"><svg class="bo" width="18" height="12" viewBox="0 0 18 12"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" stroke-width="1.6"/></svg><svg class="bx" width="16" height="16" viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div></div>`;
  $('burger').onclick = () => setMenu(!$('links').classList.contains('open'));
  const tel = digits(c.phone);
  const soc = [['Instagram', c.instagram], ['Facebook', c.facebook], ['YouTube', c.youtube], ['Pinterest', c.pinterest]].filter(s => safeUrl(s[1]));
  $('footer').innerHTML = `<div class="wrap">
    <h2 class="bigline">${esc(c.footerTitle1)} <em>${esc(c.footerTitle2)}</em></h2>
    <div class="actions"><a class="btn" href="/quote">Get an instant quote <span class="dot">→</span></a><a class="btn ghost" href="/contact">Book a site visit</a></div>
    <div class="fcols">
      <div class="flogo">${logo}${c.tagline ? `<span class="tagline">${esc(c.tagline)}</span>` : ''}</div>
      <div><h4>Explore</h4>${PAGES.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="/quote">Instant quote</a></div>
      <div><h4>Services</h4>${(c.pages.services.items || []).map(s => `<a href="${esc(svcHref(s))}">${esc(s.name)}</a>`).join('')}</div>
      <div><h4>Contact</h4>${tel ? `<a href="tel:+${tel}">${esc(c.phone)}</a>` : ''}${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}<span>${esc(c.address)}</span><span>${esc(c.hours)}</span></div>
      ${soc.length ? `<div><h4>Follow</h4>${soc.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div>` : ''}
    </div>
    <div class="lockup" aria-hidden="true">${bigName(c)}${c.brandSub ? `<div class="wsub">${spread(c.brandSub)}</div>` : ''}${c.tagline ? `<div class="wtag">${c.tagline.split('|').map(x => `<span>${esc(x.trim())}</span>`).join('<i></i>')}</div>` : ''}</div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${esc(bn())}. All rights reserved.</span><span>Design, maintenance and SEO by <a href="https://www.liuantum.com" target="_blank" rel="noopener">Liuantum LLP</a></span><span><a href="/admin">Admin</a></span></div></div>`;
  const wa = waLink(`Hi ${bn()}, I'd like to talk about my space.`);
  bottomNav(c, tel, wa, page);
  const w = $('wa');
  if (w) { w.hidden = !wa; if (wa) w.href = wa; }
  // The server already wrote this page's own title and description (api/_seo.js).
  if (!$('site-data')) {
    const t = document.body.dataset.title;
    document.title = (t ? t + ' · ' : '') + bn();
    document.querySelector('meta[name=description]')?.setAttribute('content', c.seoDescription || '');
  }
}
/* ---------- theme ---------- */
const getTheme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('vaali-theme', t); } catch {}
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#12110F' : '#FDF4EA');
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
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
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
// A service that names a whole page as its link, such as /construction, uses that page. Every other service has its own.
const svcHref = s => /^\/[\w-]+$/.test(s.link || '') ? s.link : '/services/' + slug(s.name);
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

window.V = {IC, setTheme, getTheme, themeBtn, IMG, CUT, isCut, DEF_CONTENT, DEF_PRICING, SAMPLE_PROJECTS, SAMPLE_GALLERY, S, api, load, onData, saveLead, calcQuote, esc, safeUrl, inr, lakh, digits, tc, mergeDeep, mergeContent, logoHTML, fmtDate, newId, $, bn, waLink, renderChrome, reveal, tilt, parallax, toast, lightbox, slug, svcHref, byOrder};
}
