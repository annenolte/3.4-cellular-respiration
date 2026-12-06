# Page generator for Pip's study videos

The newer study pages (`water-chemistry`, `macromolecules`, `cell-structure`, `cell-size`,
`plasma-membrane`, `membrane-transport`, `water-potential`, `enzymes`, `cell-cycle`) are generated from
one shared engine so they all look and work the same.

- `template.html` – the engine (UI, Pip, audio, quiz, shared 3D model kit) with `%%SECTION%%` slots.
- `topics/<slug>.js` – one file per slideshow: script, captions, notes, cards, 3D scenes and quiz,
  split into `//@@TITLE`, `//@@CSS`, `//@@FINAL`, `//@@H1`, `//@@INTRO`, `//@@HINT`, `//@@CONTENT`,
  `//@@SCENES`, `//@@SCHED`, `//@@PIP`, `//@@QUIZ`, `//@@INIT` sections.
- `python3 build.py [slug ...]` writes `../<slug>.html` (no slug = rebuild all).

Scenes are written on the global timeline: wrap a builder's result in `globalTime(S, startTime)`.
This folder is excluded from Vercel by `.vercelignore`.
