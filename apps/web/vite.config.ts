import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath, type Plugin } from 'vite';
import metadata from './page-metadata.json' with { type: 'json' };
import { companyRoutes } from './src/company-routes.ts';

type PageMetadata = { title: string; description?: string };
type Page = PageMetadata & { route: string; entry: string; htmlPath: string };

const appRoot = normalizePath(fileURLToPath(new URL('./', import.meta.url)));
const templatePath = appRoot + 'index.html';
const siteUrl = process.env.VITE_SITE_URL || 'https://rhythm162k.github.io/kaz/';
const socialImage = new URL('kaz-social-preview.png', siteUrl.endsWith('/') ? siteUrl : siteUrl + '/').href;
const pages = new Map<string, Page>();

for (const [entry, routes] of Object.entries(metadata)) {
  for (const [route, details] of Object.entries<PageMetadata>(routes)) {
    if (pages.has(route)) throw new Error(`Duplicate page route: ${route}`);
    const htmlPath = route === '/' ? '/index.html' : route + '/index.html';
    pages.set(route, { ...details, route, entry, htmlPath });
  }
}

const pageAttributes: Record<string, string> = {
  industries: 'data-industry-route',
  services: 'data-service-route',
  solutions: 'data-solution-route',
  technologies: 'data-technology-route',
  'our-work': 'data-work-route',
};

function pageAttribute({ entry, route }: Page) {
  if (entry === 'company') {
    const company = companyRoutes.find(({ path }) => '/' + path === route + '/');
    if (!company) throw new Error(`Missing Company route: ${route}`);
    return ` data-company-page="${company.id}"`;
  }
  if (entry === 'blog' && route.startsWith('/blog/')) {
    return ` data-blog-slug="${escapeHtml(route.slice('/blog/'.length))}"`;
  }
  const attribute = pageAttributes[entry];
  return attribute ? ` ${attribute}="${escapeHtml(route)}"` : '';
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function renderPage(page: Page) {
  const root = page.route === '/' ? './' : '../'.repeat(page.route.slice(1).split('/').length);
  const values: Record<string, string> = {
    title: escapeHtml(page.title),
    description: page.description === undefined ? '' : `<meta name="description" content="${escapeHtml(page.description)}">`,
    socialDescription: page.description === undefined ? '' : `<meta property="og:description" content="${escapeHtml(page.description)}">`,
    socialImage: escapeHtml(socialImage),
    pageAttribute: pageAttribute(page),
    root,
    entry: page.entry,
  };
  return readFileSync(templatePath, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key]);
}

const files = new Map([...pages.values()].map((page) => [appRoot + page.htmlPath.slice(1), page]));

function pageEntries(): Plugin {
  return {
    name: 'kaz-page-entries',
    enforce: 'pre',
    resolveId(id) {
      if (files.has(id)) return id;
    },
    load(id) {
      const page = files.get(id);
      if (page) return renderPage(page);
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        const url = new URL(req.url ?? '/', 'http://localhost');
        const route = url.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
        const page = pages.get(route);
        if (!page) return next();
        if (url.pathname === route && route !== '/') {
          res.writeHead(302, { Location: route + '/' + url.search });
          res.end();
          return;
        }
        try {
          const html = await server.transformIndexHtml(page.htmlPath, renderPage(page), req.url);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [pageEntries()],
  input: [...files.keys()],
  build: { assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://127.0.0.1:3002' } },
});
