# Vaali Design and Build website

Multi-page, light-theme website with an instant quotation and a full admin. Plain HTML/CSS/JS served by a small Node (Express) server with a MySQL database. No build step.

## Pages
- `/` Home: layered 3D hero (arch photo, real photo cutouts, parallax), services, featured projects, process, quote banner, gallery, materials, FAQs
- `/about` Studio: story, values, team, process, materials, client words
- `/services` Services with details, what's included, starting prices and a link into the quote
- `/services/<name>` One page per service, made from the services in the admin plus the longer text in `assets/js/service-guide.js`. A service whose link is a whole page (Construction Services: `/construction`) uses that page instead
- `/construction` New homes, build process, renovation with a before/after slider, turnkey and construction questions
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
- `assets/img/cutouts/` transparent pictures; `assets/img/photos/` room photos
- `server.js` web server and page routes
- `api/` site, lead, quotation, login, logout, password, admin, upload (`api/_db.js` MySQL storage, `api/_files.js` uploads folder, `api/_account.js` admin account and sessions, `api/_mail.js` SMTP email, `api/_lib.js` shared helpers)

## Search engines
The server sends every page as finished HTML: `api/_render.js` runs the same page scripts as the browser, and `api/_seo.js` adds the title, description, canonical address, link preview and structured data. `/sitemap.xml` and `/robots.txt` are made from the current content. Sample projects are left out until real ones are added.
- Titles and descriptions: `PAGES` in `api/_seo.js` and `assets/js/service-guide.js`. The home page description is in the admin (Site settings > Footer & search).
- Addresses follow the domain the visitor uses; `vaalienterprises.com` always counts as `https://vaalienterprises.com`, with or without www. Set `SITE_URL` to force another one.
- Google Search Console: paste the HTML tag under Site settings > Footer & search, save, then press Verify in Search Console and submit `sitemap.xml`.
- Hostinger blocks Google on its temporary `hostingersite.com` addresses, so connect the real domain first.

## Hostinger setup
1. Add the site as a Node.js app (upload the ZIP or connect the GitHub repo). Framework: Express, Node 22, entry file `server.js`, package manager npm, build command and output directory empty.
2. Databases: create a **Hostinger MySQL** database and choose **Add to app**. Hostinger adds `DATABASE_URL`. (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` also work; use `127.0.0.1` as the host.)
3. Environment variables, then restart the app:
   - `ADMIN_PASSWORD`: used only for the first sign-in. After that the password lives (hashed) in the `vaali_admins` table and this variable can be removed.
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`: the mailbox that sends password reset links and alerts for new enquiries, quotes and quotation replies. Alerts go to the contact email on the website, or to the addresses set under Login & security (`api/_alerts.js`). Port 465 uses SSL, other ports STARTTLS. Gmail: `smtp.gmail.com`, `465`, with a Google app password. Hostinger Email: `smtp.hostinger.com`, `465`. `SMTP_FROM` is optional.
   - Optional: `SESSION_SECRET` (extra random text for signing sessions) and `SITE_URL` (such as `https://example.com`, used in reset links; otherwise the address the admin last signed in from).
4. Open `/admin` and sign in with your email and `ADMIN_PASSWORD`. That creates the admin account. Change the password or email, and send a test email, under **Login & security**. The tables are created automatically.

Locked out with no working email: in phpMyAdmin, delete the row in `vaali_admins`, set `ADMIN_PASSWORD`, restart, and sign in again. Nothing else is lost.

Uploaded photos are saved as files in `/home/<user>/domains/<domain>/uploads` and served at `/uploads/…`. That folder is outside `hbuilds`, which Hostinger replaces on every deploy, so photos stay. It is created automatically; set `UPLOAD_DIR` to use another folder. Database backups do not include it, so back up both.

`database.sql` holds every table: admin, enquiries, follow-ups, quotations, replies, views, contacts, projects, gallery, settings and counters. The full record is the JSON in `data`; the other columns are copies for searching in phpMyAdmin (`COLUMNS` in `api/_db.js`). The app runs it by itself; you can also import it in phpMyAdmin.

Run locally: `npm install`, then `DATABASE_URL=mysql://user:password@127.0.0.1:3306/name ADMIN_PASSWORD=… npm start`.

Until the database is connected the site shows default content and sample photos, and forms fall back to WhatsApp.

## Photos
All pictures are Vaali's own, supplied by the studio and its brochure. `assets/img/cutouts/` holds transparent pictures, which are always shown whole; `assets/img/photos/` holds room photos and close-ups cropped from them. `assets/img/share.jpg` is the picture shown when a link is shared. Sample projects and gallery photos show until you import, replace or remove them in the admin.
