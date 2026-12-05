---
type: "query"
date: "2026-11-29T08:22:25.714889+00:00"
question: "How does motion work in the Kaz homepage prototype?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["Kaz homepage prototype", "Good Neighbors Bangladesh"]
---

# Q: How does motion work in the Kaz homepage prototype?

> **Historical record.** This note records the prototype animation. See the [design guide](../../docs/DESIGN.md) for current motion behavior and source files.

## Answer

homepage/styles.css defines a brief staggered hero entrance, a single signal from the Good Neighbors field survey through the MIS to the dashboard, and chart growth. homepage/motion.js uses an IntersectionObserver to start the workflow and reveal the selected-work images once when they enter the viewport. All movement is disabled by prefers-reduced-motion, and all content remains visible with JavaScript disabled. Checked in local Chrome at 320, 390 and 1440 pixels.

## Outcome

- Signal: useful

## Source Nodes

- Kaz homepage prototype
- Good Neighbors Bangladesh