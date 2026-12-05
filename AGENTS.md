# Working on the Kaz Software redesign

Read the [README](README.md) for workspace commands. Use [Architecture](docs/ARCHITECTURE.md) for routing and component ownership, [Design](docs/DESIGN.md) for UI patterns, [API contracts](docs/API.md) for request and response behavior, and [Migration](docs/MIGRATION.md) for original URLs and launch checks.

## Make the change in the owning workspace

- Run installs from the repository root and use the shared `package-lock.json`.
- Edit public copy, media, and components in `apps/web`. Keep the HTML shell in [one template](apps/web/index.html). Register public URLs, titles, and descriptions in [page-metadata.json](apps/web/page-metadata.json), then connect new routes to the relevant React entry and local link resolver.
- Reuse shared components and design tokens for repeated patterns. Preserve Kaz’s copy, brand assets, and link destinations unless the requested change calls for an update.
- Keep server code in `apps/api` and browser requests behind the [API adapter](apps/web/src/api.ts). Update the contract, callers, and tests together when changing an endpoint. Treat `VITE_*` values as public and store credentials on the server.
- Use `site-reference/` as optional local evidence for copy, media, and redirects. Keep captures, logs, and credentials out of commits and the build. A fresh clone should build and test without the reference folder.

## Verify the affected behavior

- Run `npm test` and `npm run build` from the root for code changes.
- For a UI change, check the affected page at desktop and phone widths. For navigation or motion changes, also check keyboard focus and reduced motion.
- For route changes, open the built URL directly and refresh it under a repository subpath. Check the page title, media, and links at its actual nesting depth.
- Verify contact with the local email draft, a mock response, or a designated test service. Keep real inquiries out of testing.
