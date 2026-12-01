import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// VITE_BASE define a pasta onde o site fica publicado.
// No GitHub Pages o site fica em /aureum/; rodando local fica em /.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
