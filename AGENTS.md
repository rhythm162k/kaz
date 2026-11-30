# Working on the Kaz Software redesign

Start with the [README](README.md) for workspace commands. Use the [architecture](docs/ARCHITECTURE.md), [design guide](docs/DESIGN.md), [API contract](docs/API.md), and [migration guide](docs/MIGRATION.md) for decisions specific to your change.

- Work in the affected npm workspace. Run installs from the repository root and keep the root `package-lock.json` as the dependency lockfile.
- Keep public content in `apps/web` and server responsibilities in `apps/api`. Put browser requests to the backend behind the existing [API adapter](apps/web/src/api.ts). When an endpoint changes, update its contract, callers, and tests together.
- Preserve Kaz's existing copy, brand assets, and public link destinations unless the task asks to change them. Verify content and redirects against the local captures when available. Follow the [migration guide](docs/MIGRATION.md) for route changes.
- Treat `site-reference/` as local research material. If it is missing from a fresh clone, the app and tests should still work. Keep captured HTML, logs, and other reference data out of the build and out of commits.
- Keep local configuration in the relevant workspace. `VITE_*` values are readable by browsers. Store credentials and delivery-provider configuration on the server when those integrations are implemented.
- Run `npm test` and `npm run build` from the root for code changes. For UI work, also check the affected interaction on a phone-width and desktop viewport. Check keyboard focus and reduced motion when changing navigation or animation.
- When testing contact, use a mock response or a designated test service. The demo opens an email draft and should never require sending a real inquiry to verify the UI.
