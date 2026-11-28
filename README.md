# Anjaya Systems — company website

Source for **anjayasystems.com**: the company site for Anjaya Systems, a
founder-led software company building business software products and custom
applications for Indian SMEs.

- **Deploying?** Read [DEPLOYMENT.md](DEPLOYMENT.md). It also lists the facts
  the founders still need to confirm before going live.

## Stack

React 19, Vite 8, Tailwind CSS v4, React Router 7, react-helmet-async,
lucide-react icons, EmailJS for the contact form. Every page is
**pre-rendered to HTML at build time** (no server needed), then made
interactive in the browser.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development server with hot reload |
| `npm run build` | Production build into `dist/`, with every page pre-rendered |
| `npm run check` | Checks the built site (SEO tags, links, sitemap, honesty rules). Must report 0 errors before uploading |
| `npm run preview` | Serves `dist/` at http://localhost:4173, the way the host will |
| `npm run lint` | ESLint |
| `npm run build:spa` | Old-style build without pre-rendering (fallback only) |

## Where things live

Most content is data, not markup. Change these files, rebuild, and every page
that uses them updates.

| To change… | Edit |
|---|---|
| Product names, descriptions, **status**, features, app links | `src/data/products.js` |
| Long product page copy (problems, audiences, benefits, SEO text) | `src/data/productDetails.js` |
| Company email, phone, WhatsApp, location, navigation, founders | `src/data/siteData.js` |
| Custom software page (capabilities, process, FAQ) | `src/data/customSoftware.js` |
| Industries | `src/data/industries.js` |
| Colours, fonts, buttons, cards, badges, form styles | `src/index.css` (design tokens at the top) |
| Page titles and descriptions | the `<Seo … />` at the top of each page in `src/pages/` |

### Common tasks

**A product goes live.** In `src/data/products.js`, set its `status` to
`'available'` and `appUrl` to the product's address (for example
`'https://crm.anjayasystems.com'`). Its buttons switch to "Open …" and link to
the app; its features stop being labelled "Planned scope".

**Show the founders.** Put real names, roles and bios in `founders` in
`src/data/siteData.js`, then set `FOUNDERS_CONFIRMED = true`.

**Turn on WhatsApp.** Set `whatsapp` in `src/data/siteData.js` to the number
with country code and no symbols, for example `'918104773690'`. WhatsApp
buttons appear on the homepage and Contact page.

**Add a page.**
1. Create it in `src/pages/` and add a lazy import and `<Route>` in `src/App.jsx`.
2. Add its URL to `routes` in `src/entry-server.jsx` so it is pre-rendered.
3. Add it to `public/sitemap.xml`.
4. Run `npm run build` and `npm run check`.

**Contact form.** Uses EmailJS. Put the service ID, template ID and public key
in `.env` (see `.env.example`) before building. The form sends the template
variables `from_name`, `from_email`, `company_name`, `project_type`,
`project_type_label`, `message`, `submitted_at`, `reply_to` (as before) and
also `phone`, `business_type`, `enquiry_type`, `requirement_category`,
`product_interest`. `message` already contains every field, so the existing
template keeps working. The form only shows "sent" after EmailJS confirms it;
otherwise it offers a pre-filled email instead.

## Content rules

These keep the site honest. `npm run check` enforces some of them.

- **No prices** anywhere on this site. Each product manages its own plans.
- **No invented facts:** no customer counts, testimonials, client logos,
  awards, years of experience or founder details that aren't confirmed.
- **Real product status.** Planned features are labelled as planned.
- Product screens are **illustrative mockups** with sample data and are
  captioned as such. Replace them with real screenshots when available.

## Project structure

```
public/            static files copied to dist/ (.htaccess, sitemap, robots, og-image.jpg)
scripts/
  prerender.mjs    writes one HTML file per page after the build
  check-site.mjs   pre-deployment checks on dist/
src/
  App.jsx          route table
  main.jsx         browser entry (hydrates pre-rendered pages)
  entry-server.jsx build-time renderer + list of pages to pre-render
  data/            site content (see table above)
  pages/           one file per page
  sections/home/   homepage sections
  components/      layout (Navbar, Footer), ui, form, mockups, brand (Logo)
  seo/Seo.jsx      per-page title, meta, canonical, Open Graph, JSON-LD
```

Older files from the previous site are kept but no longer used by the new
pages: `src/pages/Services.jsx` (still reachable at `/services`),
`src/pages/Portfolio.jsx`, and the original homepage sections in
`src/sections/home/` (`Hero`, `Stats`, `ServicesPreview`, `WhyChooseUs`,
`PortfolioPreview`, `Process`, `Testimonials`, `CTA`, `OngoingProjects`).
A full copy of the original project is in `../../Start-D-main.backup-2026-11-28/`.
