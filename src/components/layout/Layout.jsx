/**
 * ============================================================================
 * LAYOUT.JSX — Page shell: skip link, Navbar, page content, Footer
 * ============================================================================
 * - Lazy pages load inside this Suspense boundary, so the header and footer
 *   stay on screen while the next page's code downloads.
 * - Page changes fade in with a short CSS animation (.page-enter). The very
 *   first page is not animated, so pre-rendered HTML is visible immediately
 *   and matches what the browser hydrates. framer-motion is no longer needed
 *   here, which keeps it out of the bundle for every new page.
 * ============================================================================
 */

import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// Module-level: true only until the first page has mounted.
let isFirstPage = true;

const PageFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center text-ink-500" role="status" aria-live="polite">
    Loading…
  </div>
);

const Layout = () => {
  const { pathname } = useLocation();
  const animate = !isFirstPage;

  useEffect(() => {
    isFirstPage = false;
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink-900">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        key={pathname}
        className={`flex-1 outline-none ${animate ? 'page-enter' : ''}`}
      >
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
