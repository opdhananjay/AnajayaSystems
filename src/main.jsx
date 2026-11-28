import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { initializeGoogleIntegrations } from './seo/googleIntegrations'

// The un-rendered shell (dev server, `build:spa`) carries fallback SEO tags
// for crawlers. Remove them so each page's own tags are the only ones.
// Pre-rendered pages (npm run build) don't contain them.
document.querySelectorAll('[data-static-seo]').forEach((el) => el.remove());

initializeGoogleIntegrations({
  ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID,
  gtmId: import.meta.env.VITE_GTM_ID,
})

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
)

// Pre-rendered HTML is hydrated (made interactive in place). Pages were
// rendered without a query string, so URLs with one (e.g. /contact?type=…)
// render fresh to avoid a mismatch.
if (container.hasChildNodes() && !window.location.search) {
  hydrateRoot(container, app)
} else {
  // Rendering fresh: drop the pre-rendered head tags (between the
  // prerendered-head comment markers) so the page's own tags aren't doubled.
  const nodes = [...document.head.childNodes]
  const isMarker = (n, text) => n.nodeType === Node.COMMENT_NODE && n.data === text
  const start = nodes.findIndex((n) => isMarker(n, 'prerendered-head'))
  const end = nodes.findIndex((n) => isMarker(n, '/prerendered-head'))
  if (start >= 0 && end > start) nodes.slice(start, end + 1).forEach((n) => n.remove())
  createRoot(container).render(app)
}
