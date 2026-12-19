import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/mermaid') ||
            id.includes('node_modules/@mermaid-js') ||
            id.includes('node_modules/cytoscape') ||
            id.includes('node_modules/d3') ||
            id.includes('node_modules/dagre') ||
            id.includes('node_modules/elkjs') ||
            id.includes('node_modules/katex') ||
            id.includes('node_modules/khroma')
          ) {
            return 'mermaid-vendor'
          }
        },
      },
    },
  },
})
