import { defineConfig } from 'vite';
import { companyRoutes } from './src/company-routes.ts';
import services from './src/service-content.json' with { type: 'json' };
import { industryPaths } from './src/industry-routes.ts';
import { solutionPaths } from './src/solution-routes.ts';
import work from './src/work-content.json' with { type: 'json' };

const workPaths = ['/our-work', '/ourwork', '/portfolio', ...Object.keys(work.projects), ...Object.keys(work.aliases)];
const workEntries = workPaths.map((path) => path.slice(1) + '/index.html');

export default defineConfig({
  base: './',
  input: ['index.html', 'contact/index.html', 'blog/index.html', ...companyRoutes.map(({ path }) => path + 'index.html'), ...workEntries, ...[...industryPaths, ...solutionPaths].map((path) => path.slice(1) + '/index.html'), ...Object.keys(services).map((path) => path.slice(1) + '/index.html')],
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
});
