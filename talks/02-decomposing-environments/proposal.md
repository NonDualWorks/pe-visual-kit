<!-- Exported 2026-12-22 from the Claude doc https://claude.ai/artifact/HcLeZET3Z6hhbvnMhgoyqg. This file is the copy in git; if the doc changes, re-export it. -->

# Decomposing environments: the proposal (clip 2)

Dec 12, 2026 · @Phanidhar Kandala

## The pitch

Stop funnelling everyone through one CI. Split the services into platform services and application services, and the application services into domains. Each group builds in its own environments, gets its own CI only where several environments share one, and produces its own manifest. Each environment still gets its own copy of the platform, through today’s means. Manifold, a small tool, resolves the small manifests into the one full manifest.

**CD never notices.** It still receives a manifest, a tag and a release, exactly as today. How the manifest is produced changes; the contract does not.

**The main sell: fewer competitors at each door.** Today one big gate holds many features back from QA. The proposal gives several smaller gates, with changes flowing through them constantly, so more reaches QA in any 24 hours. Each team competes with far fewer others to promote its change, and faster feedback from QA follows from smaller changes arriving more often. The system rewards pushing small changes.

## What it fixes

Clip 1, [Promotion windows: how environments reach CI today](https://claude.ai/artifact/QnqV4evSwrdiveAYmEe9Mi), ends on these pain points:

- One shared CI means one window for everyone: at most eight round trips a day, and an environment that misses one waits about three hours.
- Repo-level conflicts reject later environments, sometimes again and again.
- Tests are enforced only in CI; in development environments each team chooses which tests to run. Diligent teams run everything twice, once in their own environment and again in CI. One team that skipped tests can break the batch in CI, and the whole batch rolls back. Flaky reruns cost whole windows.
- A CI-only failure rolls back the whole batch, and CI is down while it recovers.
- Each team controls what its environment holds: which services and which platform version it syncs. Product-line tags drift and environments become unstable. Standardised environments replace that with ready-made, pre-configured environments, under a new definition of a product (its own ubiquitous language, still to be written), which also addresses related tech debt.

## The proposal, step by step

1. **Split the services in two.** Platform services and application services are developed in separate sets of environments. This matches the team structure, which already largely follows it (team topologies).
2. **Split the application services into domains.** Services that change together are clustered into a domain.
3. **A CI only where an environment is shared.** A group with more than one development environment gets its own CI, and with it its own window, because a shared CI is a shared resource that needs synchronising. A group with one environment needs neither.
4. **Platform copies stay as today.** Each application environment still gets its own copy of the platform, through today’s custom means (not a full copy of the product). Calling one baseline platform over the mesh instead is a later phase, and PR sandboxes against that baseline come after it (episode 03).
5. **Each group produces its own manifest.** Platform has one, each domain has one.
6. **Manifold resolves them** into the one full manifest, tagged as today.
7. **CD is unchanged.** It still sees a manifest, a tag and a release.

## Two sync flows

Domains sync the platform from QA, to its last certified tag. Decomposing creates two sync flows, each with its own trigger.

- **Within a domain.** Environments sync from the domain’s CI, as today. Only one environment promotes into that CI at a time; the rest rebase and queue again, but against the few environments in their domain, not everyone.
- **Across domains.** Every domain shares the platform, and the platform has its own CI and its own manifest. A platform version certified in QA is the trigger for every application domain to sync it, the way environments follow main today. The platform goes to QA too, inside the composed manifest.

Why not sync from the platform’s CI: each domain would certify its manifest against a different platform version. Domain A certifies against platform 11 while domain B certifies against platform 12; when both reach QA, whichever platform is chosen, one domain was never tested against it.

### Certifying the platform

The platform’s environments also sync every domain from QA, to each domain’s last certified tag. To be certified, the platform has to work with all domains: one platform, many domains. So platform releases are slower and run more tests than a domain’s. Contract tests from each domain keep that cost down: the platform runs the domains’ contracts, not every domain’s full end-to-end suite.

### Rules that make the shortcut safe

Syncing from QA leaves a gap of one version. Domains A and B are green on platform 11; platform 12 is certified in its own CI; the next promotion into QA composes platform 12 with domains certified on 11. Two rules keep that safe:

- **The platform stays backward compatible** for at least one version: a change adds the new behaviour first and removes the old only after every domain has synced. Contract tests guard the line.
- **Every domain manifest records the platform tag it was certified against.** The composing step checks those tags, so a gap is known before QA, never discovered there.

Even with both rules, QA can surprise us. The proposal accepts that openly.

### When QA goes red

The happy path is to go ahead: compose the latest certified pieces, trusting the platform’s contracts. When QA goes red, the first job is to find which piece broke it. It may be the new platform version, a gap in a domain’s readiness check, or an unknown dependency between domains surfacing for the first time.

Decomposing makes that triage easier than today. The full manifest is now made of small pieces, so it can be bisected: put platform 12 back to 11 and rerun; still red, then it is not the platform; then put one domain back to its last certified manifest, and so on. Today’s single manifest cannot be split that way.

Once the piece is found, there are three ways forward:

1. **Hold the changed piece back for a round** (the default for a platform change): compose QA with platform 11, which every domain was certified on, and let 12 wait.
2. **Send the domains back** to go green on platform 12, then return.
3. **Go ahead**, trusting that the platform made no breaking change, when the failure is understood and the fix is quick.

Rollback itself works as it does today, including how much data has to be rolled back. Its semantics are a separate discussion and do not change in this proposal.

### Indexes and manifests

Every group’s CI keeps an **index**: its own services and versions, plus a pointer (group and tag) to what it was certified with. QA’s index points at one tag of each group. Manifold resolves an index into the one full **manifest** and hands CD a one-entry index pointing at it, as today. The multi-entry index is kept beside it as provenance. Manifold’s design is in [Manifold: design of the manifest tool](https://claude.ai/artifact/3JQupPhZhaXQdseZaRyFzV).

### Promotion readiness

Green is not enough: before every promotion, into a domain’s CI and into QA, a readiness check confirms the environment was green against the latest of where it is going. It checks two channels, matching the two sync flows:

- **The platform, against QA:** the environment’s platform tag must equal the one QA last certified.
- **The app services, against the destination:** a service at the destination’s version passes; a changed service must have the destination’s version in its Git history.

The check runs again right at the door, because the destination can move while tests run. It proves the environment is synced; contract tests prove the versions work together.

### Tuning: how far behind is allowed

Each channel has a compatibility window: how many versions behind QA is accepted. Both start at zero (strict), to build confidence first. Strict has a cost: a team can end up chasing, syncing and rerunning while QA keeps moving, which is episode 01’s catching-up problem in a smaller room. The platform is most exposed, since it must be current with every domain.

The two windows trade against each other. Loosening the platform’s window lets it promote more often, and with the domains’ window at zero, every domain then has to sync more often. So the windows are tuned together, from two numbers measured from day one: how often readiness says no on the platform channel, and how many resyncs a promotion takes.

Two levers keep the chasing down. The platform certifies into QA at a steady rhythm, a few times a day rather than on every change, so domains chase a slow target even at zero. And contract tests are what make it safe to open the windows later: if the platform keeps its promises, it can move fast without pulling every domain in each time.

### How QA takes changes

QA does not deploy every composed manifest in turn. When QA is free, it takes the newest: the latest certified index of every group. Readiness guarantees each group’s newest contains everything before it, so the newest composed manifest is like the head of a Git branch, and skipped ones are already inside it. When QA goes red, triage compares against QA’s last green manifest and bisects by group, not by time.

### Domains never call each other

Anything shared between domains lives in the platform. A call from one domain to another would fail early, in the domain’s own environment, since the other domain is not deployed there; the rule makes sure nobody adds one later without noticing.

## Reliable development environments, straight to QA

The one big CI environment that everyone shares goes away. What remains are small CIs, one per group with several development environments, and the path from there leads to QA. That is safe only because the development environment becomes the place where tests are enforced.

- **No more choosing tests.** The flexibility to pick which tests run in a development environment goes away. Every development environment runs the same, standard set.
- **Green means merge.** If the development environment is green, the change is merged there. The merge moves earlier, into the development environment.
- **Small CIs where environments are shared.** Platform services build in their own environments; application services in theirs, clustered into domains. Where a group has several development environments working in parallel, they synchronise through a small shared CI of their own. Fewer people compete for each one, so it is faster.
- **Compose, then QA.** Each group produces its own small manifest. Before QA, Manifold resolves them into the one full manifest, so the contract with the CD system stays intact: CD never learns that the manifest was decomposed and composed back.

This removes both halves of today's main catch: the double test run for diligent teams, and the batch rollback caused by one team that skipped tests.

A separate enhancement layers on top: a differ, which deploys only the services that changed. It is described in [The release journey: from intent to certified](https://claude.ai/artifact/HbGm5CwzAPB7b2bVUh4EqN) and does not change the CD contract either.

## Two milestones

The proposal lands in two steps. Each step pays off on its own and leads toward the end state, never away from it.

| Milestone | What changes | What it improves | What stays |
| --- | --- | --- | --- |
| 1 · Green means merge | Every development environment runs the same standard tests; green means merge; the shared CI environment, a full environment, is decommissioned | test runs per change, two down to one; one full environment fewer | environments still queue one at a time to merge into main, so the wait barely changes |
| 2 · Domains | Application services split into domains; a small CI per domain with several environments; the platform syncs and certifies through QA | wait time: each environment competes with a few in its domain, not with everyone | the contract with CD, and rollback as today |

Milestone 1 is small, but it removes the double test run straight away. The wait time drops only with milestone 2. A later phase follows, before PR sandboxes: domains stop copying the platform and call one platform over the mesh instead: a separate baseline environment, not QA, which other teams rely on heavily and would become crowded. The baseline runs QA’s certified platform and is highly available: it deploys blue-green, so environments calling it never see a deploy in progress. It is the stepping stone to PR sandboxes, where namespaces per feature come and go and are all tested against the baseline.

## The trade-off: integration risk moves to QA

Decomposing buys speed, but it moves the first full test of the whole product later. Tests that passed in a development environment are trusted and not rerun in the group's CI. The composed manifest is first exercised end to end in QA, the next stop. That is an accepted, deliberate deferral: changes reach QA faster, and QA becomes the first place the full manifest is certified.

## The story arc

The talk is three steps, each a clip, each answering the problem the previous one leaves:

1. **The current system** (clip 1): one CI, one window, full copies. It works, at the cost of waits, rejections and double test runs.
2. **Decompose** (clip 2, this doc): platform and domains build independently, the windows shrink to where CI is still shared, and manifests are composed back into one. The cost: integration risk moves to QA.
3. **Win the confidence back early** (later clip): PR sandboxes over the mesh test each change against a separate, highly available baseline running QA’s certified platform, and contract tests guard the line between platform and application services. QA becomes a confirmation rather than the first surprise.

## Clip 2: beats and visuals

Clip 2 starts on clip 1's landscape and recomposes it, mostly with the `view` verb (Flip): the same actors glide into a new layout.

1. **Recap:** clip 1's landscape; the one big door is highlighted as the bottleneck.
2. **Two kinds of service:** inside each environment, services are marked platform or application.
3. **Split:** the build zone separates into a platform lane and application lanes, one per domain.
4. **Platform copies as today:** each environment keeps its own platform copy; no shared platform in this clip.
5. **Smaller doors:** each lane with more than one environment gets its own small CI and window; single-environment lanes have none.
6. **Many manifests, one release:** each lane produces a manifest; Manifold resolves them and they come out as one tagged manifest.
7. **CD unchanged:** the deploy-only zone (QA to prod) is exactly as in clip 1, still receiving one tag.
8. **The cost:** QA is where the full manifest meets end-to-end tests for the first time, which sets up the sandbox clip.

Nouns to check before building: service kinds (platform or application) on `Workloads.Service`, and Manifold, drawn as a plain box until its form is known (`Artifacts` compose may already cover it). In clip 1, environments could be relabelled the same way, with platform and application services instead of example repos.
