// What search engines read: each page's title, description, address and structured data, plus robots.txt and sitemap.xml.
import {readFile} from 'node:fs/promises';
import {siteData} from './site.js';
import {hasStore} from './_lib.js';
import {renderPage} from './_render.js';

const DOMAIN = 'vaalienterprises.com';
// Who designs, maintains and does the SEO for this website.
const MAKER = {'@type': 'Organization', name: 'Liuantum LLP', url: 'https://www.liuantum.com'};
const root = new URL('../', import.meta.url);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const cut = (s, n = 160) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…'; };

// The site's address. SITE_URL wins. vaalienterprises.com with or without www counts as one site, the one without www.
export function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '');
  const host = String(req.headers.host || '').toLowerCase();
  if (!/^[a-z0-9.-]+(:\d+)?$/.test(host) || host === DOMAIN || host === 'www.' + DOMAIN) return 'https://' + DOMAIN;
  return (/^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? 'http://' : 'https://') + host;
}

// Never lets a slow database hold up a page: after 2.5 seconds it is shown with the standard content.
async function load() {
  if (!hasStore()) return {data: {configured: false}, ok: true};
  let timer;
  try {
    const data = await Promise.race([siteData(), new Promise((_, no) => { timer = setTimeout(() => no(new Error('Database is slow')), 2500); })]);
    return {data, ok: true};
  } catch (e) { console.error('Page data:', e.message); return {data: {configured: false}, ok: false}; }
  finally { clearTimeout(timer); }
}

const PAGES = {
  about: ['Studio', 'Interior Design & Construction Studio in Bengaluru', 'Meet Vaali Design and Build, an interior design and construction studio in Bengaluru. How we work, how your interiors are made and what we promise.'],
  services: ['Services', 'Interior & Construction Services in Bengaluru', 'Home interiors, modular kitchens, wardrobes, office interiors, house construction, renovation and turnkey projects in Bengaluru, from one studio.'],
  construction: ['Construction', 'House Construction Company in Bengaluru', 'House construction in Bengaluru (Bangalore): planning, structure, services, finishing and interiors with one team, one agreement and clear payment stages.'],
  projects: ['Projects', 'Interior & Construction Designs and Projects', 'Homes, rooms and workspaces by Vaali Design and Build across interiors, construction, renovation and turnkey work in Bengaluru.'],
  gallery: ['Gallery', 'Interior Design & Construction Photo Gallery', 'Photos of TV walls, modular kitchens, wardrobes, pooja rooms, offices and buildings to help you picture your own home.'],
  quote: ['Instant quote', 'Interior Design Cost Calculator, Bengaluru', 'Get an instant interiors estimate for a 1, 2, 3 or 4 BHK home, single rooms or an office. Pick rooms, finish and scope, and see the budget in two minutes.'],
  contact: ['Contact', 'Contact Interior Designers & Builders in Bengaluru', 'Book a site visit or call Vaali Design and Build in SR Nagar, Bengaluru, about interiors, construction, renovation or a turnkey home.']
};

function business(base, r) {
  const {V} = r, c = V.S.content, name = V.bn(), abs = u => u.startsWith('/') ? base + u : u;
  const at = /^(.*?),\s*([^,\d]+?)\s*[-,]?\s*(\d{6})$/.exec(String(c.address || '').trim()), tel = V.digits(c.phone);
  return {
    '@type': 'GeneralContractor', '@id': base + '/#business', name, url: base + '/', description: c.seoDescription || undefined, slogan: 'From concept to completion',
    logo: abs(V.safeUrl(c.logo) || '/assets/img/brand/icon-180.png'), image: base + '/assets/img/share.jpg',
    telephone: tel ? '+' + (tel.length === 10 ? '91' + tel : tel) : undefined, email: c.email || undefined,
    address: at ? {'@type': 'PostalAddress', streetAddress: at[1], addressLocality: at[2], addressRegion: /beng|bang/i.test(at[2]) ? 'Karnataka' : undefined, postalCode: at[3], addressCountry: 'IN'} : c.address || undefined,
    hasMap: V.safeUrl(c.mapLink) || undefined, areaServed: {'@type': 'City', name: 'Bengaluru'},
    sameAs: [c.instagram, c.facebook, c.youtube, c.pinterest].filter(V.safeUrl),
    hasOfferCatalog: {'@type': 'OfferCatalog', name: 'Interior and construction services', itemListElement: (c.pages.services.items || []).map(s => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name: s.name, url: base + V.svcHref(s)}}))}
  };
}

// Everything in <head> that depends on the page, and its HTTP status.
function describe(page, url, r, base) {
  const {V, VG} = r, c = V.S.content, name = V.bn(), abs = u => u.startsWith('/') ? base + u : u;
  const m = {status: 200, path: url.pathname, title: name, text: c.seoDescription, image: '/assets/img/share.jpg', crumbs: [], extra: []};
  if (page === 'home') m.title = 'Interior Designers & Builders in Bengaluru';
  else if (page === 'service') {
    const s = (c.pages.services.items || []).find(x => V.svcHref(x) === url.pathname);
    if (!s) return {...m, status: 404, title: 'Page not found', noindex: true};
    const g = VG[V.slug(s.name)] || {};
    m.title = g.seoTitle || s.name + ' in Bengaluru'; m.text = g.seoText || s.text; m.image = V.safeUrl(s.image) || m.image;
    m.crumbs = [['Services', '/services'], [s.name, url.pathname]];
    m.extra = [{'@type': 'Service', name: s.name, serviceType: s.name, description: m.text, url: base + url.pathname, image: abs(m.image), provider: {'@id': base + '/#business'}, areaServed: {'@type': 'City', name: 'Bengaluru'}}];
  } else if (page === 'project') {
    const p = V.S.projects.find(x => x.id === url.searchParams.get('id'));
    if (!p) return {...m, status: 404, title: 'Project not found', noindex: true};
    m.path = '/project?id=' + encodeURIComponent(p.id); m.title = p.title + (p.location ? ', ' + p.location : '');
    m.text = p.summary || p.story; m.image = V.safeUrl(p.cover) || V.safeUrl(p.gallery?.[0]?.url) || m.image;
    m.crumbs = [['Projects', '/projects'], [p.title, m.path]];
    m.noindex = !!p.sample; // design ideas, not finished work
  } else if (PAGES[page]) { const [crumb, t, d] = PAGES[page]; m.title = t; m.text = d; m.crumbs = [[crumb, url.pathname]]; }
  else return {...m, status: 404, title: 'Page not found', noindex: true};
  return m;
}

function head(m, r, base) {
  const {V} = r, name = V.bn(), url = base + m.path, image = m.image.startsWith('/') ? base + m.image : m.image, title = m.title === name ? name : m.title + ' | ' + name, text = cut(m.text);
  const graph = [business(base, r), {'@type': 'WebSite', '@id': base + '/#website', url: base + '/', name, alternateName: V.tc(V.S.content.brand), publisher: {'@id': base + '/#business'}, creator: MAKER, inLanguage: 'en-IN'}, ...m.extra];
  if (m.crumbs.length) graph.push({'@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...m.crumbs].map(([n, p], i) => ({'@type': 'ListItem', position: i + 1, name: n, item: base + p}))});
  // The studio can paste the whole <meta> tag from Search Console or only its code.
  const v = String(V.S.content.googleVerify || ''), code = /content=["']([\w-]+)["']/.exec(v)?.[1] || /^\s*([\w-]{20,})\s*$/.exec(v)?.[1];
  const prop = (k, v) => `<meta property="${k}" content="${esc(v)}">`;
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
${m.noindex ? '<meta name="robots" content="noindex, follow">' : `<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${esc(url)}">`}${code ? `\n<meta name="google-site-verification" content="${code}">` : ''}
${prop('og:type', 'website')}${prop('og:site_name', name)}${prop('og:locale', 'en_IN')}${prop('og:title', title)}${prop('og:description', text)}${prop('og:url', url)}${prop('og:image', image)}
<meta name="author" content="${MAKER.name}, ${MAKER.url}">
<meta name="twitter:card" content="summary_large_image">
${m.status === 200 ? `<script type="application/ld+json">${json({'@context': 'https://schema.org', '@graph': graph})}</script>\n` : ''}<noscript><style>.rv{opacity:1;transform:none}</style></noscript>`;
}
const json = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');

const files = new Map();
const template = async n => { if (!files.has(n)) files.set(n, await readFile(new URL(n + '.html', root), 'utf8')); return files.get(n); };

// Fills <name>.html with its real content. If anything goes wrong the plain file is sent, which the browser fills by itself.
export async function sendPage(req, res, name, status = 200) {
  const html = await template(name);
  res.set({'Cache-Control': 'no-cache', 'CDN-Cache-Control': 'no-store'});
  try {
    const page = /data-page="(\w+)"/.exec(html)[1], url = new URL(req.originalUrl, 'http://site'), {data, ok} = await load();
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '');
    const r = renderPage(page, url, data), base = siteUrl(req), m = describe(page, url, r, base);
    const out = html
      .replace(/<meta (name="description"|property="og:)[^>]*>\n/g, '').replace(/<title>[\s\S]*?<\/title>/, () => head(m, r, base))
      .replace(/(<header[^>]*id="nav"[^>]*>)<\/header>/, (_, a) => a + r.nav + '</header>')
      .replace(/(<main id="main">)[\s\S]*?<\/main>/, (_, a) => a + r.main + '</main>')
      .replace(/(<footer[^>]*id="footer"[^>]*>)<\/footer>/, (_, a) => a + r.footer + '</footer>')
      // Without fresh data the browser asks for it once more.
      .replace('<script src="/assets/js/quotation.js">', x => (ok ? `<script type="application/json" id="site-data">${json(data)}</script>\n` : '') + x);
    res.status(status === 200 ? m.status : status).type('html').send(out);
  } catch (e) { console.error('Page:', e.message); res.status(status).type('html').send(html); }
}

export function robots(req, res) {
  res.type('txt').send(`User-agent: *\nAllow: /\nDisallow: /api/\nAllow: /api/site\n\nSitemap: ${siteUrl(req)}/sitemap.xml\n`);
}
export async function sitemap(req, res) {
  const {data, ok} = await load(), base = siteUrl(req);
  if (!ok) return res.status(503).set('Retry-After', '600').type('txt').send('Try again soon');
  const {V} = renderPage('home', new URL('http://site/'), data);
  const paths = new Set(['/', '/services', '/construction', ...(V.S.content.pages.services.items || []).map(V.svcHref), '/about', '/projects', '/gallery', '/quote', '/contact', ...V.S.projects.filter(p => !p.sample).map(p => '/project?id=' + encodeURIComponent(p.id))]);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...paths].map(p => `<url><loc>${esc(base + p)}</loc></url>`).join('\n')}\n</urlset>\n`);
}
// Services whose page is somewhere else, such as Construction Services at /construction.
export async function serviceMoved(req) {
  const {V} = renderPage('home', new URL('http://site/'), (await load()).data);
  const s = (V.S.content.pages.services.items || []).find(x => V.slug(x.name) === req.params.slug);
  return s && V.svcHref(s) !== '/services/' + req.params.slug ? V.svcHref(s) : '';
}
