import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  // `npm run preview` serves dist/ like a static host: each URL gets its own
  // pre-rendered dist/<route>/index.html instead of falling back to the
  // homepage. The dev server keeps normal SPA behaviour.
  appType: isPreview ? 'mpa' : 'spa',
  build: {
    cssCodeSplit: true,
    rolldownOptions: {
      output: {
        // Vendor chunks. Vite 8 bundles with Rolldown, where a chunk group
        // also captures its modules' dependencies. With the old manualChunks
        // setup, the framer-motion group captured React, so every page
        // downloaded framer-motion (~40 KB gzip). Priorities fix that: React
        // is claimed first, and framer-motion now loads only on the legacy
        // pages that still use it.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|react-helmet-async|cookie|set-cookie-parser|invariant|shallowequal|react-fast-compare)[\\/]/,
              priority: 30,
            },
            { name: 'icons', test: /node_modules[\\/]lucide-react[\\/]/, priority: 20 },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
}))
