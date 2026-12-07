import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite + React setup. `base: './'` keeps asset paths relative so the built
// files work on GitHub Pages or any static host without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        // keep react in its own file so the browser can cache it
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
        },
      },
    },
  },
})
