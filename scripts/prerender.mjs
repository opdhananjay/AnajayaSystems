/**
 * ============================================================================
 * PRERENDER.MJS — writes a real HTML file for every page after `vite build`
 * ============================================================================
 * Run by `npm run build`:
 *   1. vite build                                  → dist/ (browser bundle)
 *   2. vite build --ssr src/entry-server.jsx       → dist-ssr/ (Node renderer)
 *   3. node scripts/prerender.mjs                  → this file
 *
 * For each route in entry-server.js it renders the page, moves the page's
 * <title>/<meta>/<link> tags into <head>, puts the markup inside #root, and
 * writes dist/<route>.html (dist/index.html for "/", dist/404.html for the
 * not-found page). public/.htaccess maps clean URLs (/about) to these files
 * on Apache/LiteSpeed hosting such as Hostinger.
 * The browser then hydrates that HTML instead of building it from scratch.
 * No extra dependencies: uses React 19's react-dom/static.
 * ============================================================================
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

// Start from the built index.html, minus the fallback SEO tags meant only
// for the un-rendered SPA shell (each page supplies its own).
const template = (await readFile(join(dist, 'index.html'), 'utf8'))
  .replace(/<!--\s*Default metadata[\s\S]*?-->\s*/, '')
  .replace(/<title>[\s\S]*?<\/title>\s*/, '')
  .replace(/<(meta|link) data-static-seo[^>]*>\s*/g, '')
  .replace(/<script data-static-seo[\s\S]*?<\/script>\s*/g, '');

if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html has no empty <div id="root"></div> to fill.');
}

const outputPath = (route) => {
  if (route === '/') return join(dist, 'index.html');
  return join(dist, `${route.slice(1)}.html`); // /about → about.html, /404 → 404.html
};

let count = 0;
for (const route of routes) {
  const markup = await render(route);

  // React places hoisted head tags (title, meta, link) before the app markup.
  const appStart = markup.indexOf('<div');
  if (appStart < 0) throw new Error(`No app markup rendered for ${route}`);
  const head = markup.slice(0, appStart);
  const body = markup.slice(appStart);

  if (!/<title>/.test(head)) throw new Error(`No <title> rendered for ${route}`);
  if (body.includes('<template')) throw new Error(`Streaming fallback left in ${route}`);

  const page = template
    // Comment markers let src/main.jsx remove these tags when it renders a
    // page fresh instead of hydrating it (URLs with a query string).
    .replace('</head>', `    <!--prerendered-head-->${head}<!--/prerendered-head-->\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const file = outputPath(route);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page, 'utf8');
  count += 1;
  console.log(`  prerendered ${route.padEnd(30)} → ${file.slice(root.length + 1)}`);
}

await rm(ssrDir, { recursive: true, force: true });
console.log(`✓ ${count} pages pre-rendered`);
