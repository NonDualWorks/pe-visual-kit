# Episode 04 · handoff: PR sandboxes on a shared baseline

The deck exists: `slides.md` in this folder, restyled onto kolam (2026-12-23) from the insiders deck (`../pr-sandboxes-insiders/`, kept as it was for the insiders session). The words and the speaker notes are the insiders deck's own; only the look changed. The pictures are the same `ins-*` scenes, redrawn in the kolam palette.

What's left: the director's proofread; adapting the opening and the ending to the series (it should open on episode 03's baseline and end on episode 05's laptop); and, once the sandbox PoC has proved its routing and isolation stages, its results and screenshots as evidence. Until then the episode is a design, and it should say so.

Read first: `../SERIES.md`, `../03-mesh-baseline/talk.md` (where the baseline is introduced), and `../02-decomposing-environments/HANDOFF.md` for the settled facts and how the director works.

## What it is

The unit of promotion shrinks to a single PR. There is one shared baseline, and each PR gets a sandbox: only the services it changes run as its own versions. Requests are routed to them by identity, and everything else is served by the baseline. There are no full copies at all, and the Git analogy from episode 01 comes true: the unit is a branch again.

It opens on episode 03's closing picture: domains calling one baseline over the mesh. The step from there: you don't even need a domain environment; each PR gets a short-lived sandbox against that same baseline.

## The PoC it rests on

- Brief: `~/projects/pr-sandboxes-poc/PR Sandbox PoC — Handoff Brief.md` (and the visual brief beside it), also published as the [PoC handoff brief](https://claude.ai/artifact/Lqrp5wEsZ5d7RCQEzf8veS).
- Stack, as decided: kind locally; Istio ambient mode, with a waypoint on the baseline; Spring Boot services plus one Python (FastAPI) app, to show OTel baggage carries the sandbox identity across languages. A node-level log collector, once per cluster. Observability (Grafana stack) comes later; Concourse is out of scope.
- One repo, built in stages, each reusing the one before:
  1. **Baseline:** the shared services running.
  2. **Sandboxes:** a PR's version of one service, with requests routed to it by identity, and data isolation.
  3. **Async messaging:** the identity travels in message attributes, and only the right consumer picks it up (SNS subscription filter policies on a sandbox attribute, or one queue per sandbox). Queues are the hardest part: a message carries no identity unless you put it there.
  4. **Laptop:** the same routing pointed at a developer's machine (this is episode 05's stage).
  5. **AWS:** prove the real thing on his own personal account, not the employer's: IAM, SNS/SQS delivery and ordering, Aurora (including any per-sandbox data cloning).
- Nothing in stages 1 to 4 is EKS-specific: Istio ambient, waypoints and OTel baggage are plain Kubernetes. Stand-ins locally: Postgres for Aurora, and an AWS emulator for SNS/SQS. LocalStack now needs an account and an auth token; its free non-commercial tier fits a personal PoC. MIT-licensed alternatives were named (Floci, Ministack, kumo), but they weren't checked.
- Open Computer (an agent desktop) is a separate idea, kept out of this PoC.

## Episode content, once the PoC exists

Use the PoC's own results and screenshots as the evidence. Likely chapters: why full copies and domain doors still cost; one baseline, many sandboxes; how a request finds its sandbox; data and queues; what's proven, and what's next (the laptop).

## Settled before this episode (2026-12-22, 2026-12-23)

- The baseline is a separate environment, not QA: QA would become crowded, and other teams rely heavily on it. It is a full environment, not only the platform: it runs QA's certified manifest, highly available and deployed blue-green, so callers never see a deploy in progress and hundreds of PRs can test against it at once.
- Episode 03 introduces it: domains stop copying the platform and call the baseline's platform over the mesh. Episode 02 itself has no mesh; each environment still copies the platform from QA.
- The insiders deck's "Transition for developers" chapter (feature branch name across repos, deployed as one sandbox on the baseline) overlaps episode 03's next step, and its "Inner loop" chapter overlaps episode 05. The director decides what stays here.
