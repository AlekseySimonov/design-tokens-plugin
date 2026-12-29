import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  build: {
    // Keep the UI and manifest produced by the first build.
    emptyOutDir: false,
    lib: {
      entry: 'src/plugin/code.ts',
      formats: ['iife'],
      name: 'FigmaPlugin',
      fileName: () => 'code.js',
    },
  },
})
