import { defineConfig } from 'vite';
import { companyRoutes } from './src/company-routes.ts';
import work from './src/work-content.json' with { type: 'json' };

const workPaths = ['/our-work', '/ourwork', '/portfolio', ...Object.keys(work.projects), ...Object.keys(work.aliases)];
const workEntries = workPaths.map((path) => path.slice(1) + '/index.html');

export default defineConfig({
  base: './',
  input: ['index.html', 'blog/index.html', ...companyRoutes.map(({ path }) => path + 'index.html'), ...workEntries],
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
});
