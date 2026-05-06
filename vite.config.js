import { defineConfig } from 'vite'

export default defineConfig({
  root: 'frontend',
  publicDir: '../public',
  // Enable watching files outside root (for vedieo folder)
  server: {
    fs: {
      allow: ['..']
    }
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
})

