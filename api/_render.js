// Runs the website's own page scripts on the server, so search engines and link previews get the full page as HTML.
// The browser runs the same scripts afterwards with the same data, so visitors and search engines see the same thing.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const file = n => new URL('../assets/js/' + n, import.meta.url);
const scripts = ['quotation.js', 'service-guide.js', 'core.js', 'pages.js'].map(n => new vm.Script(readFileSync(file(n), 'utf8'), {filename: n}));

// A stand-in for a page element: it remembers what is written to it, and everything else does nothing.
function element() {
  const own = {innerHTML: '', textContent: '', value: '', dataset: {}, style: {setProperty() {}}, classList: {add() {}, remove() {}, toggle() {}, contains: () => false}};
  own.querySelectorAll = () => [];
  own.querySelector = own.closest = own.getAttribute = () => null;
  return new Proxy(own, {get: (o, k) => k in o || typeof k === 'symbol' ? o[k] : () => {}});
}

// page: data-page of the HTML file. url: a URL object. data: what /api/site returns. Gives {nav, main, footer, V}.
export function renderPage(page, url, data) {
  const els = new Map([['site-data', {textContent: JSON.stringify(data)}]]);
  const get = id => { if (!els.has(id) && !['lb', 'bnav', 'stage', 'fine'].includes(id)) els.set(id, element()); return els.get(id) || null; };
  let failed = null;
  const body = element(); body.dataset = {page, title: ''};
  const document = {body, documentElement: element(), title: '', addEventListener() {}, getElementById: get, createElement: element, querySelector: () => null, querySelectorAll: () => []};
  const ctx = {document, structuredClone, URLSearchParams, addEventListener() {}, setTimeout: () => 0, clearTimeout() {}, matchMedia: () => ({matches: true}), scrollY: 0,
    location: {pathname: url.pathname, search: url.search, hash: ''}, console: {log() {}, error: e => { failed ||= e; }}};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const s of scripts) s.runInContext(ctx, {timeout: 2000});
  if (failed) throw failed;
  // Some parts are filled in after the page, such as the project list. Put them inside their empty elements.
  let main = get('main').innerHTML;
  for (const [id, el] of els) if (el.innerHTML && !['nav', 'main', 'footer'].includes(id)) main = main.replace(new RegExp(`(<(\\w+)\\b[^>]*\\bid="${id}"[^>]*>)(</\\2>)`), (m, open, tag, close) => open + el.innerHTML + close);
  return {nav: get('nav').innerHTML, main, footer: get('footer').innerHTML, V: ctx.V, VG: ctx.VG};
}
