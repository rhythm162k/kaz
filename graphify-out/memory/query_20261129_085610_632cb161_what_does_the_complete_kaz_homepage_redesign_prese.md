---
type: "query"
date: "2026-11-29T08:56:10.616584+00:00"
question: "What does the complete Kaz homepage redesign preserve, and how is it previewed?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["Kaz homepage redesign", "Wix crawl", "Estimate dialog"]
---

# Q: What does the complete Kaz homepage redesign preserve, and how is it previewed?

> **Historical record.** This note describes an early homepage build. See the [README](../../README.md) for the current preview workflow and [architecture guide](../../docs/ARCHITECTURE.md) for React entry points.

## Answer

homepage/index.html now contains the original Wix homepage copy from pages/ed6f8925d220b5a5/desktop.html.gz, plus the estimate dialog verified on the live site. The redesign keeps 6 case studies, 6 services, 25 client logos, 4 testimonials, 3 original videos, 8 industry cards and 5 extended industry listings. It surfaces the 16 technology links from the original navigation. homepage/motion.js handles native menus, popup, once-per-viewport number and image animations, user-controlled reels, and opening project inquiry drafts via mailto. The estimate forms use the local email-draft flow because the Wix submission backend was not included. Preview at http://127.0.0.1:4173/.

## Outcome

- Signal: useful

## Source Nodes

- Kaz homepage redesign
- Wix crawl
- Estimate dialog