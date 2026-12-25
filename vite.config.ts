import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Path relatif agar situs jalan di domain sendiri maupun di subfolder GitHub Pages.
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3002,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3002,
  },
})
