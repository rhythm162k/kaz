# Kaz Software redesign

This repository uses npm workspaces with a single root lockfile.

- `apps/web` contains the React homepage, Company pages, Our Work and case studies, the Services, Technologies, Solutions, and Industries pages, Contact Us, and the demo blog.
- `apps/api` contains the Express server.
- `.github/workflows/ci.yml` installs dependencies, tests both apps, and builds both apps.

From the repository root, run `npm ci`, then `npm run dev` for the frontend and `npm run dev:api` in a second terminal for Express. Express listens on `127.0.0.1:3002` by default and serves `GET /api/health`. Vite proxies `/api` to that address in development.

Run `npm test` for both workspaces and `npm run build` to type-check and build them. To run the compiled API, use `npm run start --workspace @kaz/api`.

The local crawl reference lives in `site-reference/wix-captures/` and `site-reference/report.json`. Git ignores both paths and the production build uses neither.

## Publish the static site to GitHub Pages

After the [Pages workflow](.github/workflows/pages.yml) is on the default branch, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. Then open **Actions → Publish GitHub Pages** and use **Run workflow** on the default branch.

The workflow builds the web workspace and publishes `apps/web/dist/`. The homepage, Company pages, portfolio, Services, Technologies, Solutions, Industries, Contact Us, and demo blog run on static hosting. The contact and estimate forms open an email draft in demo mode.

## Project guide

- [Architecture](docs/ARCHITECTURE.md) explains the workspaces, data flow, and planned production stack.
- [Design guide](docs/DESIGN.md) records the visual conventions, mobile behavior, and motion patterns.
- [API contracts](docs/API.md) covers demo behavior, environment setup, and frontend endpoints.
- [Migration and launch checks](docs/MIGRATION.md) covers the Wix evidence, public URLs, and cutover checks.
- [Agent instructions](AGENTS.md) covers how to make and verify changes in this repository.
