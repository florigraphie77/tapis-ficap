import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Chemin relatif pour fonctionner sur GitHub Pages (https://<owner>.github.io/<repo>/)
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    host: '127.0.0.1',
  },
})
