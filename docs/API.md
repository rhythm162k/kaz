# API contracts

The [web adapter](../apps/web/src/api.ts) handles blog reads and inquiry submissions. The [Express app](../apps/api/src/app.ts) currently serves the health endpoint. The other endpoints below describe the frontend contract for a future implementation.

## Endpoints

| State | Method and path for base `/api` | Contract |
| --- | --- | --- |
| Available | `GET /api/health` | HTTP 200 with `{ "status": "ok" }`. Confirms the Express process responds. |
| Planned | `GET /api/blog/posts` | HTTP 200 with an array of public post summaries. An empty array is valid. |
| Planned | `GET /api/blog/posts/:slug` | HTTP 200 with a published post. HTTP 404 gives the article its own unavailable state. |
| Planned | `POST /api/contact` | JSON with string fields `email` and `message`. The frontend treats any 2xx as success and accepts an empty response body. |

## Blog response fields

- A summary requires `slug`, `title`, and `summary`, all strings.
- A detail response also requires `paragraphs`, an array of strings. It can include `sections`, an array of objects with a `title` and a `paragraphs` array.
- Either response can include `category`, `author`, an ISO `publishedAt` value, and `cover` with an image URL in `src` and alternative text in `alt`.
- The adapter URL-encodes the slug. The three demo posts have generated article URLs. Additional API posts use the blog query-string route until they have registered static paths.
- A failed primary read shows an error. Related reading is optional when loading an article.

## Inquiry behavior

[EstimateForm](../apps/web/src/EstimateForm.tsx) handles Contact Us, estimates, and the MIS demo form. Standard inquiries require a valid email and allow an empty message. The MIS form requires a name, also requires email in API mode, and includes its additional fields in the message text. The form shows pending status, clears after a successful API submission, and preserves the visitor’s input if the request fails.

## Configuration and verification

- Leave `VITE_API_BASE_URL` unset for the [demo articles](../apps/web/src/demo-posts.ts) and email-draft flow. The visitor reviews and sends the draft in their own mail app.
- Use [`apps/web/.env.example`](../apps/web/.env.example) as the local configuration reference. Set the base to `/api` once the target server implements the required routes. For a separate API origin, supply its public base URL and configure that server to allow the web origin.
- `VITE_*` values are included in the browser build. Store credentials and email delivery settings on the server. Agree on validation, abuse controls, inquiry retention, and delivery behavior when implementing the endpoint.
- Use the [adapter tests](../apps/web/src/api.test.ts) and [Express health test](../apps/api/test/health.test.ts) as executable examples. Verify the form with a mock or designated test destination.
