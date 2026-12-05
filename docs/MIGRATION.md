# Wix migration and launch checks

## Verify against the original site

Use `site-reference/report.json` as the original URL inventory and `site-reference/wix-captures/` for available page-level captures. A capture can contain the requested and final URLs, compressed rendered HTML, screenshots, and page-load network logs. Check screenshots and markup when deciding whether media belongs to a hero, a particular card, or a section background.

Use the captures to check public copy, link targets, media, and metadata. A page-load recording can show a service request or embed. Form delivery and Wix administration still need confirmation from Kaz. The reference folder is optional local material and stays outside build inputs.

## Route coverage and decisions

| Area | What to verify |
| --- | --- |
| Public routes | [Page metadata](../apps/web/page-metadata.json) lists the routes that generate HTML. Open a URL directly and refresh it under the intended hosting path. Keep original external links where a local replacement is pending. |
| Company | Verify the overview and five subpages. Careers links to the live site for open roles. |
| Our Work and portfolio | Verify the listing, case studies, alias paths, and external PDF downloads. Compare legacy destinations with the [case-study alias data](../apps/web/src/work-content.json). DTCLMS, US Embassy learning portal, and World Bank supplier marketplace entries use published summaries and link to the original material. |
| Services, Industries, Technologies, and Solutions | Verify overview and nested routes, including `/industries/e-commerce/` and the separate `/technologies/ecommerce/` page. Preserve the captured Magento path `/technologies/ecommerce/magneto/`. Check nested CMS and LMS entries and links to trials. |
| Blog | The index works at `/blog/` and `/blog-kaz-software/`. The three demo articles use static `/blog/<slug>/` URLs. Query-string links also work. Map existing published article URLs before a production cutover. |
| Contact and integrations | Check Contact Us, the estimate dialog, the MIS demo form, and Google Maps, Calendly, and WhatsApp links. Confirm Wix analytics, FAQ behavior, webinar registration, and lead routing with Kaz before replacing those integrations. |

## Release checklist

1. Compare the final URL map with the original inventory. Record what should redirect, stay available, or continue linking to Kaz. The capture recorded paths such as `/ourwork` → `/our-work` and `/our-work/hatil` → `/portfolio/hatil`. Test the intended production redirects on the chosen host.
2. Verify page titles, descriptions, canonical destinations, sitemap coverage, and inbound links. Ensure nested routes load shared styles and media from the deployed subpath.
3. Verify the mobile menu, disclosure buttons, direct article and case-study links, and the contact and estimate forms in demo mode. Once the API is wired, confirm delivery through an agreed test destination.
4. Run the [README checks](../README.md). Inspect the built site on its preview URL and confirm the deploy artifact contains the generated frontend and assets.
