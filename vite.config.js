import { defineConfig } from 'vite'
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/chapters/')) return 'chapter-notes'
        },
      },
    },
  },
})
