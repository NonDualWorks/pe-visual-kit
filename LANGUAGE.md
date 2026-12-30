# Language

The words this repo uses, and what each one is in the picture. If a word isn't here, add it before using it.
Domain terms (manifest, overlay, release, feature env, …) are defined in the root `README.md` glossary.

## The delivery landscape

| Word | Means | In the picture |
|---|---|---|
| **build environment** | an env where code is built, deployed and tested: the feature envs and the hotfix env | the left column ("build · deploy · test") |
| **deploy-only environment** | an env that only receives a tag, deploys and tests it; nothing is built there: CI, QA, staging, UAT, prod | every column from CI rightwards ("deploy · test") |
| **the door** | the promotion window: the only way from a build env into CI. Everything, back-ports included, comes through it | `Bespoke.Door`, the border between the two zones |
| **tag** | the name of one manifest (or image) version; every manifest gets one the moment it is produced (up to eight a day). Always a label, never a noun of its own | part of the label: `manifest · #7` |
| **release** | a certified manifest a release manager deliberately deploys into the next environment. A story word, not a noun or a state: the manifest stays plain | the env's tags change: `deploying #8`, then `certified #8` |
| **intent, certified** | two facets of an environment, never states of a manifest. Intent: the tag on its way in. Certified: the last tag deployed and passed there. Promotion always reads the source env's certified tag, so it never waits for a deploy in progress | `Places.Env` with `intent: "#8"`, `certified: "#5"`: "certified #5 · deploying #8" |
| **continuous delivery, deliberate deployment** | every certified manifest is releasable (continuous delivery); deploying it is a human decision (not continuous deployment). A jump from #5 to #8 shows #6 and #7 were skipped on purpose | the gap between an env's tags |
| **hotfix env** (`hf1`) | a build env kept synced to prod's tag after every successful prod deploy; a fix built there goes straight to prod | an env card, `kind: hotfix`, at the bottom of the build column; its lane runs under QA, staging, UAT into prod |
| **Manifold** (resolve) | the tool that resolves an index (pointers to the platform's and each domain's index) into the one full manifest before QA, so CD still receives one manifest and one tag. One name in the talk, the docs and the CLI; the act is **resolve**. "Composable" describes the manifests, never names a part | a `Generic.Box` labelled "Manifold" until its form is known (episode 02, clip 02) |
| **baseline** | a separate, full environment running QA's certified manifest, highly available and deployed blue-green; in episode 03 domains call its platform over the mesh, and in episode 04 PR sandboxes come and go against it, hundreds at once. Not QA, which other teams rely on | its own column (to draw) |
| **index**, **manifest** | an index is what is stored: a group's services and versions plus pointers to other indexes; a manifest is what resolving an index produces, every service and version, flattened | — |
| **back-port** | the hotfix change applied to main too, so the next release doesn't overwrite it. It goes through a feature env and the door like any other change | a dashed link from `hf1` to a feature env |

## Naming nouns

Every catalogue id reads **Category.Type[.Flavour]**:

- **Category** is the role: `Places`, `Artifacts`, `Data`, `Network`, `Workloads`, `Git`, `Control`, …
- **Type** is what it is: `Cluster`, `Registry`, `Env`, `Image`, `Package`, `Queue`, …
- **Flavour** (optional) is the vendor or variant, only when there are real variants to tell apart:
  `Places.Cluster.EKS`, `Places.Registry.ECR`, `Places.Registry.Artifactory`. `Git.Commit` and `Layout.Column` need none.

Rules that follow from it:

- A vendor is never the type: `Places.Cluster.EKS`, not `Places.EKS.Cluster`.
- How a noun is drawn is not part of its name: card, compact or expanded are **views**; jar, wheel or npm is a **kind**.
- What a place holds is a fact of the scene, not of the name (Artifactory can hold images as well as packages).
- Where things run at the widest level (AWS, a data centre) is a **boundary** that other places sit inside:
  `Places.Boundary.AWS`, `Places.Boundary.DataCenter`. Never mix zoomed-out and specific names at one level.
- Nouns made for one clip live under `Bespoke` and say nothing about that clip's story: `Bespoke.Door` (open, closed),
  labelled "promotion window" in the scene. A bespoke noun that starts repeating graduates to a real category.
- One thing in several places at once (an image pushed to Artifactory and to ECR) is one noun drawn as copies with
  the same label; the push fans out.

## Categories: the question each one answers

A noun is something you can point at in a picture. The category says which question it answers:

| Category | Answers | Examples |
|---|---|---|
| `Places` | where things live or run | `Places.Env`, `Places.Cluster.EKS`, `Places.Namespace`, `Places.Registry.ECR`, `Places.Boundary.AWS` |
| `Workloads` | what runs | `Workloads.Service`, `Workloads.Group` |
| `Artifacts` | what gets built and shipped | `Artifacts.Image`, `Artifacts.Package`, `Artifacts.Manifest` |
| `Automation` | what does the work | `Automation.Platform.Concourse`, `Automation.Pipeline`, `Automation.Job` |
| `Data` | what holds the running app's state | `Data.Database.Aurora`, `Data.Queue.SQS`, `Data.Topic.SNS` |
| `Network` | how requests get between things | `Network.Mesh`, `Network.Gateway.Istio`, `Network.Waypoint` |
| `Git` | the code's history | `Git.Commit`, `Git.Main` |
| `Control` | who or what decides | `Control.Gate` |
| `Testing` | what checks | `Testing.Suite` |
| `Dev` | the developer's own machine | `Dev.Laptop` |

Not things in the system, but parts of the picture: `Layout` (columns), `Annotations` (badges, notes),
`Bespoke` (one-clip nouns), `Generic.Box` (a stand-in for a missing noun).

**Data or Places?** Decided by what is stored. A registry holds delivery outputs (images, packages), so it is a
place. A database, queue or bucket holds the running app's state, so it is `Data` (an S3 bucket is `Data.Bucket.S3`).
An object inside a bucket is a property ("12k objects") until it moves on screen; then it becomes a noun.

## Making explainers

| Word | Means | Lives in |
|---|---|---|
| **episode** | one deck, one presentation, and one video if it is recorded. How we introduce one subject (01: the current system). Has chapters; some slides embed animation clips | `talks/<nn>-<name>/` |
| **chapter** | a segment inside an episode, like a YouTube chapter. Every slide's kicker names its chapter, so viewers know where they are | a section of the episode's `slides.md` |
| **season, arc, playlist** | loose organising layers above episodes, chosen per series (a season need not be a year; an arc is a storyline; a playlist is how a set of episodes is published). Only episode and chapter are fixed, because they change how a video is made and watched | outside the repo |
| **clip** (animation clip) | one pre-recorded animated explainer, tied to an episode and embedded in its slides: a story told over one or more scenes. Never a recorded talk | `clips/<nn>-<name>/` |
| **beat** | one change in the story, in words ("the window opens") | `story.md`; a label on the clip's master timeline |
| **scene** | the cast and layout for one shot: who is on stage and where. No motion | `scene.yaml` |
| **still** | a scene that is never animated: a picture on one talk's slides. Same format and tool as a clip's scene | `talks/<nn>-<name>/stills/<name>.yaml` → `public/images/` |
| **shot** | a stretch of a clip with one scene; a new shot = a new layout or the camera going somewhere new | one nested timeline |
| **stage** | where a clip is shown: dev player, Slidev slide, recording page, shared URL | outside the clip |
| **noun** | a kind of thing that can be drawn (`Git.Commit`, `Places.Env`) | the catalogue |
| **actor** | one instance of a noun in a scene, with its own id (`c1`, `f03`) | `scene.yaml`, `<g id>` |
| **state** | what is happening to an actor (open/closed, passed/failed, broken/healthy) | variants `<id>--<state>` |
| **view** | how much of an actor you show (compact, stacked, expanded); any view can be in any state | separate drawings, same id |
| **kind** | a variation of a noun that only changes its look (a fix commit is `Git.Commit`, `kind: fix`) | a part option |
| **verb** | a function that moves an actor from one state or place to another, returning a timeline | `pe-verbs` |
| **tween** | GSAP's smallest piece: one change on one target. Verbs are built from tweens | — |

Ladder: tweens make verbs, verbs make shots, shots make a clip, clips go into an episode's slides, chapters divide an episode, and episodes are grouped however a series needs.

## Verbs

| Verb | Acts on | Intent | State change |
|---|---|---|---|
| `caption` | the caption layer (narration helper, not a noun) | "read this now" | hidden → shown → hidden |
| `commit` | `Git.Commit` (any kind) | new work landed on a branch | absent → present |
| `branch` | `Git.Branch` from `Git.Main` | work splits off | not drawn → drawn |
| `merge` | `Git.Branch` into `Git.Main` + a merge commit | work rejoins main | open → joined |
| `travel` | an artifact or env along a named path | moves from A to B | at A → at B |
| `request` | a call along the routing path | a tagged request reaches the sandbox | at caller → at target |
| `gate` | `Control.Gate` | a check decides | idle → checking → pass / fail / hold |
| `deploy` | an artifact into `Places.Env` | this version now runs here | old version → new |
| `rollback` | `Places.Env` | undo the deploy (a new deploy of the old version) | new → old |
| `reveal` / `hide` | any actor drawn hidden | detail appears / goes away | hidden ↔ shown |
| `reject` | an env or its queue entry | turned away | ready → rejected |
| `state` | any actor with named states | it changes state | e.g. the window open → closed, CI up → down |
| `teardown` | a sandbox env | the PR closed; it goes away | present → gone |
| `view` | any actor with several views | show more or less of it | compact ↔ expanded |
| `focus` | the camera | look here | whole picture → zoomed on a part |

Built so far: `caption`, `commit`, `reveal`, `hide`, `travel` (centre to centre), `reject`, `state` (open/closed,
up/down, or a drawn `<id>--<state>` variant), `rollback` (takes several ids: it undoes a batch), `focus` (+ `frame` for a clip's opening shot).
The rest arrive as clips need them.

## Domain words in pictures

| Word | Noun | States / views |
|---|---|---|
| environment (feature, preview, full copy) | `Places.Env`; expanded: `Places.Namespace` with its services, DB, queues | ready, rejected; compact ↔ expanded |
| CI environment | `Places.Env` (CI variant), with `Git.Main` under it | green, broken |
| product line | the services an env's expanded view shows | — |
| repo conflict | two env cards listing the same repo | — |
| promotion window | `Bespoke.Door`, labelled "promotion window" | open (clock ring = time left), closed |
| queue (first come, first served) | `Annotations.Step` numbers on env cards | queued, rejected |
| batch promotion | `Git.Commit` dots landing together on `Git.Main` | — |
| regression run | `Testing.Suite` + its result | running, passed, failed |
| manifest | `Artifacts.Manifest`, plain; envs point to it as intent or certified | produced, crossed out (rolled back) |
| release managers pick | `Control.Gate` (human), then the next env's intent becomes that tag; CD is an `Automation.Platform` (e.g. `.Jenkins`) | — |
