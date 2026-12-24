# Episode 04 · PR sandboxes on a shared baseline

## Brief

- Episode 04 of the promotion series (`../SERIES.md`). The unit of promotion shrinks to one PR.
- Source: the insiders deck (`../pr-sandboxes-insiders/`), the long-term design, about 60 slides in 12 sections. That deck stays as it was, for the insiders session.
- This folder is the series version: the same words and notes, restyled onto kolam (2026-12-23).

## Restyle (2026-12-23)

Done mechanically, without changing the content:
- Theme `kolam`; every slide on a kolam layout: cover, section (with its number), figure for a picture alone, figure-note for a picture with a line of text, compare for "Catches, and our call", default for bullets and tables, end.
- Every content slide's kicker names its section (`04 · Life of a PR`).
- Pictures: the same 25 `ins-*` scenes (`packages/nouns/src/insiders.ts`), redrawn in the kolam palette, sketchy style, into `public/images/`. Rebuild with `PALETTE=kolam ONLY=ins- npm run examples -w @nondualworks/pe-nouns`, then export to SVG.
- Inline HTML sizes and opacities removed (kolam owns the look). Two footnotes (tool prices, sizing assumptions) shortened on the slide; the full line moved into the speaker notes.
- "For you" (nine open questions) split over two slides, five and four.

## For the director

- Proofread. The content is the insiders deck's, written for a small group of insiders: the wider audience may need a softer opening and fewer tables.
- Series fit, not yet done: open on episode 03's closing picture (domains calling one baseline over the mesh), and end on episode 05 (the laptop). Today it opens on its own agenda and ends on "Feedback welcome".
- Overlaps to decide: chapter 6 ("Transition for developers", a feature-branch sandbox on the baseline) sits close to episode 03's ending; chapter 8 ("Inner loop: people and agents") is episode 05's subject.
- 24 slides have no speaker notes yet, 12 of them section dividers (the insiders deck was presented live). Notes are the transcript for the video.
- The PoC's results and screenshots replace the "our call" slides once it exists.
- Kolam asks for at most three bullets a slide; about a dozen slides have four or five. Left as they were.
