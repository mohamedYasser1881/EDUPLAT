import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Dev proxy — avoids CORS issues when running all services locally
  server: {
    port: 5173,
    proxy: {
      // AI agent (FastAPI :8000)
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      // Platform backend (Express :3000) — health + auth + dashboard + courses + gamification
      '/auth':         { target: 'http://localhost:3000', changeOrigin: true },
      '/dashboard':    { target: 'http://localhost:3000', changeOrigin: true },
      '/courses':      { target: 'http://localhost:3000', changeOrigin: true },
      '/gamification': { target: 'http://localhost:3000', changeOrigin: true },
    },
  },
})
