# Vaali Interiors website

Multi-page, light-theme website with an instant quotation and a full admin. Plain HTML/CSS/JS with Vercel serverless functions. No build step.

## Pages
- `/` Home: layered 3D hero (arch photo, real photo cutouts, parallax), services, featured projects, process, quote banner, gallery, materials, FAQs
- `/about` Studio: story, values, team, process, materials, client words
- `/services` Services with details, what's included, starting prices and a link into the quote
- `/projects` and `/project?id=…` Projects with filters, and a page per project with its photo gallery and lightbox
- `/gallery` Masonry photo gallery with categories and lightbox
- `/quote` Instant quotation (full home, selected rooms or commercial), saved as a lead
- `/contact` Enquiry form, contact details, WhatsApp
- `/admin` Admin panel

## Admin
- Overview, Enquiries & quotes (status, follow-up date, notes, CSV export, add leads by hand), Contacts
- Projects: add, edit, reorder, feature on home, hide, delete; each project has its own photo gallery (upload, add by link, pick from library, captions, reorder, set cover)
- Gallery: upload many photos at once, captions, categories, reorder, hide, delete
- Page content: every page's text and photos (Home, Studio incl. values and team, Services, page headers)
- Site settings: brand and logo, phone, WhatsApp, email, address, social links, footer, stats, process, materials, testimonials, FAQs
- Quote pricing: finishes, scopes, room prices, home layouts, commercial rates, add-ons, GST and range

## Files
- `*.html` one file per page; `assets/css/site.css` design system; `assets/css/admin.css` admin styles
- `assets/js/core.js` defaults (content, INR placeholder prices, sample projects and gallery), quote engine, data loading, header and footer, effects
- `assets/js/pages.js` page renderers; `assets/js/admin.js` admin panel
- `assets/img/cutouts/` background-removed furniture and plant cutouts (from Unsplash photos)
- `api/` Vercel functions: site, lead, login, logout, admin, upload (`api/_lib.js` shared helpers)

## Vercel setup
1. Import the repo (Framework preset: Other, no build command). `vercel.json` turns on clean URLs.
2. Storage: add **Upstash Redis** and connect it to the project (content, prices, projects, gallery, enquiries, contacts).
3. Storage: add a **Blob** store with public access and connect it (photo uploads). Without it, paste photo links instead.
4. Settings > Environment Variables: `ADMIN_PASSWORD` (and optionally `SESSION_SECRET`, any long random text).
5. Redeploy, then open `/admin`.

Until storage is connected the site shows default content and sample photos, and forms fall back to WhatsApp.

## Photos
Default photos are free Unsplash photos loaded from images.unsplash.com. Sample projects and gallery photos show until you import, replace or remove them in the admin.
