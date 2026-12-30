# pe-visual-kit: start here

Read this first if you are new to the repo, or coming back after a break. It says what the kit is for,
how the pieces fit, and where each thing lives. The rules for agents are in `AGENTS.md`, and every word
the repo uses is defined in `LANGUAGE.md`. This page doesn't repeat them; it gives you the map.

## The goal

Explain platform engineering and software delivery with pictures that are **drawn from text, not by hand**.

- **One visual language.** Every picture uses the same shapes and colours, so an environment or a manifest
  looks the same in every talk, post and clip. Viewers learn the language once.
- **Text in, pictures out.** A picture is a YAML file. Changing a name, a label or a whole layout means
  editing text and redrawing, never pushing boxes around. That is what makes a work version of a talk a
  rename, not a redraw.
- **Pictures that move.** Some ideas are about change over time (a door closing, a lane splitting). Those
  get animated clips, built on the same picture, so the still and the motion always match.
- **Agents can do the work.** Because everything is text with a catalogue and tests, an agent can draw a
  scene or edit a clip and prove it worked.

## Three kinds of output, one source

Everything starts as a **scene**: a YAML file that says which things are on stage and where. `pe-draw`
turns a scene into an SVG **picture** in which every thing keeps its id. What happens next decides the kind of output:

| Output | What it is | Why it exists | Lives in |
|---|---|---|---|
| **Still** | a picture that never moves, on one talk's slides | most slides only need a picture | `talks/<nn>-<name>/stills/<name>.yaml` → `public/images/` (`npm run stills`) |
| **Clip** | a picture plus a timeline that animates it, beat by beat | ideas about change need motion | `clips/<nn>-<name>/` |
| **Clip on a slide** | the same clip, embedded in a deck, one beat per click | the talk tells the story; the clip shows it | `<PeClip>` in a talk's `slides.md` |

A clip is its own folder at the top level, not inside a talk, so it **stands on its own**: it has a web
player (play, pause, scrub, step with the arrow keys) and builds into a static site you can share as a
link, with no deck around it. A deck embeds the very same clip, so the shared link and the slide can never drift apart.

## How it fits together

```
   catalogue (the nouns you may draw)            packages/nouns/CATALOG.md
          │
   scene.yaml ── pe-draw ──▶ picture (SVG, every thing a <g id>)      packages/nouns
          │                         │
          │                 ┌───────┴──────────┐
          │              still                clip.ts (GSAP verbs act on the ids)   packages/verbs
          │           public/images/            │
          │                 │          ┌────────┴─────────┐
          │                 │      web player          <PeClip> on a slide         packages/slidev-addon
          │                 │      (share as a link)       │
          └─────────────────┴──────────────────────────────┴──▶  talk: slides.md (Slidev + kolam look)
```

The joins, one line each:

1. **Scene → picture.** `is:` must name a part in the catalogue. Every node's `id` becomes `<g id>` in the
   SVG; arrows get `<from>-<to>`. Unknown parts are drawn as a dashed box and reported.
2. **Picture → clip.** `clip.ts` finds things only by id, never by their words. Change labels freely; change
   an id and the clip's test fails (`clip.test.ts`, run by `npm test`).
3. **Clip → stage.** A clip exports its `beats` and one paused timeline with a label per beat. The web
   player and `<PeClip>` only play beats; they never reach into the clip.
4. **Deck → clip.** A slide imports a clip by its **package name** (`pe-clip-02-composable-manifests`), not
   a path. The root `package.json` makes every clip and talk an npm workspace, so `npm install` links the
   name to the folder. `…/picture?url` gives the clip's SVG.
5. **Look.** Colours, fonts and slide layouts come from the sibling **kolam** repo. Never copy them here.

## What's where

| Folder | What it holds |
|---|---|
| `packages/nouns/` | the catalogue, the parts, `pe-draw` (scene → SVG), Excalidraw libraries |
| `packages/verbs/` | GSAP verbs (reveal, hide, focus, frame, state, caption), the clip contract, the web player |
| `packages/slidev-addon/` | `<PeClip>`, the clip on a Slidev slide |
| `clips/<nn>-<name>/` | one clip: `story.md` (beats in words), `scene.yaml`, `out/scene.svg` (generated), `clip.ts`, `clip.test.ts`, the web player |
| `talks/<nn>-<name>/` | one episode: `slides.md` (slides and speaker notes), `stills/`, `public/images/`, `HANDOFF.md`, `talk.md` |
| `talks/SERIES.md` | the episode series: order, state, how to start one |
| `skills/storyboard-artist/` | an agent skill: describe a picture in words, get a scene drawn |
| `learn/` | GSAP practice; nothing imports it |

## Glossary (the kit's own words)

The full list, with domain words, is in `LANGUAGE.md`. These are the ones you need to read this repo:

| Word | Means |
|---|---|
| **noun**, **part** | a kind of thing that can be drawn (`Places.Env`, `Bespoke.Door`). The list is the catalogue |
| **catalogue** | `packages/nouns/CATALOG.md`: every part, its options and a picture of each |
| **scene** | a YAML file: `title`, `layout`, `nodes` (nested boxes), `links` (arrows). No motion |
| **actor** | one node in a scene, with its own `id` |
| **id** | an actor's name for the code. Clips and arrows use it. Never rename it to change what a box says; change `label` |
| **picture** | the SVG `pe-draw` makes from a scene |
| **still** | a picture that never moves, used on one talk's slides |
| **clip** | a picture plus a timeline: an animated explainer that stands on its own |
| **beat** | one change in a clip's story, in words ("the window opens"); one click on a slide |
| **verb** | a function that changes an actor (reveal, hide, focus, state); verbs make up a clip's timeline |
| **caption** | the line of text under a clip for each beat; written in `clip.ts` |
| **stage** | where a clip is shown: the web player, a slide, a recording |
| **episode** | one talk: one deck, one video, with chapters |
| **kolam** | the sibling repo with the design system and the Slidev theme |

## Your first hour

```bash
npm install                 # once, at the root: links every package, clip and talk
npm test                    # every clip's contract and the kit's tests
npm run clip:02:web         # clip 02 in its web player
npm run talk:02             # episode 02's deck
```

- Change a still: edit `talks/<nn>/stills/<name>.yaml`, run `npm run stills` in that talk.
- Change a clip: edit its `scene.yaml` (and captions in `clip.ts`), run `npm run draw` and `npx vitest run` in the clip.
- Start a clip: copy `clips/00-hello/`.
- Drawing needs Google Chrome (set `CHROME_PATH` if it isn't found). Decks need kolam cloned beside this repo.

## Before the refactor: what is out of date or tangled

Seen on 2026-12-30, while making this page. Nothing here is fixed yet.

1. **`README.md` is stale.** Its table still marks the Slidev addon and clips as "planned" and calls the
   component `<Clip>`. It also holds the domain glossary, while `LANGUAGE.md` holds the kit's: two glossaries.
2. **Old talks sit beside the series.** `env-strategy-2026/`, `pr-sandboxes-insiders/`, `clips-demo/` and
   `side-release-journey/` (a handoff only) are mixed in with the numbered episodes.
3. **kolam is linked by folder path** (`file:../../../kolam/...` in each talk's `package.json`), against the
   "by name, never by path" rule. A clone only works with kolam in the right place beside it.
4. **Root scripts are written by hand per clip and talk.** Clip 03 has none yet.
5. **Episode 01's stills copy clip 01's cards by hand** (`zones.yaml` is a still of clip 01's landscape), so a
   rename has to happen in both.
6. **Talk folders collect other documents**: episode 02 also holds `proposal.md`, `manifold-design.md` and
   `observability-notes.md`. And `HANDOFF.md`, `talk.md` and `SERIES.md` overlap in what they track.
7. **`clips/01-promotion-windows-music/`** is a variant of clip 01 with a music score; its status isn't written down.
8. **`AGENTS.md` names clip 02 `02-decomposition`**; the folder is `02-composable-manifests`.
