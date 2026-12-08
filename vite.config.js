import { defineConfig } from 'vite';

// Источники лежат в src/, а собранный сайт складывается в корень репозитория:
// GitHub Pages отдаёт master / (root), поэтому index.html + assets/ должны быть в корне.
export default defineConfig({
  root: 'src',
  base: '/',
  publicDir: '../public',
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    host: true,
    allowedHosts: true,
    port: 5173,
  },
  preview: {
    host: true,
    allowedHosts: true,
    port: 4173,
  },
});
