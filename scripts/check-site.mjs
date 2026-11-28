/**
 * ============================================================================
 * CHECK-SITE.MJS — pre-deployment checks on the built site (dist/)
 * ============================================================================
 * Run after `npm run build`:   npm run check
 * Exits with code 1 if any ERROR is found, so it can block a bad upload.
 *
 * Checks every pre-rendered page for:
 *   - exactly one <title>, meta description, canonical (matching its URL),
 *     robots tag and <h1>; sensible title/description lengths
 *   - real content in #root (no "Loading…" or streaming placeholders)
 *   - valid JSON-LD, and an og:image that exists in dist/
 *   - internal links that point to a real page or file
 *   - honesty rules: no prices, no unconfirmed placeholder founder names
 * Plus: sitemap.xml ↔ pages, robots.txt, .htaccess, 404 page.
 * No dependencies.
 * ============================================================================
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://anjayasystems.com';

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const exists = async (p) => stat(p).then(() => true, () => false);

if (!(await exists(join(dist, 'index.html')))) {
  console.error('dist/index.html not found — run `npm run build` first.');
  process.exit(1);
}

// --- collect pages: every .html file in dist (assets excluded) -------------
const walk = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'assets') out.push(...(await walk(full)));
    } else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
};
const toRoute = (file) => {
  const rel = relative(dist, file).split(sep).join('/').replace(/\.html$/, '');
  return rel === 'index' ? '/' : `/${rel}`;
};
const pageFiles = await walk(dist);
const routes = new Set(pageFiles.map(toRoute));

// Unconfirmed placeholder founders must not appear until confirmed.
const siteData = await readFile(join(root, 'src/data/siteData.js'), 'utf8');
const foundersConfirmed = /FOUNDERS_CONFIRMED\s*=\s*true/.test(siteData);
const placeholderNames = foundersConfirmed ? [] : ['Arjun Sharma', 'Vikram Patel'];

const count = (html, re) => (html.match(re) || []).length;
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`)) || [])[1];

for (const file of pageFiles) {
  const route = toRoute(file);
  const html = await readFile(file, 'utf8');
  const is404 = route === '/404';
  const head = html.slice(0, html.indexOf('</head>'));
  const body = html.slice(html.indexOf('<div id="root">'));

  // Head tags
  const titles = head.match(/<title>([^<]*)<\/title>/g) || [];
  if (titles.length !== 1) err(route, `${titles.length} <title> tags (expected 1)`);
  const title = (titles[0] || '').replace(/<\/?title>/g, '');
  if (title.length > 70) warn(route, `title is ${title.length} chars (Google shows ~60): "${title}"`);

  const descs = head.match(/<meta name="description"[^>]*>/g) || [];
  if (descs.length !== 1) err(route, `${descs.length} meta descriptions (expected 1)`);
  const desc = attr(descs[0] || '', 'content') || '';
  if (!is404 && (desc.length < 50 || desc.length > 160)) warn(route, `description is ${desc.length} chars (aim for 50–160)`);

  const robots = head.match(/<meta name="robots"[^>]*>/g) || [];
  if (robots.length !== 1) err(route, `${robots.length} robots tags (expected 1)`);
  const robotsValue = attr(robots[0] || '', 'content') || '';
  if (is404 && !robotsValue.includes('noindex')) err(route, 'not-found page must be noindex');
  if (!is404 && robotsValue.includes('noindex')) err(route, 'page is marked noindex');

  const canonicals = head.match(/<link rel="canonical"[^>]*>/g) || [];
  if (canonicals.length !== 1) err(route, `${canonicals.length} canonical tags (expected 1)`);
  const canonical = attr(canonicals[0] || '', 'href');
  if (!is404 && canonical !== `${SITE}${route === '/' ? '/' : route}`) {
    err(route, `canonical is ${canonical}, expected ${SITE}${route}`);
  }

  if (head.includes('data-static-seo')) err(route, 'fallback SEO tags were not removed');

  const ogImage = attr((head.match(/<meta property="og:image"[^>]*>/) || [''])[0], 'content');
  if (!ogImage) err(route, 'missing og:image');
  else if (!(await exists(join(dist, ogImage.replace(SITE, ''))))) err(route, `og:image ${ogImage} not found in dist/`);

  // Body content
  if (count(body, /<h1[\s>]/g) !== 1) err(route, `${count(body, /<h1[\s>]/g)} <h1> tags (expected 1)`);
  if (body.includes('Loading…') || body.includes('<template')) err(route, 'page content was not fully pre-rendered');
  if (body.replace(/<[^>]+>/g, '').trim().length < 300) err(route, 'very little text in pre-rendered page');

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { err(route, 'invalid JSON-LD'); }
  }

  // Internal links
  for (const [, href] of body.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const path = href.split(/[?#]/)[0] || '/';
    if (routes.has(path)) continue;
    if (await exists(join(dist, path))) continue;
    err(route, `broken internal link ${href}`);
  }

  // Honesty rules
  const text = body.replace(/<[^>]+>/g, ' ');
  if (/₹\s?[\d,]+\s*(\/|per)\s*(mo|month|yr|year|user)/i.test(text) || /pricing plans?/i.test(text)) {
    err(route, 'looks like a price or pricing plan — prices belong in each product, not this site');
  }
  for (const name of placeholderNames) {
    if (text.includes(name)) err(route, `shows unconfirmed placeholder name "${name}"`);
  }
  if (/lorem ipsum/i.test(text)) err(route, 'contains lorem ipsum');
}

// --- site files --------------------------------------------------------------
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8').catch(() => '');
if (!sitemap) err('sitemap.xml', 'missing');
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, u]) => u.replace(SITE, '') || '/');
for (const r of sitemapRoutes) if (!routes.has(r)) err('sitemap.xml', `lists ${r} but no page was built`);
for (const r of routes) {
  if (r === '/404' || r === '/services') continue; // not-found page; legacy page kept out of the sitemap
  if (!sitemapRoutes.includes(r)) warn('sitemap.xml', `page ${r} is not listed`);
}

const robotsTxt = await readFile(join(dist, 'robots.txt'), 'utf8').catch(() => '');
if (!robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) err('robots.txt', 'missing Sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robotsTxt)) err('robots.txt', 'blocks the whole site');

if (!(await exists(join(dist, '.htaccess')))) err('.htaccess', 'missing (needed on Hostinger for clean URLs and 404s)');
if (!routes.has('/404')) err('404.html', 'missing');

// --- report ------------------------------------------------------------------
console.log(`Checked ${pageFiles.length} pages and site files in dist/\n`);
for (const w of warnings) console.log(`  warning  ${w}`);
for (const e of errors) console.log(`  ERROR    ${e}`);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
