import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({ 
    include: /\.(jsx|js)$/,
    babel: {
      plugins: [],
    },
  })],
  resolve: {
    extensions: ['.js', '.jsx', '.json', '.css'],
  },
  oxc: {
    include: /\.(jsx|js)$/,
  },
})
