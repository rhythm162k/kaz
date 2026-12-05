# Architecture

The monorepo uses npm workspaces and a single lockfile. The web and API workspaces build independently.

| Workspace | Owns | Output |
| --- | --- | --- |
| `apps/web` | React pages, static content, media, interactions, and the browser API adapter | `apps/web/dist/` |
| `apps/api` | The Express app and server process | `apps/api/dist/` |
| `.github/workflows` | CI for both workspaces and static web publication on pushes to `main` or manual runs | CI results and the GitHub Pages artifact |

## How a page loads

[Vite](../apps/web/vite.config.ts) combines the shared [HTML template](../apps/web/index.html) with [page metadata](../apps/web/page-metadata.json). The metadata groups URLs under their React entry and supplies the title and optional description. Vite serves these entries in development and emits one `index.html` per URL in production. Relative scripts, styles, and assets support deployment under a repository subpath.

The HTML sets the route data the React entry reads and provides a root for [mountPage](../apps/web/src/mount-page.tsx). React renders the page, including the [shared header and footer](../apps/web/src/SiteLayout.tsx). The [interaction module](../apps/web/src/homepage-interactions.ts) initializes navigation, disclosures, estimate triggers, media playback, and scroll effects after mounting.

Open Graph previews use each page's metadata and the shared Kaz social image. Set `VITE_SITE_URL` in the build environment to the public site URL, including its subpath, when publishing outside the current GitHub Pages site.

## Where to edit pages

| Page family | React entry and content |
| --- | --- |
| Homepage | [main.tsx](../apps/web/src/main.tsx) and [HomePage.tsx](../apps/web/src/HomePage.tsx) |
| Company | [company.tsx](../apps/web/src/company.tsx), [content](../apps/web/src/company-content.ts), and [routes](../apps/web/src/company-routes.ts) |
| Services | [services.tsx](../apps/web/src/services.tsx), [content](../apps/web/src/service-content.json), and [routes](../apps/web/src/service-routes.ts) |
| Industries | [industries.tsx](../apps/web/src/industries.tsx), [content](../apps/web/src/industry-content.json), and [routes](../apps/web/src/industry-routes.ts) |
| Solutions and Technologies | [solutions.tsx](../apps/web/src/solutions.tsx) and [technologies.tsx](../apps/web/src/technologies.tsx) use [ProductPage](../apps/web/src/product-page.tsx) with their own [Solutions content](../apps/web/src/solution-content.json) and [Technologies content](../apps/web/src/technology-content.json) |
| Our Work and case studies | [our-work.tsx](../apps/web/src/our-work.tsx) and [work content and aliases](../apps/web/src/work-content.json) |
| Blog | [blog.tsx](../apps/web/src/blog.tsx) and [demo posts](../apps/web/src/demo-posts.ts) |
| Contact | [contact.tsx](../apps/web/src/contact.tsx) and [EstimateForm](../apps/web/src/EstimateForm.tsx) |

To add a page, update the family’s content and route mapping, then register the URL under the corresponding TSX entry in `page-metadata.json`. Use the clean path as the metadata key, such as `/company/awards`. The build emits `company/awards/index.html`. Check the URL directly, including any working aliases or navigation links.

## Data and deployment boundaries

The [API adapter](../apps/web/src/api.ts) returns local demo posts and an email-draft result when no API base URL is set. With a base URL configured, it makes HTTP requests as described in the [API contracts](API.md). Vite proxies `/api` to port 3002 in development. The [Express app factory](../apps/api/src/app.ts) registers the health route, and the [server entry](../apps/api/src/server.ts) starts the listener.

The production plan is to add read-only blog endpoints and server-side inquiry delivery. PostgreSQL is the intended store if Kaz needs to manage published articles in the app. Docker packaging and AWS deployment are future work. The current GitHub Pages workflow publishes only the frontend.
