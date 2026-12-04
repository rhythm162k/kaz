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
| Cards | Use a top divider for editorial listings and a neutral charcoal action panel for calls to action. Standalone Customer Voice panels place the portrait and attribution beside the quote on desktop and below it on phones. Compact testimonials use the overlapping attribution layout. |

Use solid surfaces and neutral card borders. For text over photos or video, use a uniform dark overlay to maintain contrast.

## Responsive layout and interactions

- Use the shared `.wrap` and `.section` classes as the baseline for width and spacing. Keep desktop rows left-aligned and center incomplete rows at mobile widths.
- Use a dimmed background photo behind the title on Company, Services, Technologies, Solutions, and industry detail pages. Size the hero around its content so long titles and actions fit on phones.
- Use `--section-copy-width` for standalone section headings, passages, and quotes. It gives the copy 75% of the section’s inner width on desktop and 100% at 760px and below. Center the copy block within its section. In a split layout, let copy use its column’s available width.
- Case-study leads, captions, narratives, and outcomes use 90% of the section width on desktop. On phones, use the full section width.
- Render industry market snapshots and process steps as responsive text. Keep capability photos with their captions and use background photos on related-work cards.
- Use the shared Related Work card treatment across case studies, Services, Industries, Solutions, and Technologies. Keep the photo visible and place the title and description on a dark backing. Stack those cards at phone widths.
- Use the short top-left accent on editorial quote panels. Blog article copy and dividers align with the cover edges. The Industries, Our Work, and Solutions overviews can mix card widths while preserving reading order.
- For dense industry sections, pair the heading and introduction on desktop and give related details short, highlighted labels. Use the short animated underline on editorial subtitles, with a static line when reduced motion is enabled.
- On Solutions pages, give product screenshots and diagrams their own space at their original aspect ratio. Use neutral rules to group capability descriptions, and keep figures and testimonial attributions close to their supporting copy.
- Keep each case-study challenge image in the same card as its heading and description. Check the original page for those pairings and for photos that illustrate a whole section.
- Use the Services type and spacing scale for standalone editorial sections. Left-align long case-study and blog content inside its copy block. Keep the centered Company layouts where they are part of the page composition. On Services pages, left-align reading text inside its copy block. Use clear subheadings for feature groups, pair photos with the copy they illustrate, and give process steps and testimonials their own layouts. Review dense sections in the browser at 100% zoom.
- At `760px` and below, the header uses a side drawer and a yellow phone icon with a `44px` tap area. The icon opens the Contact Us page. The same menu toggle rotates between two bars and an X.
- Keep long mobile sections scannable with the existing **Read more** and **See more** controls. Services show one introductory paragraph and two cards initially. The rest is available through disclosures. Preserve the full content on desktop.
- Keep keyboard focus visible, return focus after closing the drawer, and give icon-only actions accessible names. Check that the floating back-to-top button remains reachable without obscuring important content.
- Keep scroll reveals consistent within a section. The six project images alternate horizontal entry from left and right. Only standalone statistics count up. Inline numbers remain part of the text.
- Treat the services and metrics videos as low-contrast section backgrounds. The hero video provides the main media. The videos are muted, pause offscreen, and stay on their poster frames when reduced motion is enabled. Keep the services backdrop behind the entire section, including expanded content.

For a visual change, check a narrow phone and a desktop. Where applicable, test the drawer, disclosures, estimate dialog, and scroll reveals with keyboard navigation and reduced motion.
