import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
  server: {
    host: true,
    allowedHosts: ['.ngrok-free.app'],
  },
  plugins: [tanstackRouter({ autoCodeSplitting: true }), react(), tailwindcss()],
})
