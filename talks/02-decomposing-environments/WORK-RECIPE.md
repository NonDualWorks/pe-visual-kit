# Recipe: a work version of episode 02

Do this on the **work laptop**, in a private clone. Work names never go into the public repo.

## 0. Set up the clone

```sh
git clone <pe-visual-kit> && cd pe-visual-kit
git switch -c work
git remote set-url --push origin no-push   # the work branch can never be pushed to the public repo
npm install
```

You can still pull kit updates: `git fetch origin && git rebase origin/main`.

## The one rule: change labels, keep ids

In the scene YAML, every node has an `id`, and most have a `label`, a `tag` or a `note`.

- **Change freely:** `label`, `tag`, `note`, and `lines` on manifests. These are the words people see.
- **Never change:** `id`. The clip finds its actors by id, and arrow ids are built from the two node ids (`door-platform-platform-ci`). Renaming one id breaks the arrows too.

Example: `{ id: p1, ..., label: p1, tag: "gateway, identity" }` becomes
`{ id: p1, ..., label: <your env name>, tag: "<your services>" }`. The id stays `p1`.

## Phase 1: new names, same animation

What to edit:

| Picture | Words to edit | Also edit |
|---|---|---|
| Clip 01 (slide 8) | `clips/01-promotion-windows/scene.yaml` | captions in `clips/01-promotion-windows/clip.ts` (the `LINES` list) |
| Clip 02 (slides 9 on, and the resolve slide) | `clips/02-composable-manifests/scene.yaml` | captions in `clips/02-composable-manifests/clip.ts` (`LINES`) |
| Flow today / tomorrow (slides 9–10) | `talks/02-decomposing-environments/stills/flow-*.yaml` | nothing |
| Slide text and speaker notes | `talks/02-decomposing-environments/slides.md` | `talk.md` if you keep the script there |

The captions are plain text in `clip.ts`, not in the picture, so they need the work names too.

Rebuild and check:

```sh
# the clips: redraw, then run the contract test (it fails if any id the clip names is missing)
cd clips/01-promotion-windows && npm run draw && npx vitest run && cd -
cd clips/02-composable-manifests && npm run draw && npx vitest run && cd -

# the still pictures: draws every stills/*.yaml straight into public/images
cd talks/02-decomposing-environments
npm run stills

npm run dev
```

Check in the deck:
- Longer names make boxes wider. The clip frames by id, so it still works, but look at each clip slide for crowding or cut-off labels.
- Step through every click on slides 8, 9 onward and the resolve slide, in light and dark mode.

## Phase 2: change the shape (later)

Only when the work story needs more or fewer boxes, for example a third domain lane or more environments.

1. Add or remove nodes in `scene.yaml`. New nodes get new ids. Keep the ids of nodes you keep.
2. In `clip.ts`, add the new ids to the lists the beats use (`DOORS`, `CIS`, `RESOLVE`, the `focus` lane list), and take out removed ones.
3. If a beat's story changes, change its caption in `LINES`. If you add or remove a beat, update `beats` and the `from=` on the slides that start the clip partway (`from="batch"`, `from="doors"`, `from="resolve"`).
4. `npm run draw && npx vitest run`, then step through the deck again.

The contract test is the safety net: if it passes, every actor the timeline names exists.
