import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
// Group project v1.1 · Setup lead 2419134
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/apple-touch-icon.png'],
      manifest: {
        name: 'CampusEats · s2-group-sisdi',
        short_name: 'CampusEats',
        description: 'Pre-order food from IIUM mahallah shops.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: "#00685e",
        background_color: '#f7f8fa',
        icons: [
          { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/__\//],
        runtimeCaching: [
          // ── Feature: Opening Hours and Sold Out · owner 2419134 ──
          {
            urlPattern: ({ url }) => url.pathname === '/data/opening-soldout.json',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'hours-meta'},
          },

          // ── Feature: Allergen & Halal · owner 2414362 ──
        {
          urlPattern: ({ url }) =>
            url.pathname === '/data/allergen-halal.json',
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'allergen-halal-data',
          },
        },

          // ── Feature: Favourites · owner 2416264 ──
          {
            urlPattern: ({ url }) => url.pathname === '/data/favourites.json',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'favourites-data',
            },
          },
          
          // ── Feature: <feature> · owner <matric> ──

          // ── Feature: <feature> · owner <matric> ──

          // ── App: Skip Workbox cache for Firestore WebChannel connectivity probes ──
          {
            urlPattern: ({ url }) =>
              url.origin === 'https://www.google.com' && url.pathname === '/images/cleardot.gif',
            handler: 'NetworkOnly',
          },

           // ── App: menu photos (links to other sites) · Setup lead ──
           {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'menu-images',
              expiration: { maxEntries: 60, maxAgeSeconds:  60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            }
           }
        ]
      }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})
