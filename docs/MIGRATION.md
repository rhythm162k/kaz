# Wix migration and launch checks

## Source material

The local reference is `site-reference/report.json` and `site-reference/wix-captures/<capture-id>/`. The report is the URL inventory. A saved capture may contain a `page.json` with the requested URL and final URL, compressed rendered HTML, screenshots, and page-load network logs. The report inventories 776 URLs, and this workspace contains 134 saved page folders. Use the report for discovery and the saved folders for page-level evidence.

Git ignores the reference directory. Use it to verify copy, menu destinations, images, metadata, redirects, and observed network requests. Keep it out of application imports, CI dependencies, and deployment artifacts.

## What needs to carry over

| Area | Evidence and migration decision |
| --- | --- |
| Public navigation and page families | The original site has service, technology, industry, solution, company, contact, work, and blog routes. Keep links to the live pages until there is a replacement route. |
| Company | The local frontend includes `/company/`, `/company/about-us/`, `/company/why-us/`, `/company/awards/`, `/company/career/`, and `/company/people-culture/`. The saved Careers capture showed no listings. The redesign links to the live Careers page for current openings. Configure the Wix paths without trailing slashes to resolve at cutover, and replace the live Careers link when openings are available locally. |
| Portfolio | The redesigned `/our-work/` and `/portfolio/` entries serve the captured project listings and case studies as static pages. Earlier Our Work paths remain addressable. The DTCLMS, US Embassy learning portal, and World Bank supplier marketplace entries use published project summaries and link to the original material. Case-study PDFs retain their original Kaz URLs. |
| Services | The overview and ten detail pages use the captured `/services` paths. Services navigation and existing case-study links resolve locally. |
| Technologies | The overview, 22 detail pages, and the alternate overview URL use their captured public paths. The Magento page keeps the original `/technologies/ecommerce/magneto/` spelling. The Coca-Cola market figure appears on the eCommerce technology page. |
| Solutions | The directory, six product pages, two nested CMS pages, and LMS use the captured public paths. The MIS demo form uses the contact adapter. Links to product trials and articles outside the demo blog use their original destinations. |
| Industries | The directory and 13 detail pages use the original `/industries` paths. The industry e-commerce page lives at `/industries/e-commerce/`. The separate eCommerce technology page lives at `/technologies/ecommerce/`. The market figures retain their source attributions from the captured pages. |
| Contact | The shared navigation and Contact Us links go to the static `/contact/` page. The form uses the existing demo email-draft flow or configured API. |
| FAQs | The captures show Wix FAQ requests. Verify the answers and retain the public links when replacing those pages. |
| Blog | The index is at `/blog/` and `/blog-kaz-software/`. The three demo articles have static `/blog/<slug>/` pages. Legacy `?post=<slug>` links still work and let an API serve posts beyond those static entries. Preserve or map the original published articles before production cutover. |
| Lead handling | The captures show general inquiries, the MIS demo form, and webinar registration. They cover page loads, leaving recipients, submission handling, and notifications unverified. Confirm those details with Kaz before replacing the live forms. |
| External integrations | Review Wix-managed analytics and telemetry, plus Google Maps, Calendly, and WhatsApp, independently of the Express API. Confirm which ones Kaz wants in production. |

## Route and release verification

- Record original URLs and observed final destinations before changing navigation. Examples from the capture include `/ourwork` → `/our-work`, `/home` → `/contact`, and `/our-work/hatil` → `/portfolio/hatil`.
- Check public URLs, canonical tags, titles, descriptions, sitemap entries, and inbound links against the replacement routes. Test representative legacy redirects with the chosen production server or host.
- Verify the mobile menu, internal links, and both homepage estimate entry points. Exercise real delivery only with an agreed test destination once the backend is connected.
- Run the commands in the [README](../README.md) and inspect the built site under the intended hosting path. Check that referenced media loads and that the output excludes the Wix crawl.
