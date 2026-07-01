import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

/**
 * Rewrites root-absolute `/assets/...` references to the configured `base`.
 *
 * The template references images as `/assets/...` so it runs at a domain root
 * when downloaded and run standalone (base `/` → this plugin is a no-op).
 * When the marketplace builds it for the live preview under a subpath
 * (`vite build --base=/previews/<slug>/`), those absolute paths would 404, so
 * we prefix them with the base at build time. Source files stay untouched.
 */
function assetBaseRewrite(): Plugin {
  let prefix = ''
  return {
    name: 'asset-base-rewrite',
    enforce: 'pre',
    configResolved(config) {
      prefix = config.base.replace(/\/$/, '')
    },
    transform(code, id) {
      if (!prefix) return null
      const file = id.split('?')[0]
      if (!/\.[jt]sx?$/.test(file) || file.includes('node_modules')) return null
      if (!code.includes('/assets/')) return null
      return { code: code.split('/assets/').join(prefix + '/assets/'), map: null }
    },
  }
}

export default defineConfig({
  plugins: [assetBaseRewrite(), react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:  ['react', 'react-dom', 'react-router-dom'],
          motion:  ['framer-motion'],
          icons:   ['lucide-react'],
        },
      },
    },
  },
})
