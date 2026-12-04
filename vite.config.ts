import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
   server: {
    proxy: {
      '/api': {
        target: 'https://localhost:7267', //  backend API URL
        changeOrigin: true,
      },
    },
  },
})
