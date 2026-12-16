# Excalidraw kit

`@nondualworks/pe-nouns`: the nouns of the visual language. A catalogue of parts, Excalidraw libraries, and `pe-draw`, which turns a scene description into a picture whose every actor can be found by id.

## Quickstart

```yaml
# examples/quickstart.yaml
nodes:
  - id: main
    is: Git.Main
    label: main
    contains:
      - { id: c1, is: Git.Commit }
      - { id: c2, is: Git.Commit }
  - { id: gate, is: Control.Gate, label: tests pass }
```

```bash
npx pe-draw examples/quickstart.yaml --out out
# → out/quickstart.excalidraw (open and tweak in Excalidraw)
# → out/quickstart.svg, where each actor is <g id="c1" data-kit="Git.Commit">…
```

`is:` takes any id from `CATALOG.md`. `npm test` at the repo root runs exactly this and checks the ids (`test/pe-draw.test.ts`).


Platform-engineering components for Excalidraw, in two styles and two palettes:

| | classic (Excalidraw's colours) | kolam (warm, matches the kolam slides and blog) |
|---|---|---|
| sketchy (hand-drawn) | `dist/pe-kit-sketchy.excalidrawlib` | `dist/pe-kit-sketchy-kolam.excalidrawlib` |
| clean (straight lines) | `dist/pe-kit-clean.excalidrawlib` | `dist/pe-kit-clean-kolam.excalidrawlib` |

Same shapes, same names, same meanings in all four; only the colours differ.

![preview](preview.png)

## Use it

1. Open [excalidraw.com](https://excalidraw.com).
2. Open the Library panel (book icon, top right), then use its menu to **Open** a `.excalidrawlib` file. Dragging the file onto the canvas also works.
3. Drag components onto the canvas. Double-click any text to rename it.

Tips:
- **Mesh boundary:** make it bigger than the namespaces it covers (a mesh belongs to the cluster; namespaces join it), then **Send to back** (`Cmd+Shift+[`). The hatch shows in the gaps around the namespaces. Region and cluster boxes are transparent, so this works inside them too.
- **Nesting:** region → cluster → namespace → services. These are plain boxes, so resize them freely.
- **Many services:** show the 2–3 that matter to the story, plus one *service stack* (`+47 services`) for the rest.
- **Arrows:** double-click an arrow's label to change it; drag its ends to connect.

## Visual rules

| Meaning | Look |
|---|---|
| What a thing is | Shape (box = service, cylinder = database, card = environment, page = manifest, diamond = gate) |
| Platform-owned | Teal |
| App-owned | Purple |
| Mesh-owned (boundary, envoy, istiod) | Blue |
| State (gates, badges, threshold bar) | Amber = pending/attention, green = passed/ok, red = blocked |
| Who decides at a gate | ⚙ automated, 👤 human |
| Ephemeral (sandbox, Aurora Serverless, overlay) | Dashed outline |
| Flow | Solid = promote/deploy, dashed = sync (amber forced, green pull), dotted = back-merge |
| Zones | A column's `zone: tint` puts a soft band behind it (the default way to show zones); `zone: divider` draws a dashed line on its right edge, for when crossing the line is the point. `header: strong` makes its label a heading |

## Components (91), by category

Item names are "Category · Subcategory · Name", so they stay grouped in the Library panel.

- **Places:** AWS Region · EKS cluster · Namespace (baseline, sandbox) · Env card (feature app `f03`, feature platform `p02`, hotfix `hf1`, CI, pre-prod, prod)
- **Workloads:** Platform service `p01` · App service `a04` · PR version `a04′` (dashed) · + envoy · service stacks
- **Data · Relational:** Baseline DB (RDS Aurora) · PR DB (Aurora Serverless) · Schema · Schema per PR · Tagged rows
- **Data · Messages:** Topic · Topic per PR · Message (plain, tagged) · SNS topic · SQS queue (baseline, PR) with filter policy
- **Network:** Mesh boundary · istiod control plane · Ingress gateway · Routing rule (PR sandbox, service candidate) · Ambient: ztunnel, Waypoint, HTTPRoute per PR
- **Dev:** Laptop as a service (inner loop) · Cloud agent
- **Artifacts:** Manifest (platform, app, overlay) · Release (tagged) · Compose (+) · Resolve · pin · tag
- **Flow:** Promote · Sync (forced) · Sync (pull) · Back-merge · Deploy · Request (plain, tagged) · git push · CD system
- **Git:** Main line · Feature branch · Commit · Merge commit · Tag · Dev laptop · Pull request
- **Control:** Gate (automated / human × pending / passed / blocked) · Threshold bar · Sandbox infra (full, routing only) · TTL
- **Testing:** Test suite hexagon (T01 contract, T02 api, E01 e2e outside the cluster, dashed) · Result (passed, failed, running)
- **CI · Concourse:** Job (pending, started, succeeded, failed) · Resource · Rerun (+) · PR pipeline (passing, test failed, deploy failed)
- **Annotations:** Badge (neutral, ok, warn) · Step number

Names on pictures: `p01…` platform, `a01…` app, `a04′` = a04 as changed in a PR, `T01…` suites, `E01…` e2e suites.

## Example scenes

In `dist/examples/`, each in sketchy and clean. They're built only from kit components; open one on excalidraw.com (menu → Open) and edit from there.

- `mesh-topology`: baseline + sandbox namespaces in one Istio mesh
- `sync-today-vs-proposed`: forced sync vs pull-based sync with guardrails
- `guardrails-and-hotfix`: gates to CI and prod; hotfix straight to pre-prod, back-merge to master
- `manifest-composition`: platform + app manifests → resolve · pin · tag → release → CD → feature env
- `git-*`: the git metaphor for today's environments
- `data-*`, `pr-sandbox-*`: Data Isolation Strategy and the two PR sandbox variants
- `ins-*` (25 scenes, in `src/insiders.ts`): the insiders deck: end state, life of a PR step by step, tiers, Tier 2/3, transition, linked PRs, Concourse harness, PR DBs by domain, service candidate. Build just these with `ONLY=ins- npm run examples`.

![example scenes](example.png)

## Draw from a description

Write what's in the picture, not where it goes, and the kit lays it out and draws it:

```yaml
# scenes/multi-region-eks.yaml
nodes:
  - { id: east, is: Places.Region.AWS, label: us-east-1, contains: [ { is: Places.Cluster.EKS, label: eks-east } ] }
  - { id: west, is: Places.Region.AWS, label: us-west-1, contains: [ { is: Places.Cluster.EKS, label: eks-west } ] }
```

```
npx pe-draw scenes/multi-region-eks.yaml              # → dist/scenes/multi-region-eks.excalidraw + .svg
npx pe-draw scenes/x.yaml --out ../../talks/my-talk/public/figures --style clean --palette classic
npm run catalog                                       # rewrites CATALOG.md from src/scene/catalog.ts
```

- Parts are named `Category.Type.Subtype` (`Places.Cluster.EKS`); the full list with options is in [CATALOG.md](CATALOG.md).
- Containers (region, cluster, namespace, mesh) size themselves around what they hold. Links bind to both ends and avoid crossing other parts.
- The SVG comes from Excalidraw's own exporter (fonts and the scene embedded, background off), run in your installed Google Chrome. The first run builds the exporter into `.cache/`. Set `CHROME_PATH` if Chrome lives somewhere else.
- An id that isn't in the catalogue is drawn as a dashed placeholder and listed as missing, so the kit grows only when a real picture needs a new part.
- The format is described in [../skills/storyboard-artist/references/scene-format.md](../skills/storyboard-artist/references/scene-format.md); `scenes/` has examples.

Code: `src/scene/catalog.ts` (parts and their options), `compose.ts` (layout and links), `export.ts` (SVG), `draw.ts` (the command).

## Change or add components

```
npm install
npm run build      # rewrites dist/*.excalidrawlib
npm run examples   # rewrites dist/examples/*.excalidraw
```

Components live in `src/kit/`, one file per category. `src/generate.ts` packages them and `src/examples.ts` composes the scenes:
- Colors and styles are in `src/kit/core.ts` (`C`, `STYLES`). Components name a colour **role** (`C.platform`, `C.blocked`, `C.surface`), never a hex.
- To add a component, write a function in the right category file (copy `controlPlane` in `network.ts` as a starting point), then add one line to `COMPONENTS` in `src/kit/index.ts`.
- To add a scene, add a function to `SCENES` in `src/examples.ts`. `put()` places a component, `link()` draws a flow arrow.

Seeds are deterministic, so re-running produces identical files and clean git diffs.

## Palettes

Colour means who owns a thing or what state it's in; shape means what it is. Each palette maps the same roles to colours:

| Role | Used for | classic | kolam |
|---|---|---|---|
| `platform` | platform-owned things | teal | leaf green |
| `app` | app-owned things | purple | plum |
| `mesh` | mesh-owned things (`wash`: the see-through mesh boundary) | blue | dusty blue, with a stronger wash |
| `neutral`, `frame`, `muted` | shared things, outlines, captions | greys | kolam's ink greys |
| `ink`, `inkStrong` | default strokes and text | near-black | kolam ink |
| `surface` | fills that would otherwise be white | white | raised paper |
| `warm`, `blush` | test suites, inbox, messages | amber, pink | amber, blush |
| `pending`, `passed`, `blocked` | states | orange, green, red | amber, bright green, brick |

Concourse job and resource colours stay Concourse's own in both palettes, so CI pictures look like what developers see.

**classic** lives in `src/kit/core.ts`. **kolam** is never copied here: it's read from kolam's built tokens (`excalidraw-palette.json`, its `diagram` roles), found in this order:

1. `KOLAM_PALETTE=/path/to/excalidraw-palette.json`
2. the `@nondualworks/kolam-tokens` package, if installed
3. a kolam checkout next to this repo (`../kolam`), the usual setup in `~/projects`

Without any of these, `npm run build` still builds classic and says it skipped kolam. To change a kolam colour, change it in kolam (`packages/tokens/src/tokens.json`), build kolam's tokens, then `npm run build` here.

```
npm run build            # all four libraries
npm run examples:kolam   # the example scenes in kolam colours (…-kolam.excalidraw)
npm run preview          # dist/palette-preview.html: every component, classic beside kolam
```

Adding a palette: add an entry to `PALETTES` in `src/kit/core.ts` that returns the same roles. Components never change.

