import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite + React setup. `base: './'` keeps asset paths relative so the built
// files work on GitHub Pages or any static host without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
})
