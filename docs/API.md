# API contracts

The web app uses the [API adapter](../apps/web/src/api.ts) for blog reads and estimate submissions. The [Express app](../apps/api/src/app.ts) currently exposes the health route. The blog and contact routes below describe what the frontend expects when an API is configured.

| Status | Method and path | Contract |
| --- | --- | --- |
| Implemented | `GET /api/health` | HTTP 200 with JSON `{ "status": "ok" }`. This checks the Express process. |
| Planned | `GET /api/blog/posts` | HTTP 200 with a JSON array of objects containing `slug`, `title`, and `summary`, all strings. An empty list is valid. |
| Planned | `GET /api/blog/posts/:slug` | HTTP 200 with the same fields and `paragraphs` as a string array. HTTP 404 indicates that the public article is unavailable. |
| Planned | `POST /api/contact` | JSON request with `email` and `message` strings. The frontend treats any 2xx response as success and does not require a response body. |

Blog summaries and detail responses may include `category`, `author`, an ISO `publishedAt` date, and `cover` with a `src` URL and `alt` text. Detail responses may also include `sections`, an array of objects with a `title` and `paragraphs`. The original plain-text response fields still work on their own.

## Frontend configuration

- With `VITE_API_BASE_URL` unset, the adapter returns [three demo posts](../apps/web/src/demo-posts.ts). The contact form opens an email draft for the visitor to review and send.
- Set `VITE_API_BASE_URL=/api` for a same-origin API implementing these routes. The adapter appends `/blog/posts`, `/blog/posts/:slug`, or `/contact` to the configured prefix. Copy the [example environment file](../apps/web/.env.example) to `apps/web/.env.local` for local development.
- When the API is on a separate origin, configure that server to allow the frontend origin. Vite reads the value at build time for production. Keep the base URL public and put credentials on the server.
- With an API configured, failed requests show errors. Contact failures keep the form values and do not switch to an email draft. A missing blog article has its own state.

## Implementation boundaries

The public blog endpoints serve published content. Authoring, authentication, pagination, rich-text format, and error response schemas are future decisions. The frontend currently sends plain text for contact and renders plain text paragraphs for blog posts. The estimate form requires email and allows an empty message. Keep the client and server rules aligned when implementing server-side validation.

For executable examples, see the [adapter tests](../apps/web/src/api.test.ts) and the [Express health test](../apps/api/test/health.test.ts).
