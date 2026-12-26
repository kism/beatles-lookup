import { defineConfig } from 'cf/config'

// No entry point: the Cloudflare Vite plugin builds an assets-only Worker
export default defineConfig({
  worker: {
    name: 'beatles-lookup',
    compatibilityDate: '2026-09-30',
    // Serve index.html for /releases (and any other path); routing happens in router.ts
    assets: { notFoundHandling: 'single-page-application' },
    // Deploys replace every custom domain on the Worker with this list, so the Preview domain must live here too or a
    // deploy removes it. Previews are served at *.<hostname>
    domains: [
      'beatles.autist.network',
      { hostname: 'beatles-preview.autist.network', production: false, previews: true },
    ],
    // Per-version preview links (<version>-beatles-lookup.<subdomain>.workers.dev) for non-production branches; the
    // bare workers.dev URL stays off
    workersDev: false,
    previewUrls: true,
  },
})
