/**
 * ============================================================================
 * APP.JSX — routes
 * ============================================================================
 * AppRoutes holds the route table and is shared by the browser (App, below)
 * and build-time pre-rendering (src/entry-server.jsx).
 *
 * To add a page:
 *   1. Create it in src/pages/ and add a lazy import + <Route> below.
 *   2. Add its URL to `routes` in src/entry-server.jsx (so it is pre-rendered).
 *   3. Add it to public/sitemap.xml.
 * ============================================================================
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, useEffect } from 'react';
import { Layout } from './components/layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CustomSoftware = lazy(() => import('./pages/CustomSoftware'));
const Industries = lazy(() => import('./pages/Industries'));

/**
 * ScrollToTop Component
 * ---------------------
 * Ensures the page scrolls to the top whenever the route changes.
 * This improves UX by not leaving users mid-page after navigation.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    // Hash link (e.g. /#products): the target may not exist yet while the
    // lazy page loads and the route transition runs, so retry briefly.
    let frame;
    const started = performance.now();
    const tryScroll = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (performance.now() - started < 2000) {
        frame = requestAnimationFrame(tryScroll);
      }
    };
    tryScroll();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

/**
 * Route table, without a router. Rendered inside <BrowserRouter> in the
 * browser (App below) and inside <StaticRouter> when pages are pre-rendered
 * at build time (src/entry-server.jsx). The Suspense boundary for lazy pages
 * lives in Layout, so the header and footer stay put while a page loads.
 */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          <Route path="custom-software-development" element={<CustomSoftware />} />
          <Route path="industries" element={<Industries />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
