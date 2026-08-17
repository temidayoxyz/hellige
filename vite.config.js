import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/hellige/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        visit: resolve(__dirname, 'visit.html'),
        archive: resolve(__dirname, 'archive.html')
      }
    }
  }
})
