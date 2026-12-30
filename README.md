# pe-visual-kit

A visual language for platform engineering and software delivery: pictures drawn from text, and animated clips built on those same pictures. One set of shapes and colours, so an environment or a manifest looks the same in every talk, post and clip.

**New here, or back after a break?** Read this page, then [`GLOSSARY.md`](GLOSSARY.md) for the words, [`AGENTS.md`](AGENTS.md) for the rules and contracts, and [`docs/adr/`](docs/adr) for why things are the way they are.

## The goal

- **Text in, pictures out.** A picture is a YAML **scene**. Changing a name, a label or a whole layout means editing text and redrawing, never pushing boxes around.
- **Pictures that move.** Ideas about change over time (a door closing, a lane splitting) get **clips**: the same picture plus a timeline, so the still and the motion always match.
- **Agents can do the work.** Everything is text with a catalogue and tests, so an agent can draw a scene or edit a clip and prove it worked.

This repo is the **tool**. The talks, clips and stills made with it live in content repos, such as [`pe-talks`](../pe-talks) ([ADR 0001](docs/adr/0001-the-kit-holds-no-talk-content.md)).

## How it fits together

```
catalogue (the parts you may draw)                       packages/nouns/CATALOG.md
     │
scene.yaml ── pe-draw ──▶ picture: SVG, every actor a <g id>   packages/nouns
                              │
               ┌──────────────┴───────────────┐
            a still                     clip.ts: GSAP verbs act on the ids   packages/verbs
         (on a slide)                         │
                               ┌──────────────┴──────────────┐
                          web player                   <PeClip> on a Slidev slide   packages/slidev-addon
                       (share as a link)
```

1. **Scene → picture.** `is:` names a part in the catalogue. Every node's `id` becomes `<g id>` in the SVG; arrows get `<from>-<to>`. An unknown part is drawn as a dashed box and reported.
2. **Picture → clip.** A clip finds actors only by id, never by their words. Change labels freely; change an id and the clip's contract test fails.
3. **Clip → stage.** A clip exports its `beats` and one paused timeline with a label per beat. The web player and `<PeClip>` only play beats.
4. **Look.** Colours and fonts come from the sibling kolam repo (`@nondualworks/kolam-tokens`). Never copy them here.

## What's here

| Folder | Package | What |
|---|---|---|
| `packages/nouns/` | `@nondualworks/pe-nouns` | the catalogue (`CATALOG.md`, with a picture of each part), the parts, `pe-draw` (scene YAML → SVG with ids), Excalidraw libraries |
| `packages/verbs/` | `@nondualworks/pe-verbs` | GSAP verbs (reveal, hide, focus, frame, state, caption, …), the clip contract (`checkClip`), the web player (`webStage`) |
| `packages/slidev-addon/` | `@nondualworks/slidev-addon-pe-clips` | `<PeClip>`: a clip on a Slidev slide, one beat per click |
| `examples/hello-clip/` | — | the smallest complete clip; copy it to start one in a content repo |
| `skills/storyboard-artist/` | — | an agent skill: describe a picture in words, get a scene drawn |
| `learn/` | — | GSAP lessons and examples: practice only, nothing imports it |

## First hour

```bash
npm install        # once: links the packages (npm workspaces). Needs kolam cloned beside this repo
npm test           # pe-draw, the verbs, and the example clip's contract
npm run catalog    # regenerate CATALOG.md after adding a part (npm run catalog:pictures -w @nondualworks/pe-nouns redraws its pictures)
npx pe-draw scene.yaml --out out   # draw any scene (needs Google Chrome; set CHROME_PATH if it isn't found)
```

To see the kit at work, open a content repo: `pe-talks` has the clips and the decks.

## The storyboard-artist skill

Say what you want to see ("a multi-region EKS cluster in us-east-1 and us-west-1") and an agent drafts the scene, draws it with the kit, checks the result and hands you an SVG plus an editable `.excalidraw` file. It reads `packages/nouns/CATALOG.md` for the parts it may use and reports anything the kit doesn't have yet.

Install it once for Claude Code (a link, so it updates with the repo):

```bash
mkdir -p ~/.claude/skills
ln -s ~/projects/pe-visual-kit/skills/storyboard-artist ~/.claude/skills/storyboard-artist
cd ~/projects/pe-visual-kit && npm install
```

Then type `/storyboard-artist`, or just ask for a drawing. Other agents: point them at `skills/storyboard-artist/SKILL.md`.

