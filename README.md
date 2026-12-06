# Pip's AP Bio Study Hub

Animated 3D study videos for AP Biology Units 1–4, hosted by Pip the pixel leaf. `index.html` is the home menu: pick a unit, then a section (one section per class slideshow). Every video has chapter-by-chapter study notes and a review quiz (label the diagram, practice questions, practice FRQs), plus a 🏠 button back to the menu.

| Unit | Section | Page |
|---|---|---|
| 1 | Topic 1.1 · Water & chemistry review | `water-chemistry.html` |
| 1 | Topics 1.4–1.7 · Macromolecules | `macromolecules.html` |
| 2 | Topics 2.1, 2.9, 2.10 · Cell structure | `cell-structure.html` |
| 2 | Topic 2.2 · Cell size | `cell-size.html` |
| 2 | Topics 2.3 & 2.4 · Plasma membrane | `plasma-membrane.html` |
| 2 | Topics 2.5, 2.6, 2.8 · Membrane transport | `membrane-transport.html` |
| 2 | Topic 2.7 · Tonicity & water potential | `water-potential.html` |
| 3 | Topics 3.1–3.3 · Enzymes & energy | `enzymes.html` |
| 3 | Topic 3.4 · Photosynthesis | `photosynthesis.html`, `photosynthesis-adventure.html` |
| 3 | Topic 3.5 · Cellular respiration | `cellular-respiration.html` |
| 4 | Topics 4.1–4.3 and 4.4 · Cell communication & feedback | `cell-communication.html` |
| 4 | Topics 4.5 & 4.6 · Cell cycle & regulation | `cell-cycle.html` |

The newer pages are generated from `pages-src/` (see `pages-src/README.md`).

---

# Pip's Cellular Respiration Deep Dive

An animated 3D study guide for AP Biology Topic 3.5 (cellular respiration), hosted by Pip the pixel leaf.

- 25 chapters: mitochondria, the overall equation and redox, NAD⁺/NADH, glycolysis, pyruvate oxidation, the citric acid cycle, the electron transport chain, chemiosmosis, anaerobic respiration and fermentation
- Study notes panel for every chapter
- Review quiz: label the diagram, practice questions, and practice FRQs with model answers

## Run it

Each page is a single static file (the respiration video is `cellular-respiration.html`), built with [three.js](https://threejs.org/) loaded from a CDN. Open `index.html` in a browser, or serve the folder with any static server.

## Deploy on Vercel

Import this repository in Vercel and keep the defaults (Framework Preset: **Other**, no build command, output directory = the repo root). Vercel serves the home menu (`index.html`) at the site root.

Keyboard: Space = play/pause · N/P = next/previous chapter · ←/→ = skip 5 s · C = chapters · I = notes · Q = quiz

## Also in this repo: Pip's Cell Communication Deep Dive (Unit 4)

`cell-communication.html` is the same kind of animated study page for AP Biology Unit 4, Topics 4.1–4.4: cell communication, signal transduction (reception → transduction → response), GPCRs and ion channels, changes in pathways, and feedback/homeostasis. It has 25 chapters, study notes, and a review quiz (label the diagram, 50 practice questions, 2 practice FRQs). On Vercel it's served at `/cell-communication`.
