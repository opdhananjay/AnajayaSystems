# Deploying anjayasystems.com

The site is hosted on **Hostinger** (the live server identifies itself as `hcdn`).
It is a static site: you build it on your computer and upload the `dist/` folder.

---

## 1. Before the first upload — confirm these facts

The website must not publish anything that isn't true. These items are
waiting for the founders. Each line says where to change it.

| What to confirm | Where to change it | Current state on the site |
|---|---|---|
| Status of each product (Available / Early Access / In Development / Coming Soon) | `src/data/products.js` → `status` | CRM: In Development. Others: Coming Soon |
| Whether CRM is open to customers at crm.anjayasystems.com | `src/data/products.js` → `appUrl` + `status: 'available'` | No link to the app is shown |
| Founder names, roles and short bios | `src/data/siteData.js` → `founders`, then set `FOUNDERS_CONFIRMED = true` | Names hidden; About page says "two co-founders" |
| WhatsApp number (digits with country code, e.g. `918104773690`) | `src/data/siteData.js` → `whatsapp` | WhatsApp buttons hidden |
| Phone number | `src/data/siteData.js` → `phoneIntl`, `phoneDisplay` | +91 81047 73690 |
| LinkedIn page URL | `src/data/siteData.js` → `socialLinks` | linkedin.com/company/anjayasystems (unverified) |
| "Why we started" story on About | `src/pages/About.jsx` | Draft written from the brief |
| Whether you offer mobile app development | `src/data/siteData.js` → `technologies` (React Native) and old `/services` page | Not offered on the new pages |
| Does Task Tracker become Anjaya Projects? | `src/data/siteData.js` → `ongoingProjects` | Shown separately on the homepage |
| Privacy policy | (new page needed) | **Missing** — the contact form collects names, emails and phone numbers. Add a privacy notice before going live; India's DPDP Act 2023 applies. |

After changing anything, rebuild (step 2).

---

## 2. Build

You need Node.js 20.19+ or 22.12+ (Vite 8's minimum).

```powershell
cd "Start-D-main/Start-D-main"
npm install
```

Create a file called `.env` in this folder (copy `.env.example`) with the real values:

```env
# Contact form — from your EmailJS dashboard (required for the form to send)
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...

# Optional — leave blank to disable
VITE_GA4_MEASUREMENT_ID=
VITE_GTM_ID=
VITE_GSC_VERIFICATION=
```

These values are baked in at build time, so set them **before** building.
The EmailJS public key is designed to be visible in the browser; never put a
private key or password in `.env`.

> If you turn on Google Analytics or Tag Manager, add a line about it to the
> privacy policy. Consider a consent notice.

Then build and check:

```powershell
npm run build
npm run check
```

`npm run check` must end with **0 error(s)**. It verifies every page's title,
description, canonical URL, structured data, internal links, sitemap, and the
site's honesty rules (no prices, no unconfirmed founder names).

To look at the result locally before uploading:

```powershell
npm run preview
```

and open http://localhost:4173.

---

## 3. Upload to Hostinger

1. **Back up the current site first.** In hPanel → *Files* → *File Manager*,
   open `public_html`, select everything and download it as a zip. Keep it —
   it is your rollback. (A copy of the old source code is also in
   `Start-D-main.backup-2026-11-28/` next to this project.)
2. Delete the old files inside `public_html` (not the folder itself).
3. Upload the **contents** of `dist/` into `public_html` — not the `dist`
   folder itself. `index.html` must sit directly in `public_html`.
4. Make sure the hidden file **`.htaccess`** was uploaded. File Manager hides
   dot-files by default: use its settings to show hidden files and check it
   is there. Without it, `/about` and other pages return 404.

What `.htaccess` does: serves `/about` from `about.html` (clean URLs),
forces HTTPS, removes trailing slashes, shows the site's own 404 page with a
real 404 status, and sets long-term caching for the build files.

---

## 4. Check the live site (takes 10 minutes)

These commands are for PowerShell. `curl.exe -I` shows only the response
headers.

| Check | How | Expected |
|---|---|---|
| Homepage | open https://anjayasystems.com | New design loads |
| Clean URLs | `curl.exe -I https://anjayasystems.com/products/crm` | `200` |
| Trailing slash | `curl.exe -I https://anjayasystems.com/about/` | `301` → `/about` |
| HTTPS | `curl.exe -I http://anjayasystems.com/` | `301` → `https://` |
| Real 404 | `curl.exe -I https://anjayasystems.com/this-does-not-exist` | `404`, and the page in a browser shows "We couldn't find that page" |
| Pages are pre-rendered | in the browser, *View page source* on `/products/crm` | The page text is in the HTML, and the `<title>` is the CRM title |
| Old URLs still work | `/about`, `/services`, `/contact`, `/#projects` | All load |
| Task Tracker link | homepage → "View live demo" | Opens tasktracker.anjayasystems.com |
| Contact form | send one real test enquiry from `/contact` | "Your enquiry has been sent" **and** the email arrives |
| Mobile | open the site on a phone, use the menu | Menu opens and closes; nothing cut off |

If `/products/crm` returns 404 or `/about` redirects to `/about/`, the
`.htaccess` file is missing or the server ignores it — see *Troubleshooting*.

### Then tell Google and social networks

1. **Google Search Console** → add `https://anjayasystems.com` (if not already)
   → *Sitemaps* → submit `https://anjayasystems.com/sitemap.xml`.
   Use *URL inspection* on `/` and `/products/crm` and request indexing.
2. **Rich Results Test** (search.google.com/test/rich-results) on `/` and
   `/custom-software-development` — the FAQ should be detected there.
3. **Link previews:** paste the site link into a WhatsApp chat to yourself and
   into the LinkedIn Post Inspector. You should see the dark preview image.
   (WhatsApp and LinkedIn cache previews; new ones can take a while.)
4. **PageSpeed Insights** (pagespeed.web.dev) on the homepage, mobile.

---

## 5. Rolling back

Delete the contents of `public_html` and upload the zip you downloaded in
step 3.1.

---

## Troubleshooting

**Pages other than the homepage show 404.** `.htaccess` was not uploaded,
or rewrite rules are not enabled. Check hidden files in File Manager. If the
file is there and pages still 404, ask Hostinger support whether `.htaccess`
rewrite rules are enabled for your plan.

**The contact form says "Your enquiry has not been sent".** The EmailJS
values were missing when you built. Add them to `.env`, run `npm run build`
again and re-upload. Visitors can still use the "Send by email" button, which
opens their email app with the message filled in.

**A change doesn't show after uploading.** HTML is never cached by the
browser, but your Hostinger CDN might be. In hPanel, purge the CDN cache.

**Moving to another host later.** The build output works on most static
hosts. Netlify, Vercel (with `cleanUrls`) and Cloudflare Pages serve
`about.html` at `/about` without extra setup; `.htaccess` is only used by
Apache/LiteSpeed servers such as Hostinger's.
