import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // penting untuk ngrok
    allowedHosts: ['ba27a1940763.ngrok-free.app'], // tambahkan host ngrok kamu
  }
})
