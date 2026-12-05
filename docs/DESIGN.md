# Design guide

The redesign uses Kaz’s wordmark, dark palette, and original project media. Shared tokens and patterns live in [the main stylesheet](../apps/web/homepage/styles.css). Page-specific styles live beside their React entries in `apps/web/src`.

## Color, type, and actions

| Element | Convention |
| --- | --- |
| Canvas and surfaces | Black `#000`, charcoal `#151515`, and raised charcoal `#222`. Use neutral dividers and solid surfaces. |
| Type | Manrope with system fallbacks. Use white for headings, gray for body copy, and monospace for short labels. |
| Primary actions | Use black text on Kaz orange `#e07816` for actions such as **Get a FREE estimate** and **Book now**. |
| Secondary actions | Use borderless accent text `#f4a037` for **Read more**, **See more**, and **Get Started**. Use color or opacity on hover and a visible keyboard focus ring. Diagonal arrows move slightly up and right when motion is enabled. |
| Panels | Use charcoal and neutral borders for cards and calls to action. Editorial quote panels can use a short yellow accent at the top left. Use a uniform dark overlay for text over media. |

## Layout and recurring patterns

- Use `.wrap` and `.section` for the main grid. Set standalone copy to `--section-copy-width` for approximately 75% of its section on desktop and full width on phones. Split layouts use the full width of each column. Use the shared editorial type and spacing scale.
- Use the shared photo hero on Company, Services, Solutions, Technologies, and industry detail pages. Center the title over the dimmed photo and allow the panel to grow for longer copy. The Industries overview uses its original background video.
- Case-study copy generally uses 90% of the container on desktop. Blog copy and dividers align with the cover edges. Keep long reading copy left-aligned and retain the centered compositions on Company pages.
- Keep challenge photos and their descriptions together. In Related Work cards, use the photo as a background with a dark backing behind the copy. Give product screenshots and diagrams enough room to remain legible and keep their aspect ratios.
- Use [Customer Voice](../apps/web/src/CustomerVoice.tsx) for standalone testimonials. Put the portrait and attribution beside the quote on desktop and below it on phones. Compact testimonial groups use the overlapping attribution layout.
- Use [Methodologies](../apps/web/src/Methodologies.tsx) on Why Us, Solutions, and Technologies. The Waterfall, Scrum, and Kanban cards each use an icon, a description, and a shaded paragraph for the Kaz project example.
- The Industries, Our Work, and Solutions directories use varied card widths on desktop. Preserve reading order. Center incomplete rows on mobile where the page uses a wrapping grid.

## Mobile, keyboard, and motion

- At 760px and below, use the side drawer and the yellow Contact Us phone icon with its 44px target. The menu button changes between two bars and an X. Return focus to it when the drawer closes.
- Use the existing **Read more** and **See more** disclosures for long mobile sections. Desktop visitors see the full content. Keep the circular back-to-top action reachable.
- Use a consistent reveal within each section. Homepage project images alternate left and right. Count up standalone statistics only. Use the short animated rule on editorial subtitles and keep a static rule for reduced motion.
- Keep the homepage service and metrics videos behind their section content. Decorative videos are muted, pause offscreen, and use poster frames with reduced motion.
- Check layouts at normal browser zoom on a narrow phone and desktop. For interaction changes, test keyboard navigation and reduced motion. See the [interaction module](../apps/web/src/homepage-interactions.ts).
