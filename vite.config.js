import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' lets the build run from any path (GitHub Pages /portfolio/, Vercel root, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
