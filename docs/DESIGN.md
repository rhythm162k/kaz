# Design guide

The redesign keeps Kaz's dark palette, wordmark, original copy, and project imagery. The visual references informed the hierarchy, emphasis on client work, and plain-language service grouping. The current implementation lives in [homepage sections](../apps/web/src/HomePage.tsx), [styles](../apps/web/homepage/styles.css), and [interaction code](../apps/web/src/homepage-interactions.ts).

## Visual language

| Element | Convention |
| --- | --- |
| Canvas and surfaces | Black `#000`, charcoal `#151515`, and raised charcoal `#222`. Use the existing CSS tokens for surfaces and dividers. |
| Type | Manrope with system fallbacks. Use white for headings, gray for body copy, and monospace for short labels such as the hero kicker. |
| Accent | Kaz orange `#e07816` for filled actions and lighter orange `#f4a037` for secondary actions, focus rings, and standalone metrics. |
| Primary actions | Use a filled accent background with black text for actions such as **Get a FREE estimate** and **Book now**. |
| Secondary actions | **Start Now**, **Read more**, and **See more** use borderless accent text. Links brighten on hover and focus. A diagonal arrow can move slightly up and right when motion is enabled. |
| Cards | Use real headings, paragraphs, and links. Testimonial quotes and attributions are HTML, with separate portraits and video links. |

## Responsive layout and interactions

- Use the shared `.wrap` and `.section` classes as the baseline for width and spacing. Keep desktop rows left-aligned and center incomplete rows at mobile widths.
- At `760px` and below, the header uses a side drawer and a yellow phone icon with a `44px` tap area. The icon opens the Contact Us page. The same menu toggle rotates between two bars and an X.
- Keep long mobile sections scannable with the existing **Read more** and **See more** controls. Services show one introductory paragraph and two cards initially. The rest is available through disclosures. Preserve the full content on desktop.
- Keep keyboard focus visible, return focus after closing the drawer, and give icon-only actions accessible names. Check that the floating back-to-top button remains reachable without obscuring important content.
- Keep scroll reveals consistent within a section. The six project images alternate horizontal entry from left and right. Only standalone statistics count up. Inline numbers remain part of the text.
- Treat the services and metrics videos as low-contrast section backgrounds. The hero video provides the main media. The videos are muted, pause offscreen, and stay on their poster frames when reduced motion is enabled. Keep the services backdrop behind the entire section, including expanded content.

For a visual change, check a narrow phone and a desktop. Where applicable, test the drawer, disclosures, estimate dialog, and scroll reveals with keyboard navigation and reduced motion.
