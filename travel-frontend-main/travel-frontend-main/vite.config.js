import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Use relative base so the built app can be hosted under GitHub Pages or any subpath
  base: './',
  plugins: [react()],
})
