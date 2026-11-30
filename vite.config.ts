import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativa: funciona no GitHub Pages em /<nome-do-repositorio>/
export default defineConfig({
  plugins: [react()],
  base: './',
})
