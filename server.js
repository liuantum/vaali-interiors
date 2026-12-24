// Vaali Design and Build — web server: pages, assets and the API. Entry file for Hostinger.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express from 'express';
import admin from './api/admin.js';
import lead from './api/lead.js';
import login from './api/login.js';
import logout from './api/logout.js';
import password from './api/password.js';
import quotation from './api/quotation.js';
import site from './api/site.js';
import upload from './api/upload.js';
import {hasStore, storeWorks} from './api/_db.js';
import {uploadDir} from './api/_files.js';
import {robots, sendPage, serviceMoved, sitemap} from './api/_seo.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN'});
  next();
});

const api = {admin, lead, login, logout, password, quotation, site, upload};
for (const [name, handler] of Object.entries(api)) app.all('/api/' + name, handler);
app.use('/api', (req, res) => res.status(404).json({error: 'Not found'}));

// Uploaded photos have unique names and never change, so browsers may keep them.
app.use('/uploads', express.static(uploadDir, {maxAge: '1y', immutable: true, index: false, redirect: false}), (req, res) => res.status(404).type('txt').send('Not found'));
app.use('/assets/img', express.static(path.join(root, 'assets/img'), {maxAge: '1d'}));
app.use('/assets', express.static(path.join(root, 'assets'), {maxAge: 0}));
app.use('/assets', (req, res) => res.status(404).type('txt').send('Not found'));

app.get('/robots.txt', robots);
app.get('/sitemap.xml', sitemap);

// Only the pages listed here are served, so server files such as package.json stay private.
const page = (res, name, status = 200) => res.status(status).set('Cache-Control', 'no-cache').sendFile(path.join(root, name + '.html'));
app.get('/', (req, res) => sendPage(req, res, 'index'));
app.get(['/index', '/index.html'], (req, res) => res.redirect(301, '/'));
for (const name of ['about', 'services', 'construction', 'projects', 'project', 'gallery', 'quote', 'contact', 'admin']) {
  app.get('/' + name, (req, res) => { if (name === 'admin') res.set({'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY'}); return name === 'admin' ? page(res, name) : sendPage(req, res, name); });
  app.get(`/${name}.html`, (req, res) => res.redirect(301, '/' + name + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '')));
}
app.get('/services/:slug', async (req, res) => {
  const to = await serviceMoved(req);
  return to ? res.redirect(302, to) : sendPage(req, res, 'service');
});
app.get(['/q/:token', '/quotation'], (req, res) => { res.set({'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer'}); page(res, 'quotation'); });
app.use((req, res) => sendPage(req, res, '404', 404));
app.use((err, req, res, next) => { console.error(err.message); if (!res.headersSent) res.status(err.status || 500).type('txt').send('Something went wrong'); });

const port = process.env.PORT || 3000;
app.listen(port, async () => {
  console.log('Vaali website running on port ' + port);
  // Connects at startup, so Hostinger's runtime logs show whether the database works. Errors are logged by _db.js.
  if (!hasStore()) console.log('MySQL is not connected: DATABASE_URL is missing');
  else if (await storeWorks()) console.log('Connected to MySQL');
});
