import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  input: ['index.html', 'blog/index.html'],
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
});
