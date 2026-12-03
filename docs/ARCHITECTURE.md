# Architecture

Kaz is a static-first public site with one API. An npm-workspaces monorepo keeps frontend and API changes in one pull request and gives both workspaces one lockfile. Each workspace builds its own artifact.

```text
kaz/
├── apps/web/            React and TypeScript frontend, built by Vite
├── apps/api/            Node.js and Express API, built by TypeScript
├── docs/                Architecture, design, API, and migration guides
├── .github/workflows/   GitHub Actions checks
├── site-reference/      Local Wix crawl, ignored by Git
└── package-lock.json   Shared dependency lockfile
```

## What runs today

| Area | Where to start | Responsibility |
| --- | --- | --- |
| Homepage | [HTML entry](../apps/web/index.html), [React entry](../apps/web/src/main.tsx), [page sections](../apps/web/src/HomePage.tsx) | Local homepage content, navigation, and links to routes still on the live site. |
| Shared layout | [Site layout](../apps/web/src/SiteLayout.tsx), [interaction code](../apps/web/src/homepage-interactions.ts) | Provides the header, footer, drawer, and estimate form. Initializes navigation, disclosures, media, and scroll effects after each page mounts. |
| Company | [HTML entries](../apps/web/company/), [React entry](../apps/web/src/company.tsx), [content](../apps/web/src/company-content.ts) | Six static pages that share a route list, layout, and section components. Careers links to the live site for current openings. |
| Contact Us | [React entry](../apps/web/src/contact.tsx) | Static contact page using the shared form and API adapter. In demo mode, the form opens an email draft. |
| Services | [React entry](../apps/web/src/services.tsx), [content](../apps/web/src/service-content.json) | Static overview and service detail pages. Web, Mobile, and Desktop engineering have separate URLs, and related project links connect to the local portfolio. |
| Our Work | [React entry](../apps/web/src/our-work.tsx), [content](../apps/web/src/work-content.json) | Static project listings, case studies, and legacy path entries under `our-work/` and `portfolio/`. The media lives with the web assets. |
| Demo blog | [HTML entry](../apps/web/blog/index.html), [React entry](../apps/web/src/blog.tsx), [demo posts](../apps/web/src/demo-posts.ts) | Read-only articles on a separate Vite entry. The list and article views use the same adapter in demo and API modes. |
| Browser data access | [API adapter](../apps/web/src/api.ts), [estimate form](../apps/web/src/EstimateForm.tsx) | Selects demo or HTTP behavior. The estimate form owns pending and feedback states. |
| Express | [App factory](../apps/api/src/app.ts), [server entry](../apps/api/src/server.ts) | The app factory registers the health route. The server entry binds the listener, so tests can start their own server. |
| CI | [Workflow](../.github/workflows/ci.yml) | Runs the root install, tests, and builds on pushes and pull requests using Node 24. |

The web build goes to `apps/web/dist/` and uses relative asset URLs for static hosting on a repository subpath. The API compiles to `apps/api/dist/`. In development, Vite proxies `/api` to Express on port `3002`.

## Planned system

```mermaid
flowchart LR
    Browser["Visitor's browser"] --> Web["Static React site"]
    Web -->|"/api"| API["Express"]
    API -->|Published articles| DB["Postgres"]
    API -->|Contact inquiries| Mail["Email delivery"]
```

- Keep marketing pages, case studies, and FAQs as static content initially. Add a CMS if Kaz needs to edit them independently of a deployment.
- Start with public read endpoints for published articles. Store blog content in Postgres when production publishing is implemented. Decide how Kaz will publish articles before building any authoring or authentication UI.
- Have Express validate, rate-limit, and route public form submissions to the agreed destination. Keep delivery credentials and message processing on the server. Decide whether to retain inquiries before adding database storage for them.
- Keep blog and contact responsibilities in the same Express app. Revisit a shared contracts workspace if both apps need the same runtime schemas or types.
- The planned production default is one domain with `/api` routed to Express. Containerize the API and run Postgres separately. AWS is a likely target, and service choices and deployment automation are still open.

See [API contracts](API.md) for the frontend's expected request and response shapes and the [migration guide](MIGRATION.md) for public routes and launch checks.
