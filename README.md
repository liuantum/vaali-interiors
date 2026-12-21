# Vaali Interiors website

Plain HTML/CSS/JS with Vercel serverless functions. No build step.

## Files
- index.html, styles.css: page and design (cream + espresso, Instrument Serif + Inter + Syne)
- art.js: original SVG cutout furniture and room illustrations
- data.js: default content, default quote pricing (INR placeholders), quote engine, data layer
- app.js: public site, instant quote, enquiry form, #admin route
- admin.js: admin (overview, enquiries & quotes, contacts, projects, website content, quote pricing)
- api/: Vercel functions (site, lead, login, logout, admin, upload); api/_lib.js has shared helpers

The same front-end also runs as a claude.ai artifact (it switches to the artifact database when it runs there).

## Deploy on Vercel
1. Import this GitHub repo in Vercel (Add New > Project). Framework preset: Other. No build command.
2. Storage tab: add **Upstash Redis** (from the Marketplace) and connect it to the project. This stores content, prices, projects, enquiries and contacts.
3. Storage tab: add a **Blob** store with public access and connect it. This stores uploaded photos.
4. Settings > Environment Variables: add `ADMIN_PASSWORD` (your admin password) and optionally `SESSION_SECRET` (any long random text).
5. Redeploy. Open `/#admin` on the live site and sign in.

Until storage is connected the site still works with default content and sample photos; quote and enquiry forms fall back to WhatsApp.

## Photos
Default and sample-project photos are free Unsplash photos loaded from images.unsplash.com. Sample projects show until you save your first project in the admin.
