import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/plugin/code.ts',
      formats: ['iife'],
      name: 'FigmaPlugin',
      fileName: () => 'code.js',
    },
  },
})
