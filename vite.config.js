import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'logo.svg'],
      manifest: {
        // ... igual que en el Entregable 6
      },
      // Reglas de caché del service worker
      workbox: {
        runtimeCaching: [
          {
            // Consultas a /me y /items de la API de Rubrika
            urlPattern: /^https:\/\/rubrika\.mx\/api\/v1\/(me|items)/,
            method: 'GET',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-rubrika',
              networkTimeoutSeconds: 5,
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 // 24 horas
              },
              cacheableResponse: {
                statuses: [200]
              }
            }
          }
        ]
      }
    })
  ]
})