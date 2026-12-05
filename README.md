# Kaz Software redesign

The public site is a multi-page React and TypeScript app. Vite builds the static pages for GitHub Pages. An Express workspace supplies the API health endpoint and is the starting point for future blog and inquiry endpoints.

## Run locally

Use Node.js 22.12 or newer. CI uses Node.js 24. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The default frontend runs with three demo blog posts and an email-draft contact flow. To run Express alongside it, open a second terminal.

```sh
npm run dev:api
curl http://127.0.0.1:3002/api/health
```

## Check and preview a build

```sh
npm test
npm run build
npm run preview
```

The web output is in `apps/web/dist/`. The API compiles to `apps/api/dist/`. Use `npm run start --workspace @kaz/api` to run the compiled API.

## Publish the static preview

Enable GitHub Actions as the Pages source in the repository settings. Every push to `main` starts the [Publish GitHub Pages workflow](.github/workflows/pages.yml). You can also start it from the Actions tab. The workflow builds the frontend and publishes `apps/web/dist/`. Vite generates a real HTML entry for every registered URL, including nested pages.

## Find the right guide

| Task | Guide |
| --- | --- |
| Add or edit a page, change routing, or find a shared component | [Architecture](docs/ARCHITECTURE.md) |
| Match page layouts, typography, motion, or mobile behavior | [Design](docs/DESIGN.md) |
| Connect the blog or inquiry form to an API | [API contracts](docs/API.md) |
| Compare the redesign with Wix or prepare a production cutover | [Migration and launch checks](docs/MIGRATION.md) |
| Make and verify a repository change | [Contributor and agent instructions](AGENTS.md) |
