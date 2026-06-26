import { defineConfig } from 'vite'
import type { Connect } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Dev-only: serve the built template previews in public/previews/<slug>/.
 *
 * The live-preview iframe loads "/previews/<slug>/" (an extension-less
 * directory URL). Vite's SPA html-fallback would rewrite that to the MAIN
 * app's index.html — so the iframe showed Website Vault instead of the
 * template. We rewrite the directory URL to the template's own index.html
 * before the fallback runs. Static hosts already serve a folder's index.html
 * in production, so this is only needed for `vite dev`.
 */
function previewStaticPlugin() {
  return {
    name: 'website-vault:preview-static',
    apply: 'serve' as const,
    configureServer(server: { middlewares: Connect.Server }) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [path, query] = req.url.split('?')
          if (/^\/previews\/[^/]+\/$/.test(path)) {
            req.url = `${path}index.html${query ? '?' + query : ''}`
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), previewStaticPlugin()],
})
