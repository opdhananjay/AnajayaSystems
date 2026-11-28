# SEO deployment checklist

This checklist has moved into **[DEPLOYMENT.md](DEPLOYMENT.md)** (sections 2–4),
which covers the build, the Google Analytics / Tag Manager / Search Console
environment variables, the upload to Hostinger, and the post-launch checks.

Most per-page SEO checks are now automated:

```powershell
npm run build
npm run check
```

`npm run check` verifies, for every page: one title and meta description of a
sensible length, a correct canonical URL, robots tags (the 404 page is
noindex), valid structured data, an existing social preview image, working
internal links, and that `sitemap.xml` and `robots.txt` are consistent.

## Ongoing SEO ideas (when there is real material)

- Publish case studies once there are real, permitted client projects.
- Replace illustrative product mockups with real screenshots as products ship.
- Write occasional articles on problems your customers search for
  (for example, managing real estate follow-ups, or GST invoicing for
  consultants), and link them to the relevant product page.
- Keep `public/sitemap.xml` updated when pages are added.
