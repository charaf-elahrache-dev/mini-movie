import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Permet d'écrire du JSX dans les fichiers .js (structure demandée)
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ })],
  esbuild: { loader: 'jsx', include: /src\/.*\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } }
})
