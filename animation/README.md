# animation · verbs for the kit's nouns

The Excalidraw kit draws every part once (the **nouns**). This folder adds the **verbs**: small GSAP functions that move those parts. Each verb takes parts by name and returns its own `gsap.core.Timeline`; a story places verbs on one master timeline.

```
npm install
npm run lesson:01      # opens the lesson page, reloads as you edit
```

## The contract: what any picture must give the verbs

Excalidraw is today's supplier. Any tool works as a drop-in replacement if its SVG meets these rules.

1. **Every part is one group with the agreed id**, e.g. `<g id="a04" data-kit="Workloads.Service">`.
2. **States exist as variants** a verb can switch between (a gate's pending / passed / failed).
3. **Paths are named** (`#path-dev-qa`), so `travel` and `merge` follow a route instead of computing coordinates.
4. **Lines are real strokes**, not filled outlines, so they can be drawn in.

Today's exports do **not** meet rule 1 yet: the export writes each shape as an anonymous `<g>` with no id. Stamping ids is the next plumbing step; lesson 1 doesn't need it.

## Layout

- `src/verbs/`: the verb library, one file per verb. **You write these.**
- `src/stage.ts`: loads an exported SVG inline so verbs can reach its parts.
- `lessons/NN-name/`: one page per lesson: a picture, a tiny player, the story that uses the verb.

## Lessons

| # | GSAP idea | Verb |
|---|---|---|
| 1 | `to`, `from`, `fromTo`, `set`; duration and ease | `caption` |
| 2 | Timelines and the position parameter | `commit`, `fix` |
| 3 | DrawSVG on paths | `branch`, `main` |
| 4 | Nested timelines, labels, `seek` | `gate` |
| 5 | MotionPath | `merge`, `travel` |
| 6 | Stagger | `deploy` |
| 7 | `reverse`, `timeScale`, callbacks | `rollback`, the player |
| 8 | Reading a story from YAML | the `timeline:` compiler |
