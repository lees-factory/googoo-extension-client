import path from 'node:path';
import { defineConfig } from 'vite';

/** Content script는 IIFE로 빌드 (MV3 content_scripts는 type: module 미지원) */
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'src/content/index.ts'),
      formats: ['iife'],
      name: 'ContentScript',
    },
    rollupOptions: {
      output: {
        entryFileNames: 'content.js',
      },
    },
    sourcemap: true,
    minify: true,
  },
});
