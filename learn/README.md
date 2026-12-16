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

## The verbs

A verb takes one or more nouns (kit parts, found by id) and moves them from one state to another.
**Test for a new verb:** what noun does it take, and what state does it change? If both match an
existing verb, it isn't a new verb: it's a `kind` on the noun (a fix commit is `Git.Commit` with `kind: fix`).

| Verb | Acts on (nouns) | Intent: what it says in the story | State change |
|---|---|---|---|
| `caption` | caption layer (not in the picture) | "Read this now": narration | hidden → shown → hidden |
| `commit` | `Git.Commit` on a lane (any kind: normal, fix, merge) | "New work landed on this branch" | absent → present |
| `branch` | `Git.Branch` from `Git.Main` | "Work splits off from main" | not drawn → drawn out of main |
| `merge` | `Git.Branch` into `Git.Main`, plus a merge commit | "The work rejoins main" | branch open → joined |
| `travel` | an `Artifacts.*` part along a link | "This artifact moves from A to B" | at A → at B |
| `gate` | `Control.Gate` | "A check decides" | idle → checking → pass / fail / hold |
| `deploy` | `Artifacts.*` into a `Places.Env` | "This version is now running here" | env on old version → new version |
| `rollback` | `Places.Env` | "Undo the deploy" | new version → old version |
| `request` | a call along the routing path to a service | "A tagged request reaches the sandbox copy" | at caller → at target |
| `teardown` | `Places.Env` (a sandbox) | "The PR closed; its sandbox goes away" | present → gone |
| `focus` | the camera, aimed at any part | "Look here": Prezi-style zoom in and back out | whole picture → zoomed on one part |

**States vs views.** A state is what is happening to a noun (deploying, stalled, broken). A view is how much of it
you show (compact in a commit graph, stacked in an overview, expanded with its services, database and queue).
Any view can be in any state, and a noun keeps its id in every view, so verbs work whichever view a scene uses.

Open questions: `deploy` may be built from `travel`; `focus` may belong to the player rather than the verbs.

## Lessons

| # | Verbs you write | GSAP ideas | New names (domain only) | Kit nouns needed |
|---|---|---|---|---|
| 1 | `caption` ✅ | `to` / `fromTo`, `duration`, `ease`, timelines | `hold` | none |
| 2 | `commit` | position parameter (`+=`, `<`, labels), `transformOrigin` | none | `Git.Main`, `Git.Branch`, `Git.Commit` ✅ |
| 3 | `branch`, `merge` | DrawSVG, nested timelines | none | the same Git parts; main's state (broken / healthy) |
| 4 | `travel`, `request` | MotionPath along a named path | none | `Artifacts.*`, links with ids, the routing path |
| 5 | `gate` | `stagger`, callbacks, labels as states | outcome: `pass` / `fail` / `hold` | `Control.Gate` with states |
| 6 | `deploy`, `rollback`, `teardown` | `reverse`, `timeScale`, MorphSVG | none | `Places.Env` states |
| 7 | `focus` + views | tween the `viewBox` (camera in and out), Flip for a view swap | view names: compact / stacked / expanded | `Places.Env` in three views, same id in each |
| 8 | the player | `tweenTo`, `seek(label)`, speed | none | none |
| 9 | `timeline:` compiler | YAML → timeline | the step names | the scene YAML |

**Naming rule:** use GSAP's own option names (`duration`, `ease`, `delay`…); invent a name only for a domain idea. `hold` is the one so far (GSAP's way to say it is the position `"+=hold"`, `delay`, or `yoyo` + `repeatDelay`).

**Ids:** the kit export wraps every part in `<g id="name" data-kit="Part.Id">` (names from the scene YAML; a hand-drawn shape gets one by setting its Excalidraw link to `id:name`). Verbs select `#name`.
