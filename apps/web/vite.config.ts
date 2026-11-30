import { defineConfig } from 'vite';
import { companyRoutes } from './src/company-routes.ts';

export default defineConfig({
  base: './',
  input: ['index.html', 'blog/index.html', ...companyRoutes.map(({ path }) => path + 'index.html')],
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
});
