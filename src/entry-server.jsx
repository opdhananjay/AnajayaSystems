/**
 * ============================================================================
 * ENTRY-SERVER.JSX — build-time pre-rendering (used by scripts/prerender.mjs)
 * ============================================================================
 * Renders one route to HTML in Node. React 19's prerender waits for lazy
 * pages to load, so the output contains the full page content. Helmet's
 * <title>/<meta>/<link> tags are hoisted by React; the script moves them
 * into <head>.
 * Never imported by the browser bundle.
 * ============================================================================
 */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from './App';
import { products } from './data/products';

/** Every URL to pre-render. Add new pages here and to public/sitemap.xml. */
export const routes = [
  '/',
  '/products',
  ...products.map((p) => `/products/${p.slug}`),
  '/custom-software-development',
  '/industries',
  '/about',
  '/contact',
  '/services', // legacy page, kept reachable
  '/404',
];

const toHtml = async (url) => {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <HelmetProvider context={{}}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
    // Never split large finished sections into script-swapped chunks.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
};

export const render = (url) => toHtml(url);
