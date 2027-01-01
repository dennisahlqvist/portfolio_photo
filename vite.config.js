import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project page: https://dennisahlqvist.github.io/portfolio_photo/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio_photo/',
})
