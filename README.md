# pe-visual-kit

**New here, or back after a break? Read [ARCHITECTURE.md](ARCHITECTURE.md) first:** goals, how the pieces fit, what's where, and the glossary.

Visual language for platform engineering and software delivery: static diagrams and animated explainers that share one set of shapes and colors.

| Folder | Status | What |
|---|---|---|
| `packages/nouns/` | v0.5 | `@nondualworks/pe-nouns`: the catalogue, the parts, the Excalidraw libraries (sketchy + clean, classic + kolam), and `pe-draw` (scene YAML → SVG with ids) |
| `packages/verbs/` | v0.1 | `@nondualworks/pe-verbs`: GSAP verbs that act on the nouns' ids, the picture loader, a dev player |
| `packages/slidev-addon/` | planned | `<Clip>` for Slidev: slide clicks play a clip beat by beat |
| `clips/` | planned | One folder per animated clip: story, scene, timeline |
| `learn/` | started | GSAP lessons and examples (practice only) |
| `skills/storyboard-artist/` | v0.1 | Agent skill: describe a diagram in words, get it drawn with the nouns |
| `talks/` | started | Slidev decks; `env-strategy-2026/` is the full environments pitch, `pr-sandboxes-insiders/` the long-term design for insiders |

One `npm install` at the root links the packages (npm workspaces). Everything uses them by package name and command (`@nondualworks/pe-verbs`, `npx pe-draw`), never by folder path, so other projects can depend on them the same way. Colours and fonts come from the sibling kolam repo (`@nondualworks/kolam-tokens`).

## The storyboard-artist skill

Say what you want to see ("a multi-region EKS cluster in us-east-1 and us-west-1") and an agent drafts the scene, draws it with the kit, checks the result and hands you an SVG plus an editable `.excalidraw` file. It reads `packages/nouns/CATALOG.md` for the parts it may use and reports anything the kit doesn't have yet.

Install it once for Claude Code (a link, so it updates with the repo):

```bash
mkdir -p ~/.claude/skills
ln -s ~/projects/pe-visual-kit/skills/storyboard-artist ~/.claude/skills/storyboard-artist
cd ~/projects/pe-visual-kit && npm install
```

Then type `/storyboard-artist`, or just ask for a drawing. Other agents: point them at `skills/storyboard-artist/SKILL.md`.

## Glossary

**Building blocks**
- **Component**: one microservice.
- **Platform services**: components that make up the platform. Developed and versioned like a library (Platform 2.4).
- **App services**: components that consume the platform.
- **Product**: platform services + app services. What we sell and ship. Reserve "product" for the whole; never use it for the app-services half.

**Manifests**
- **Manifest**: a list of components with pinned versions. May contain references and ranges, e.g. `platform: 2.4.x`.
- **Overlay**: environment- or branch-specific changes on top of a manifest, e.g. `checkout: feat-482`.
- **Release**: a manifest with every reference resolved, every image pinned by digest, and a protected tag (`product/v5.3.0`). Immutable. Release = resolve + pin + tag.

**Environments**
- **Feature env**: a full copy, long-lived and reused. `f01…` for app teams, `p01…` for platform teams. The industry calls this a "preview environment."
- **Hotfix env** (`hf1`): based on the prod release; promotes straight to pre-prod, then back-merges to `master`.
- **CI env**: shared integration environment; one promotion at a time.
- **Baseline** (long term): the shared, always-on environment tracking `main`.
- **Sandbox** (long term, request-routed): only the changed components (an overlay), reached via a routing key.
- **Routing key**: the header/baggage value that selects a sandbox.

Searching the literature: `request-level isolation`, `shared baseline` + `request routing`, Lyft `staging overrides`, Uber `SLATE`.
