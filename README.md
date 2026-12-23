# Vaali Design and Build website

Multi-page, light-theme website with an instant quotation and a full admin. Plain HTML/CSS/JS served by a small Node (Express) server with a MySQL database. No build step.

## Pages
- `/` Home: layered 3D hero (arch photo, real photo cutouts, parallax), services, featured projects, process, quote banner, gallery, materials, FAQs
- `/about` Studio: story, values, team, process, materials, client words
- `/services` Services with details, what's included, starting prices and a link into the quote
- `/projects` and `/project?id=…` Projects with filters, and a page per project with its photo gallery and lightbox
- `/gallery` Masonry photo gallery with categories and lightbox
- `/quote` Instant quotation (full home, selected rooms or commercial), saved as a lead
- `/q/<token>` A customer's private quotation: itemised, with PDF, change requests and acceptance
- `/contact` Enquiry form, contact details, WhatsApp
- `/admin` Admin panel

## Admin
- Quotations: created automatically from the website calculator, or by hand; edit every section, item, rate, discount, GST, payment stage and term; share by WhatsApp, email or link; see opens, change requests and acceptance
- Overview, Enquiries (status, follow-up date, notes, CSV export, add leads by hand), Contacts
- Projects: add, edit, reorder, feature on home, hide, delete; each project has its own photo gallery (upload, add by link, pick from library, captions, reorder, set cover)
- Gallery: upload many photos at once, captions, categories, reorder, hide, delete
- Page content: every page's text and photos (Home, Studio incl. values and team, Services, page headers)
- Site settings: brand and logo, phone, WhatsApp, email, address, social links, footer, stats, process, materials, testimonials, FAQs
- Wording & rules: automatic quotations on or off, validity, number prefix, GSTIN, customer message, terms, payment stages
- Rates (what each room price includes, plus): finishes, scopes, room prices, home layouts, commercial rates, add-ons, GST and range

## Files
- `*.html` one file per page; `assets/css/site.css` design system; `assets/css/admin.css` admin styles
- `assets/js/core.js` defaults (content, INR placeholder prices, sample projects and gallery), quote engine, data loading, header and footer, effects
- `assets/js/quotation.js` default rates, estimate maths and quotation builder, shared by the site, admin and API
- `assets/js/pages.js` page renderers; `assets/js/quotation-page.js` customer quotation page
- `assets/js/admin.js` admin panel; `assets/js/admin-quotes.js` quotations in the admin
- `assets/img/brand/` logo artwork (light and dark versions) and browser icons
- `assets/img/cutouts/` background-removed furniture and plant cutouts (from Unsplash photos)
- `server.js` web server and page routes
- `api/` site, lead, quotation, login, logout, admin, upload, photo (`api/_db.js` MySQL storage, `api/_lib.js` shared helpers)

## Hostinger setup
1. Add the site as a Node.js app (upload the ZIP or connect the GitHub repo). Framework: Express, Node 22, entry file `server.js`, package manager npm, build command and output directory empty.
2. Databases: create a **Hostinger MySQL** database and choose **Add to app**. Hostinger adds `DATABASE_URL`. (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` also work; use `127.0.0.1` as the host.)
3. Environment variables: `ADMIN_PASSWORD` (long and unique) and `SESSION_SECRET` (any long random text). Restart the app.
4. Open `/admin`. The tables `vaali_records` and `vaali_photos` are created automatically.

Uploaded photos are stored in MySQL, because Hostinger replaces the app's files on every deploy.

Run locally: `npm install`, then `DATABASE_URL=mysql://user:password@127.0.0.1:3306/name ADMIN_PASSWORD=… npm start`.

Until the database is connected the site shows default content and sample photos, and forms fall back to WhatsApp.

## Photos
Default photos are free Unsplash photos loaded from images.unsplash.com. Sample projects and gallery photos show until you import, replace or remove them in the admin.
