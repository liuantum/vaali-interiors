/* Vaali Design and Build — page renderers */
{
const {S, CUT, esc, safeUrl, inr, lakh, digits, $, bn, waLink, calcQuote, saveLead, newId, reveal, tilt, parallax, toast, lightbox, slug, svcHref} = V;
const C = () => S.content, P = k => S.content.pages[k] || {};
const img = (u, alt = '', lazy = true) => safeUrl(u) ? `<img ${V.isCut(u) ? 'class="whole" ' : ''}src="${esc(u)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async">` : '';
const title = (a, b, tag = 'h2') => `<${tag}>${esc(a)} <em>${esc(b)}</em></${tag}>`;
// kicker: the plain name of what the page offers, part of the main heading above the slogan.
const phead = (k, cut, crumb, kicker = '') => { const p = P(k); return `<section class="phead ${cut ? 'pic' : ''}"><div class="deco"></div><div class="wrap"><div class="crumbs"><a href="/">Home</a> / ${esc(crumb)}</div>${title(p.title1, p.title2, 'h1').replace('<h1>', kicker ? `<h1><span class="label">${esc(kicker)} </span>` : '<h1>')}<p class="lead">${esc(p.intro)}</p></div>${cut ? `<img class="cutout cut float" src="${cut}" alt="" aria-hidden="true">` : ''}</section>`; };
const lines = v => String(v || '').split('\n').map(x => x.trim()).filter(Boolean);
const ticks = v => `<ul class="inc">${lines(v).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const visit = type => '/contact' + (type ? '?type=' + encodeURIComponent(type) : '');
const minFinish = () => S.pricing.finishes[0]?.mult || 1;
const coverOf = p => safeUrl(p.cover) || safeUrl(p.gallery?.[0]?.url) || '';
const projCard = p => `<a class="pcard rv tilt" href="/project?id=${encodeURIComponent(p.id)}"><div class="ph">${img(coverOf(p), p.title)}</div>${p.category ? `<span class="tag glass">${esc(p.category)}</span>` : ''}<div class="info glass"><h3>${esc(p.title)}</h3><div class="meta">${[p.location, p.area && Number(p.area).toLocaleString('en-IN') + ' sq ft', p.year].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div></div></a>`;
// Services as picture tiles on a grid of 4 columns (2 on phones). Every third tile is double width; more are widened from the end so the last row is always full.
function svcTiles(items) {
  const wide = items.map((_, i) => i % 3 === 0);
  for (let k = items.length - 1; k >= 0 && (items.length + wide.filter(Boolean).length) % 4; k--) wide[k] = true;
  let cuts = 0;
  return `<div class="tiles">${items.map((s, i) => {
    const cut = V.isCut(s.image), tone = cut ? ['ink', 'sand', 'copper'][cuts++ % 3] : 'photo';
    // the middle row has its wide tile on the right
    const right = i % 9 === 3 && wide[i + 1] === false && wide[i + 2] === false;
    return `<a class="tile rv ${tone}${wide[i] ? ' wide' : ''}${right ? ' right' : ''}" href="${esc(svcHref(s))}">
      <div class="pic">${img(s.image)}</div><span class="go" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
      <div class="tx"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div></a>`;
  }).join('')}</div>`;
}
const steps = (list = C().process) => `<ol class="steps rv">${(list || []).map((s, i) => `<li><div class="node">${i + 1}</div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`;
const mats = () => `<div class="mats rv">${(C().materials || []).map(m => `<div class="mat tilt"><div class="sw tx-${esc(m.tx || 'linen')}"></div><div class="t"><b>${esc(m.name)}</b><span>${esc(m.text)}</span></div></div>`).join('')}</div>`;
const quotesBlock = () => { const t = (C().testimonials || []).filter(x => x.quote); return t.length ? `<section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Client words</div>${title('Homes that', 'feel right')}</div></div><div class="quotes">${t.map(x => `<figure class="tq rv"><blockquote>“${esc(x.quote)}”</blockquote><cite>${esc(x.name)}${x.place ? ', ' + esc(x.place) : ''}</cite></figure>`).join('')}</div></div></section>` : ''; };
const statsBlock = () => { const st = (C().stats || []).filter(s => s.value); return st.length ? `<div class="stats">${st.map(s => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''; };
const faqBlock = (list = C().faqs) => { const f = (list || []).filter(x => x.q); return f.length ? `<section class="band"><div class="wrap split"><div class="rv"><div class="label">Questions</div>${title('Good to', 'know')}<p class="big" style="margin-top:20px">Still wondering about something? <a href="/contact">Ask us directly.</a></p></div><div class="faq rv">${f.map(x => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('')}</div></div></section>` : ''; };
const ctaBand = () => { const h = P('home'); return `<section class="band"><div class="wrap"><div class="ctaband rv"><div class="circle"></div><div><div class="label">Instant quotation</div>${title(h.ctaTitle1, h.ctaTitle2)}<p class="big" style="margin:18px 0 28px;max-width:44ch">${esc(h.ctaText)}</p><div class="actions"><a class="btn" href="/quote">Start my estimate <span class="dot">→</span></a><a class="btn ghost" href="/contact">Talk to us</a></div></div><div></div><img class="cut float" src="${CUT.after}" alt="" aria-hidden="true"></div></div></section>`; };
const visitBand = () => `<section class="band"><div class="wrap"><div class="ctaband rv"><div class="circle"></div><div><div class="label">Site visit</div>${title('Have a plot', 'or an old house?')}<p class="big" style="margin:18px 0 28px;max-width:44ch">Tell us where it is and what you have in mind. We will visit, measure and come back with an itemised quotation.</p><div class="actions"><a class="btn" href="${visit('Construction Services')}">Book a site visit <span class="dot">→</span></a>${C().phone ? `<a class="btn ghost" href="tel:+${digits(C().phone)}">${esc(C().phone)}</a>` : ''}</div></div><div></div><img class="cut float" src="${CUT.home}" alt="" aria-hidden="true"></div></div></section>`;
const warranty = () => C().warrantyValue ? `<div class="warranty"><b>${esc(C().warrantyValue)}</b><span>${esc(C().warrantyLabel)}</span></div>` : '';
// Before and after pictures in one frame, split by a handle the visitor drags.
const compare = (a, b) => safeUrl(a) && safeUrl(b) ? `<div class="compare rv" style="--x:50%"><img class="after" src="${esc(b)}" alt="After renovation" loading="lazy"><img class="before" src="${esc(a)}" alt="Before renovation" loading="lazy"><span class="tag glass">Before</span><span class="tag glass r">After</span><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="Compare before and after"></div>` : '';
document.addEventListener('input', e => { const c = e.target.closest('.compare'); if (c) c.style.setProperty('--x', e.target.value + '%'); });

const renovation = (cls = '', id = '') => { const k = P('construction'); return `<section class="band ${cls}" ${id ? `id="${id}"` : ''}><div class="wrap split">
    ${compare(k.renoBefore, k.renoAfter)}
    <div class="rv"><div class="label">Renovation</div>${title(k.renoTitle1, k.renoTitle2)}<p class="big" style="margin-top:24px">${esc(k.renoText)}</p>${ticks(k.renoList)}<div class="actions"><a class="btn" href="${visit('Renovation & Remodelling')}">Plan my renovation</a></div></div>
  </div></section>`; };

/* ---------- home ---------- */
// "Value | Assurance | ...": each word on its own, so its first letter can stand out and spell VAALI.
const valuesLine = t => String(t || '').includes('|') ? `<span class="vwords">${t.split('|').map(w => `<span>${esc(w.trim())}</span>`).join('<i>|</i>')}</span>` : esc(t);
function home() {
  const h = P('home'), c = C();
  const projs = [...S.projects.filter(p => p.featured), ...S.projects.filter(p => !p.featured)].slice(0, 3);
  const gal = S.gallery.slice(0, 6);
  return `
  <section class="hero"><div class="wrap">
    <div class="rv"><div class="label herovals">${valuesLine(h.heroLabel)}</div>${title(h.heroTitle1, h.heroTitle2, 'h1').replace('<h1>', '<h1>').replace(' <em>', '<br><em>')}
      <p class="lead">${esc(h.heroText)}</p>
      <div class="actions"><a class="btn" href="/quote">Get an instant quote <span class="dot">→</span></a><a class="btn ghost" href="/projects">See our work</a></div>
      <div class="chips">${(h.heroChips || []).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>
    <div class="stage rv" id="stage">
      <div class="scene">
        <div class="layer sun float b" data-depth=".2"></div>
        <svg class="layer ring spin" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--brass2)" stroke-dasharray="2 5"/><circle cx="50" cy="4" r="4" fill="var(--brass)"/></svg>
        <div class="layer halo" data-depth=".3"></div>
        <img class="layer cut cut-main" data-depth="1" src="${esc(safeUrl(h.heroCutout) || CUT.turnkey)}" alt="Home shown half under construction and half finished with interiors">
        ${h.cardValue ? `<div class="layer herocard glass float" data-depth=".7"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="var(--solid)"/><path d="M13 21l5 5 9-11" stroke="var(--on-solid)" stroke-width="2.4" fill="none"/></svg><div><b>${esc(h.cardValue)}</b><span>${esc(h.cardLabel)}</span></div></div>` : ''}
        ${c.warrantyValue ? `<div class="layer herocard warr glass float b" data-depth=".9"><div><b>${esc(c.warrantyValue)}</b><span>${esc(c.warrantyLabel)}</span></div></div>` : ''}
      </div>
    </div></div></section>
  <div class="marquee" aria-hidden="true"><div class="track">${(() => { const it = (P('services').items || []).map(s => `<span>${esc(s.name)}</span>`).join(''); return it + it; })()}</div></div>
  <section class="band"><div class="wrap split">
    <div class="collage rv" aria-hidden="true"><div class="a arch">${img(h.introImage1)}</div><div class="b">${img(h.introImage2)}</div><div class="c">${img(h.introImage3)}</div><img class="cut float" src="${esc(safeUrl(h.introCutout) || CUT.wardrobe)}" alt=""><div class="sq"></div></div>
    <div class="rv"><div class="label">About the studio</div>${title(h.introTitle1, h.introTitle2)}<p class="big" style="margin-top:24px">${esc(h.introText)}</p><a class="textlink" href="/about">Meet the studio →</a>${statsBlock()}</div>
  </div></section>
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">Services</div>${title(h.servicesTitle1, h.servicesTitle2)}</div><a class="btn ghost" href="/services">All services</a></div>
    ${svcTiles(P('services').items || [])}</div></section>
  <section class="band"><div class="wrap split rev">
    <div class="bigcut rv">${img(h.buildImage, 'House under construction')}</div>
    <div class="rv"><div class="label">Construction</div>${title(h.buildTitle1, h.buildTitle2)}<p class="big" style="margin-top:24px">${esc(h.buildText)}</p>${ticks((P('construction').stages || []).map(s => s.name).join('\n'))}<div class="actions"><a class="btn" href="/construction">How we build</a><a class="btn ghost" href="${visit('Construction Services')}">Book a site visit</a></div></div>
  </div></section>
  ${renovation('alt')}
  <section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Projects</div>${title(h.projectsTitle1, h.projectsTitle2)}</div><a class="btn ghost" href="/projects">View all projects</a></div>
    <div class="pgrid swipe">${projs.map(projCard).join('')}</div>${S.projects.some(p => p.sample) ? '<p class="fine" style="margin-top:20px">Design ideas and sample work, shown until our finished projects are added.</p>' : ''}</div></section>
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">How it works</div>${title('From first meeting', 'to keys in hand')}</div></div>${steps()}</div></section>
  ${ctaBand()}
  ${gal.length ? `<section class="band white"><div class="wrap"><div class="head rv"><div><div class="label">Gallery</div>${title(h.galleryTitle1, h.galleryTitle2)}</div><a class="btn ghost" href="/gallery">Open gallery</a></div>
    <div class="masonry" id="gal">${gal.map((g, i) => `<figure class="rv" tabindex="0" data-i="${i}">${img(g.url, g.caption)}${g.caption ? `<figcaption class="glass">${esc(g.caption)}</figcaption>` : ''}</figure>`).join('')}</div></div></section>` : ''}
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">Materials & finishes</div>${title('Chosen to be', 'touched every day')}</div><p>We source samples for every project so you can see and feel each finish before it is made.</p></div>${mats()}</div></section>
  ${quotesBlock()}${faqBlock()}`;
}

const stageCards = list => `<div class="stages ${(list || []).length === 4 ? 'n4' : ''}">${(list || []).filter(x => x.name).map((x, i) => `<div class="stagec rv"><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div>`;

/* ---------- construction ---------- */
function construction() {
  const k = P('construction');
  return `${phead('construction', CUT.villa, 'Construction', 'House construction in Bengaluru')}
  <section class="band" style="padding:20px 0 72px"><div class="wrap"><div class="actions rv"><a class="btn" href="${visit('Construction Services')}">Book a site visit <span class="dot">→</span></a><a class="btn ghost" href="#renovation">Renovation</a><a class="btn ghost" href="#turnkey">Turnkey</a></div></div></section>
  <section class="band alt"><div class="wrap"><div class="split"><div class="rv"><div class="label">New homes</div>${title(k.startTitle1, k.startTitle2)}<p class="big" style="margin-top:24px">${esc(k.startText)}</p></div><div class="bigcut rv">${img(k.startImage, 'Two-storey home under construction')}</div></div>
    <div style="margin-top:56px">${stageCards(k.stages)}</div></div></section>
  <section class="band"><div class="wrap"><div class="head rv"><div><div class="label">On site</div>${title(k.processTitle1, k.processTitle2)}</div></div>${steps(k.process)}</div></section>
  <section class="band alt"><div class="wrap split rev"><div class="rv"><div class="label">Quality</div>${title(k.promisesTitle1, k.promisesTitle2)}${ticks(k.promises)}</div><div class="simg rv"><div class="ph">${img(V.IMG.site, 'Mixing concrete on site')}</div></div></div></section>
  ${renovation('', 'renovation')}
  <section class="band alt" id="turnkey"><div class="wrap split rev"><div class="bigcut rv">${img(k.turnImage, 'House shown half built and half finished')}</div>
    <div class="rv"><div class="label">Turnkey</div>${title(k.turnTitle1, k.turnTitle2)}<p class="big" style="margin-top:24px">${esc(k.turnText)}</p>${ticks(k.turnList)}<div class="actions"><a class="btn" href="${visit('Turnkey Solutions')}">Talk about my project</a></div></div></div></section>
  ${faqBlock(k.faqs)}${visitBand()}`;
}

/* ---------- about ---------- */
function about() {
  const a = P('about');
  const team = (a.team || []).filter(t => t.name);
  return `${phead('about', null, 'Studio', 'Interior design and construction studio in Bengaluru')}
  <section class="band" style="padding-top:20px"><div class="wrap"><div class="pdhero rv ${V.isCut(a.image) ? 'open' : ''}">${img(a.image, '', false)}</div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap split rev">
    <div class="collage rv" aria-hidden="true"><div class="a arch">${img(a.image2)}</div><div class="b">${img(a.image3)}</div><div class="c">${img(a.image4)}</div><img class="cut float" src="${CUT.mandir}" alt="" style="width:30%;left:40%"><div class="sq"></div></div>
    <div class="rv"><div class="label">Who we are</div>${title(a.storyTitle1, a.storyTitle2)}<p class="big" style="margin-top:22px">${esc(a.story)}</p><p class="muted">${esc(a.story2)}</p>${statsBlock()}</div>
  </div></section>
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">What we value</div>${title('How we', 'work with you')}</div></div>
    <div class="svc four">${(a.values || []).map((v, i) => `<div class="scard rv tilt" style="padding:30px"><div class="node" style="width:54px;height:54px;border-radius:50%;background:var(--alt);display:grid;place-items:center;font-family:var(--serif);font-size:22px;color:var(--brass);margin-bottom:18px">${i + 1}</div><h3>${esc(v.name)}</h3><p style="margin-top:10px">${esc(v.text)}</p></div>`).join('')}</div></div></section>
  ${team.length ? `<section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Team</div>${title('The people', 'behind Vaali')}</div></div><div class="pgrid">${team.map(t => `<div class="rv"><div class="arch" style="aspect-ratio:4/5">${img(t.photo, t.name)}</div><h3 style="margin-top:16px">${esc(t.name)}</h3><p class="muted">${esc(t.role)}</p></div>`).join('')}</div></div></section>` : ''}
  <section class="band"><div class="wrap"><div class="head rv"><div><div class="label">At the factory</div>${title(a.makingTitle1, a.makingTitle2)}</div></div>${stageCards(a.making)}</div></section>
  <section class="band alt"><div class="wrap split"><div class="rv"><div class="label">Interiors</div>${title(a.promisesTitle1, a.promisesTitle2)}${ticks(a.promises)}${warranty()}</div><div class="bigcut rv">${img(CUT.wardrobe, 'Wardrobe with lit shelves')}</div></div></section>
  <section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Process</div>${title('From first meeting', 'to keys in hand')}</div></div>${steps()}</div></section>
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">Materials & finishes</div>${title('Chosen to be', 'touched every day')}</div></div>${mats()}</div></section>
  ${quotesBlock()}${ctaBand()}`;
}

/* ---------- services ---------- */
function services() {
  const items = P('services').items || [];
  return `${phead('services', CUT.living, 'Services', 'Interior and construction services in Bengaluru')}
  <section class="band" style="padding-top:10px"><div class="wrap">
    <div class="filters rv" style="margin-bottom:30px">${items.map(s => `<a class="chip" href="#${esc(slug(s.name))}" style="text-decoration:none">${esc(s.name)}</a>`).join('')}</div>
    ${items.map((s, i) => { const inc = /\n/.test(s.includes || '') ? lines(s.includes) : String(s.includes || '').split(',').map(x => x.trim()).filter(Boolean); return `<article class="sdetail" id="${esc(slug(s.name))}">
      ${V.isCut(s.image) ? `<div class="bigcut rv">${img(s.image, s.name)}</div>` : `<div class="simg rv"><div class="ph">${img(s.image, s.name)}</div>${safeUrl(s.cutout) ? `<img class="cut float" src="${esc(s.cutout)}" alt="" aria-hidden="true">` : ''}</div>`}
      <div class="rv"><div class="label">Service ${String(i + 1).padStart(2, '0')}</div><h2 style="font-size:clamp(34px,4vw,54px)">${esc(s.name)}</h2><p class="big" style="margin-top:18px">${esc(s.text)}</p>
      ${s.details ? `<p class="muted">${esc(s.details)}</p>` : ''}${inc.length ? `<ul class="inc">${inc.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <div class="actions">${s.quote ? `<a class="btn" href="/quote?preset=${encodeURIComponent(s.quote)}">Estimate this</a>` : `<a class="btn" href="${esc(visit(s.name))}">Book a site visit</a>`}<a class="btn ghost" href="${esc(svcHref(s))}">More about this<span class="vh"> service: ${esc(s.name)}</span></a></div></div></article>`; }).join('')}
  </div></section>
  <section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">Process</div>${title('From first meeting', 'to keys in hand')}</div></div>${steps()}</div></section>
  ${faqBlock()}${ctaBand()}`;
}

/* ---------- one service ---------- */
// The text comes from service-guide.js. What the studio writes in the admin is shown as well.
function service() {
  const items = P('services').items || [], at = items.findIndex(s => svcHref(s) === location.pathname.replace(/\/$/, ''));
  if (at < 0) return notfound();
  const s = items[at], g = VG[slug(s.name)] || {}, more = [1, 2, 3].map(n => items[(at + n) % items.length]).filter((x, i, a) => x !== s && a.indexOf(x) === i);
  const inc = String(s.includes || ''), cut = V.isCut(s.image);
  return `<section class="phead"><div class="deco"></div><div class="wrap"><div class="crumbs"><a href="/">Home</a> / <a href="/services">Services</a> / ${esc(s.name)}</div>${title(g.title1 || s.name, g.title2 || 'in Bengaluru', 'h1')}<p class="lead">${esc(g.intro || s.text)}</p>
    <div class="actions">${s.quote ? `<a class="btn" href="/quote?preset=${encodeURIComponent(s.quote)}">Get an instant estimate <span class="dot">→</span></a>` : `<a class="btn" href="${esc(visit(s.name))}">Book a site visit <span class="dot">→</span></a>`}${C().phone ? `<a class="btn ghost" href="tel:+${digits(C().phone)}">${esc(C().phone)}</a>` : ''}</div></div></section>
  <section class="band" style="padding-top:20px"><div class="wrap split">
    ${cut ? `<div class="bigcut rv">${img(s.image, s.name, false)}</div>` : `<div class="simg rv"><div class="ph">${img(s.image, s.name, false)}</div>${safeUrl(s.cutout) ? `<img class="cut float" src="${esc(s.cutout)}" alt="" aria-hidden="true">` : ''}</div>`}
    <div class="rv"><div class="label">What’s included</div>${title(g.storyTitle1 || s.name + ',', g.storyTitle2 || 'done properly')}${(g.story || [s.text]).map((t, i) => `<p class="${i ? 'muted' : 'big'}" style="margin-top:${i ? 14 : 22}px">${esc(t)}</p>`).join('')}${s.details ? `<p class="muted">${esc(s.details)}</p>` : ''}${ticks(/\n/.test(inc) ? inc : inc.split(',').join('\n'))}${/^\/[\w#-]/.test(s.link || '') ? `<a class="textlink" href="${esc(s.link)}">See how it works →</a>` : ''}</div>
  </div></section>
  ${g.points ? `<section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">Good to know first</div>${title(g.pointsTitle1, g.pointsTitle2)}</div></div>${stageCards(g.points)}</div></section>` : ''}
  <section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Process</div>${title('From first meeting', 'to keys in hand')}</div></div>${steps()}</div></section>
  ${more.length ? `<section class="band alt"><div class="wrap"><div class="head rv"><div><div class="label">More services</div>${title('Often planned', 'together')}</div><a class="btn ghost" href="/services">All services</a></div>${svcTiles(more)}</div></section>` : ''}
  ${faqBlock(g.faqs)}${ctaBand()}`;
}

/* ---------- projects ---------- */
let pf = 'All';
function projects() {
  return `${phead('projects', CUT.turnkey, 'Projects', 'Interiors, construction and renovation')}<section class="band" style="padding-top:10px"><div class="wrap"><div class="filters rv" id="filters" role="group" aria-label="Filter projects" style="margin-bottom:34px"></div><div class="pgrid" id="pgrid"></div>${S.projects.some(p => p.sample) ? '<p class="fine" style="margin-top:20px">Design ideas and sample work, shown until our finished projects are added.</p>' : ''}</div></section>${ctaBand()}`;
}
function fillProjects() {
  const cats = ['All', ...new Set(S.projects.map(p => p.category).filter(Boolean))];
  if (!cats.includes(pf)) pf = 'All';
  $('filters').innerHTML = cats.map(c => `<button aria-pressed="${c === pf}" data-f="${esc(c)}">${esc(c)}</button>`).join('');
  const list = S.projects.filter(p => pf === 'All' || p.category === pf);
  $('pgrid').innerHTML = list.length ? list.map(projCard).join('') : '<div class="empty">New projects are on their way.</div>';
  reveal(); tilt();
}

/* ---------- project detail ---------- */
function project() {
  const id = new URLSearchParams(location.search).get('id');
  const p = S.projects.find(x => x.id === id);
  if (!p) return `<section class="phead"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / <a href="/projects">Projects</a></div><h1>Project <em>not found</em></h1><p class="lead">It may have been moved. <a href="/projects">See all projects</a>.</p></div></section>`;
  document.body.dataset.title = p.title;
  const gal = (p.gallery || []).filter(x => safeUrl(x.url));
  const facts = [['Type', p.category], ['Location', p.location], ['Area', p.area && Number(p.area).toLocaleString('en-IN') + ' sq ft'], ['Scope', p.scope], ['Year', p.year], ['Budget', p.budget]].filter(f => f[1]);
  const i = S.projects.indexOf(p), next = S.projects[(i + 1) % S.projects.length];
  return `<section class="phead" style="padding-bottom:20px"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / <a href="/projects">Projects</a> / ${esc(p.title)}</div><div class="label">${esc(p.category || 'Project')}</div><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p></div></section>
  <section style="padding-bottom:20px"><div class="wrap"><div class="pdhero rv ${V.isCut(coverOf(p)) ? 'open' : ''}">${img(coverOf(p), p.title, false)}</div>
  <div class="facts rv">${facts.map(f => `<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div>
  <div class="story rv"><div>${title('The', 'story')}</div><div><p>${esc(p.story || p.summary || '')}</p>${p.sample ? '<p class="fine">Shown as a design idea until our finished projects are added.</p>' : ''}</div></div></div></section>
  ${gal.length ? `<section class="band"><div class="wrap"><div class="head rv"><div><div class="label">Gallery</div>${title(gal.length + ' photos', 'from this project')}</div></div><div class="masonry" id="gal">${gal.map((g, k) => `<figure class="rv" tabindex="0" data-i="${k}">${img(g.url, g.caption)}${g.caption ? `<figcaption class="glass">${esc(g.caption)}</figcaption>` : ''}</figure>`).join('')}</div></div></section>` : ''}
  ${next && next !== p ? `<section class="band alt"><div class="wrap split"><div class="rv"><div class="label">Next project</div><h2>${esc(next.title)}</h2><p class="big" style="margin:16px 0 26px">${esc(next.summary || '')}</p><a class="btn" href="/project?id=${encodeURIComponent(next.id)}">View project →</a></div><a class="pdhero rv tilt" style="aspect-ratio:4/3" href="/project?id=${encodeURIComponent(next.id)}">${img(coverOf(next), next.title)}</a></div></section>` : ''}
  ${ctaBand()}`;
}

/* ---------- gallery ---------- */
let gf = 'All';
function gallery() { return `${phead('gallery', CUT.mandir, 'Gallery', 'Interior and construction photos')}<section class="band" style="padding-top:10px"><div class="wrap"><div class="filters rv" id="gfilters" role="group" aria-label="Filter photos" style="margin-bottom:30px"></div><div class="masonry" id="gal"></div></div></section>${ctaBand()}`; }
let galList = [];
function fillGallery() {
  const cats = ['All', ...new Set(S.gallery.map(g => g.category).filter(Boolean))];
  if (!cats.includes(gf)) gf = 'All';
  $('gfilters').innerHTML = cats.length > 2 ? cats.map(c => `<button aria-pressed="${c === gf}" data-g="${esc(c)}">${esc(c)}</button>`).join('') : '';
  galList = S.gallery.filter(g => gf === 'All' || g.category === gf);
  $('gal').innerHTML = galList.length ? galList.map((g, i) => `<figure class="rv" tabindex="0" data-i="${i}">${img(g.url, g.caption)}${g.caption ? `<figcaption class="glass">${esc(g.caption)}</figcaption>` : ''}</figure>`).join('') : '<div class="empty">Photos are on their way.</div>';
  reveal();
}

/* ---------- quote ---------- */
let q = {mode: 'home', home: '2bhk', rooms: {}, area: 1000, areaTouched: false, ctype: 'office', finish: 'premium', scope: 'furnish', addons: ['ceiling', 'electric']}, lastQ = null;
const opt = (attr, val, cur, t, sub, pic = '') => `<button type="button" class="opt" data-${attr}="${esc(val)}" aria-pressed="${val === cur}">${pic ? `<img src="${pic}" alt="">` : ''}<b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button>`;
function applyHome(id) { const h = S.pricing.homes.find(h => h.id === id) || S.pricing.homes[0]; if (h) { q.home = h.id; q.rooms = {...h.rooms}; q.area = h.area; q.areaTouched = false; } }
function preset(k) {
  if (!k || k === 'home') { q.mode = 'home'; applyHome(q.home); }
  else if (k === 'commercial') { q.mode = 'commercial'; if (q.area < 200) q.area = 1200; }
  else if (k === 'design') { q.scope = 'design'; }
  else if (S.pricing.rooms.some(r => r.id === k)) { q.mode = 'rooms'; q.rooms = {[k]: 1}; q.areaTouched = false; }
}
function quote() {
  return `${phead('quote', null, 'Instant quote', 'Home and office interior cost calculator')}<section class="band" style="padding-top:10px"><div class="wrap"><div class="qgrid">
    <div class="qform" id="qform"></div>
    <aside class="qres" id="qres" aria-live="polite"><div class="deco"></div><div class="label">Your estimate</div><div class="total" id="qTotal">₹0</div><div class="sub" id="qSub"></div><div class="bars" id="qBars"></div><div class="qf" id="qFacts"></div>
      <form id="qSave" novalidate><div class="two"><div class="field"><label for="qName">Your name</label><input id="qName" autocomplete="name" required></div><div class="field"><label for="qPhone">Phone</label><input id="qPhone" type="tel" autocomplete="tel" inputmode="tel" required></div></div>
      <div class="two"><div class="field"><label for="qEmail">Email (optional)</label><input id="qEmail" type="email" autocomplete="email"></div><div class="field"><label for="qCity">City / area</label><input id="qCity" autocomplete="address-level2"></div></div>
      <button class="btn" style="width:100%" type="submit">Save my quote &amp; request a call</button><div class="formnote" id="qNote" role="status"></div></form>
      <p class="fine" id="qFine" style="margin-top:14px"></p></aside></div></div></section>
    <div class="mbar" id="mbar"><div><small style="opacity:.7;font-size:12px;display:block">Estimate</small><b id="mTotal">₹0</b></div><a class="btn brass sm" href="#qres">Save quote</a></div>${faqBlock()}`;
}
function areaRow(min, max, step) { return `<div class="range"><input type="range" id="qArea" min="${min}" max="${max}" step="${step}" value="${Math.min(max, Math.max(min, q.area))}" aria-label="Carpet area in square feet"><label class="num"><input id="qAreaN" type="number" inputmode="numeric" min="50" value="${q.area}" aria-label="Carpet area"> sq ft</label></div>`; }
function roomsList() { return `<div class="rooms">${S.pricing.rooms.map(r => { const n = q.rooms[r.id] || 0; return `<div class="room ${n ? 'on' : ''}"><div><b>${esc(r.name)}</b><small>from ${lakh(r.base * minFinish())}</small></div><div class="stepper"><button type="button" data-room="${esc(r.id)}" data-d="-1" aria-label="Fewer ${esc(r.name)}">−</button><output>${n}</output><button type="button" data-room="${esc(r.id)}" data-d="1" aria-label="More ${esc(r.name)}">+</button></div></div>`; }).join('')}</div>`; }
function qForm() {
  const pr = S.pricing, design = (pr.scopes.find(s => s.id === q.scope) || {}).type === 'sqft';
  let s2;
  if (q.mode === 'home') s2 = `<div class="qstep"><h3>Size of your home</h3><p>Pick the closest layout. You can fine-tune rooms below.</p><div class="opts">${pr.homes.map(h => opt('home', h.id, q.home, h.name, '≈ ' + Number(h.area).toLocaleString('en-IN') + ' sq ft')).join('')}</div><div style="margin-top:18px">${areaRow(300, 6000, 50)}</div><details style="margin-top:16px" id="fine"><summary style="cursor:pointer;font-weight:500;min-height:44px;display:flex;align-items:center">Fine-tune rooms</summary>${roomsList()}</details></div>`;
  else if (q.mode === 'rooms') s2 = `<div class="qstep"><h3>Which rooms? <small>${Object.values(q.rooms).reduce((a, b) => a + b, 0)} selected</small></h3><p>Add each room you want designed.</p>${roomsList()}</div>`;
  else s2 = `<div class="qstep"><h3>Your commercial space</h3><p>Type of space and carpet area.</p><div class="opts">${pr.commercial.map(c => opt('ctype', c.id, q.ctype, c.name, 'from ' + inr(c.rate * minFinish()) + '/sq ft')).join('')}</div><div style="margin-top:18px">${areaRow(200, 20000, 100)}</div></div>`;
  $('qform').innerHTML = `<div class="qstep"><h3>What are we designing?</h3><p>Start with the kind of project.</p><div class="opts">
    ${opt('mode', 'home', q.mode, 'Full home', 'Apartment or villa', CUT.living)}${opt('mode', 'rooms', q.mode, 'Selected rooms', 'Kitchen, bedroom, wardrobes', CUT.wardrobe)}${opt('mode', 'commercial', q.mode, 'Commercial', 'Office, shop, café', CUT.office)}</div></div>
    ${s2}
    <div class="qstep"><h3>What should we handle?</h3><p>Choose how much of the work you'd like us to take on.</p><div class="opts">${pr.scopes.map(s => opt('scope', s.id, q.scope, s.name, s.type === 'sqft' ? inr(s.rate) + '/sq ft · ' + s.note : s.note)).join('')}</div></div>
    ${design ? '' : `<div class="qstep"><h3>Finish level</h3><p>Sets the materials, hardware and detailing.</p><div class="opts">${pr.finishes.map(f => opt('finish', f.id, q.finish, f.name, f.note)).join('')}</div></div>
    <div class="qstep"><h3>Add-ons <small>optional</small></h3><p>Extras that are often part of a complete project.</p><div class="checks">${pr.addons.map(a => `<label class="check"><input type="checkbox" data-addon="${esc(a.id)}" ${q.addons.includes(a.id) ? 'checked' : ''}><div><b style="font-weight:500">${esc(a.name)}</b><span>${a.type === 'sqft' ? inr(a.rate) + ' per sq ft' : 'from ' + lakh(a.rate)}</span></div></label>`).join('')}</div></div>`}`;
}
function qResult() {
  const r = lastQ = calcQuote(q, S.pricing), has = r.total > 0;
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
function bindQuote() {
  const k = new URLSearchParams(location.search).get('preset');
  if (!q._init) { applyHome('2bhk'); if (k) preset(k); q._init = 1; }
  qForm(); qResult();
  $('qform').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.mode) { q.mode = d.mode; if (d.mode === 'home') applyHome(q.home); if (d.mode === 'rooms') { q.areaTouched = false; if (!Object.values(q.rooms).some(Boolean)) q.rooms = {kitchen: 1}; } if (d.mode === 'commercial' && q.area < 200) q.area = 1200; }
    else if (d.home) applyHome(d.home); else if (d.ctype) q.ctype = d.ctype; else if (d.scope) q.scope = d.scope; else if (d.finish) q.finish = d.finish;
    else if (d.room) { q.rooms = {...q.rooms, [d.room]: Math.max(0, Math.min(9, (q.rooms[d.room] || 0) + Number(d.d)))}; if (q.mode === 'home') q.home = ''; }
    else return;
    const y = b.getBoundingClientRect().top, open = $('fine')?.open;
    qForm(); qResult();
    if (open && $('fine')) $('fine').open = true;
    const same = [...$('qform').querySelectorAll('button')].find(x => Object.entries(d).every(([kk, v]) => x.dataset[kk] === v));
    if (same) { scrollBy(0, same.getBoundingClientRect().top - y); same.focus({preventScroll: true}); }
  };
  $('qform').oninput = e => {
    const t = e.target;
    if (t.id === 'qArea' || t.id === 'qAreaN') { q.area = Math.max(0, Number(t.value) || 0); q.areaTouched = true; if (t.id === 'qArea') $('qAreaN').value = q.area; else if ($('qArea')) $('qArea').value = q.area; qResult(); }
    if (t.dataset.addon) { q.addons = t.checked ? [...new Set([...q.addons, t.dataset.addon])] : q.addons.filter(x => x !== t.dataset.addon); qResult(); }
  };
  $('qSave').onsubmit = e => { e.preventDefault(); if (!lastQ?.total) { $('qNote').className = 'formnote err'; $('qNote').textContent = 'Choose at least one room first.'; return; } submitLead('quote', {name: val('qName'), phone: val('qPhone'), email: val('qEmail'), city: val('qCity')}, 'qNote', e.target); };
  addEventListener('scroll', () => { const r = $('qres')?.getBoundingClientRect(); if (r) $('mbar').classList.toggle('show', r.top > innerHeight && lastQ?.total > 0); }, {passive: true});
}
const val = id => $(id).value.trim();
async function submitLead(kind, f, noteId, form) {
  const note = $(noteId);
  if (!f.name || digits(f.phone).length < 8) { note.className = 'formnote err'; note.textContent = 'Please add your name and a phone number we can call.'; return; }
  const item = {id: newId(kind === 'quote' ? 'VQ' : 'VE'), kind, ...f};
  if (kind === 'quote') { const {lines, total, low, high, area, weeks, finish, scope, gst} = lastQ; item.quote = {lines, total, low, high, area, weeks, finish, scope, gst}; const {mode, home, rooms, area: a, areaTouched, ctype, finish: fi, scope: sc, addons} = q; item.choices = {mode, home, rooms, area: a, areaTouched, ctype, finish: fi, scope: sc, addons}; }
  const text = kind === 'quote' ? `Hi ${bn()}, I'm ${f.name} (${f.phone}${f.city ? ', ' + f.city : ''}). I'd like a call about my quote ${item.id}: ${inr(lastQ.low)} to ${inr(lastQ.high)}, ${lastQ.scope}${lastQ.scope.includes('Design only') ? '' : ', ' + lastQ.finish}, ${lastQ.area} sq ft.` : `Hi ${bn()}, I'm ${f.name} (${f.phone}${f.city ? ', ' + f.city : ''}). Enquiry: ${f.type}, budget ${f.budget}. ${f.message || ''}`;
  const wa = waLink(text);
  note.className = 'formnote'; note.textContent = 'Saving…';
  try {
    const saved = await saveLead(item);
    note.className = 'formnote ok';
    note.innerHTML = `Thank you. Your ${kind === 'quote' ? 'quote' : 'enquiry'} is saved as ${esc(item.id)} and our team will call you soon.` + (saved?.quotation ? `<a class="btn sm" style="margin:12px 0 6px;width:100%" href="/q/${encodeURIComponent(saved.quotation)}">View my itemised quotation →</a>` : '') + (wa ? ` <a href="${esc(wa)}" target="_blank" rel="noopener">Also send it on WhatsApp</a>` : '');
    form.reset();
  } catch {
    note.className = 'formnote';
    note.innerHTML = wa ? `We couldn't save it just now. Please send it to us on WhatsApp instead: <a class="btn brass sm" style="margin-top:10px" href="${esc(wa)}" target="_blank" rel="noopener">Send on WhatsApp</a>` : 'We could not save it just now. Please call us instead.';
  }
}

/* ---------- contact ---------- */
function contact() {
  const c = C(), tel = digits(c.phone);
  const rows = [['Call', c.phone, tel ? 'tel:+' + tel : ''], ['Email', c.email, c.email ? 'mailto:' + c.email : ''], ['Studio', c.address, safeUrl(c.mapLink)], ['Hours', c.hours, '']].filter(r => r[1]);
  return `${phead('contact', CUT.home, 'Contact', 'Interiors and construction in Bengaluru')}<section class="band" style="padding-top:10px"><div class="wrap cgrid">
    <div class="rv"><div class="cinfo">${rows.map(([k, v, h]) => `<div><span class="ico">${V.IC[{Call: 'call', Email: 'mail', Studio: 'pin', Hours: 'clock'}[k]]}</span><div><span class="muted" style="font-size:13px">${k}</span><b>${h ? `<a href="${esc(h)}" ${h.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(v)}</a>` : esc(v)}</b></div></div>`).join('')}</div>
      <div class="actions"><a class="btn" id="waBtn" href="#">Chat on WhatsApp</a><a class="btn ghost" href="/quote">Instant quote</a></div>
      <div class="arch rv" style="margin-top:34px;aspect-ratio:4/3;border-radius:28px">${img(V.IMG.entrance)}</div></div>
    <form class="cform rv" id="cform" novalidate><h3 style="margin-bottom:18px">Send an enquiry</h3>
      <div class="two"><div class="field"><label for="cName">Name</label><input id="cName" autocomplete="name" required></div><div class="field"><label for="cPhone">Phone</label><input id="cPhone" type="tel" autocomplete="tel" inputmode="tel" required></div></div>
      <div class="two"><div class="field"><label for="cEmail">Email</label><input id="cEmail" type="email" autocomplete="email"></div><div class="field"><label for="cCity">City / area</label><input id="cCity" autocomplete="address-level2"></div></div>
      <div class="two"><div class="field"><label for="cType">Project type</label><select id="cType">${(P('services').items || []).map(s => `<option ${s.name === new URLSearchParams(location.search).get('type') ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}<option>Something else</option></select></div>
      <div class="field"><label for="cBudget">Budget</label><select id="cBudget"><option>Not sure yet</option><option>Under ₹5 L</option><option>₹5 L to ₹10 L</option><option>₹10 L to ₹20 L</option><option>₹20 L to ₹40 L</option><option>Above ₹40 L</option></select></div></div>
      <div class="field"><label for="cMsg">Message</label><textarea id="cMsg" placeholder="Size of the space, rooms, timeline, anything you'd like us to know"></textarea></div>
      <button class="btn wide" type="submit">Send enquiry</button><div class="formnote" id="cNote" role="status"></div></form>
  </div></section>${faqBlock()}`;
}
function bindContact() {
  const wa = waLink(`Hi ${bn()}, I'd like to talk about my space.`);
  const b = $('waBtn'); b.hidden = !wa; if (wa) { b.href = wa; b.target = '_blank'; b.rel = 'noopener'; }
  $('cform').onsubmit = e => { e.preventDefault(); submitLead('enquiry', {name: val('cName'), phone: val('cPhone'), email: val('cEmail'), city: val('cCity'), type: val('cType'), budget: val('cBudget'), message: val('cMsg')}, 'cNote', e.target); };
}

/* ---------- router ---------- */
if (location.hash === '#admin') location.replace('/admin');
function notfound() { return `<section class="phead"><div class="deco"></div><div class="wrap"><div class="crumbs"><a href="/">Home</a></div><h1>Page <em>not found</em></h1><p class="lead">The page you were looking for has moved or no longer exists.</p><div class="actions"><a class="btn" href="/">Go home</a><a class="btn ghost" href="/projects">See projects</a></div></div><img class="cutout cut float" src="${CUT.after}" alt="" aria-hidden="true"></section>`; }
const R = {home, about, services, service, construction, projects, project, gallery, quote, contact, notfound};
const page = document.body.dataset.page;
let rendered = false;
function render() {
  const main = $('main');
  const keep = page === 'quote' && rendered ? [...main.querySelectorAll('input,select,textarea')].map(i => [i.id, i.value]) : [];
  V.renderChrome();
  main.innerHTML = (R[page] || home)();
  V.renderChrome();
  if (page === 'projects') { fillProjects(); $('filters').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { pf = b.dataset.f; fillProjects(); } }; }
  if (page === 'gallery') { fillGallery(); $('gfilters').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { gf = b.dataset.g; fillGallery(); } }; }
  if (page === 'quote') { bindQuote(); keep.forEach(([id, v]) => { const el = $(id); if (el && v && !el.closest('#qform')) el.value = v; }); }
  if (page === 'contact') bindContact();
  const gal = $('gal');
  if (gal) {
    const list = page === 'gallery' ? () => galList : page === 'project' ? () => (S.projects.find(x => x.id === new URLSearchParams(location.search).get('id'))?.gallery || []).filter(x => safeUrl(x.url)) : () => S.gallery.slice(0, 6);
    gal.onclick = e => { const f = e.target.closest('figure'); if (f) lightbox(list(), Number(f.dataset.i)); };
    gal.onkeydown = e => { const f = e.target.closest('figure'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lightbox(list(), Number(f.dataset.i)); } };
  }
  parallax($('stage')); tilt(); reveal();
  if (location.hash && !rendered) setTimeout(() => document.querySelector(CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : location.hash)?.scrollIntoView(), 60);
  rendered = true;
}
const fallback = setTimeout(() => { if (!rendered) render(); }, 1800);
V.onData(() => { clearTimeout(fallback); render(); });
V.load();
}
