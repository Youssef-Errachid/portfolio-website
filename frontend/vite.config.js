import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const backendTarget = process.env.VITE_BACKEND_ORIGIN || 'http://localhost:8080'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    include: /\.(jsx|js)$/,
  })],
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
  },
  server: {
    proxy: {
      '/api': {
        target: backendTarget,
        changeOrigin: true,
      },
      '/uploads': {
        target: backendTarget,
        changeOrigin: true,
      },
    },
  },
  oxc: {
    include: /\.(jsx|js)$/,
  },
})
