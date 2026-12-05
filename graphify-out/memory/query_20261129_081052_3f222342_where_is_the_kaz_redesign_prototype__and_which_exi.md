---
type: "query"
date: "2026-11-29T08:10:52.757769+00:00"
question: "Where is the Kaz redesign prototype, and which existing site facts and dependencies matter for future work?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["Kaz homepage prototype", "Wix crawl", "Good Neighbors Bangladesh", "P1ston"]
---

# Q: Where is the Kaz redesign prototype, and which existing site facts and dependencies matter for future work?

> **Historical record.** This note describes the early homepage prototype. See the [README](../../README.md) for the current local commands and the [migration guide](../../docs/MIGRATION.md) for the Wix reference.

## Answer

The homepage preview lives in homepage/index.html and homepage/styles.css. Serve homepage with python3 -m http.server 4173 --bind 127.0.0.1 --directory homepage. The neighboring pages/ and report.json are a Wix crawl export. Wix hosts the Portfolio CMS, blog, FAQ and forms. Form notification routing and submission contracts are absent in the page-load capture. Homepage imagery came from the Kaz team and case-study pages via the Wix CDN. Good Neighbors captures GPS-tagged field surveys on Android and reports them through a management web portal. P1ston centralizes purchase orders and supplier workflows with ERP integrations. Source cases: /our-work/good-neighbours and /portfolio/p1ston. The homepage workflow graphic is conceptual; the contact action uses info@kaz.com.bd. The crawl records 14 redirects, including /ourwork to /our-work and /our-work/hatil to /portfolio/hatil.

## Outcome

- Signal: useful

## Source Nodes

- Kaz homepage prototype
- Wix crawl
- Good Neighbors Bangladesh
- P1ston