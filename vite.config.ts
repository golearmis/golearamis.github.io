import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The local CMS service is only proxied during `npm run dev`.
// It is never started by `npm run build` or shipped in dist/.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:4175',
      '/cms': {
        target: 'http://127.0.0.1:4175',
        rewrite: (p) => (p === '/cms' || p === '/cms/' ? '/' : p.replace(/^\/cms/, '')),
      },
    },
  },
})
