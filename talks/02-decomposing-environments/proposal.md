<!-- Exported 2026-12-17 from the Claude doc https://claude.ai/artifact/HcLeZET3Z6hhbvnMhgoyqg. This file is the copy in git; if the doc changes, re-export it. -->

# Decomposing environments: the proposal (clip 2)

Dec 12, 2026 · @Phanidhar Kandala

## The pitch

Stop giving every feature environment a full copy of the product and stop funnelling everyone through one CI. Split the services into platform services and application services, and the application services into domains. Each group builds in its own environments, gets its own CI only where several environments share one, and produces its own manifest. Application environments call the shared platform over the Istio mesh instead of copying it. An aggregation step stitches the small manifests into the one full manifest.

**CD never notices.** It still receives a manifest, a tag and a release, exactly as today. How the manifest is produced changes; the contract does not.

**The main sell: fewer competitors at each door.** Today one big gate holds many features back from QA. The proposal gives several smaller gates, with changes flowing through them constantly, so more reaches QA in any 24 hours. Each team competes with far fewer others to promote its change, and faster feedback from QA follows from smaller changes arriving more often. The system rewards pushing small changes.

## What it fixes

Clip 1, [Promotion windows: how environments reach CI today](https://claude.ai/artifact/QnqV4evSwrdiveAYmEe9Mi), ends on these pain points:

- One shared CI means one window for everyone: at most eight round trips a day, and an environment that misses one waits about three hours.
- Repo-level conflicts reject later environments, sometimes again and again.
- Tests are enforced only in CI; in development environments each team chooses which tests to run. Diligent teams run everything twice, once in their own environment and again in CI. One team that skipped tests can break the batch in CI, and the whole batch rolls back. Flaky reruns cost whole windows.
- A CI-only failure rolls back the whole batch, and CI is down while it recovers.
- Every feature environment is a full copy, so product-line tags drift and environments become unstable.

## The proposal, step by step

1. **Split the services in two.** Platform services and application services are developed in separate sets of environments. This matches the team structure, which already largely follows it (team topologies).
2. **Split the application services into domains.** Services that change together are clustered into a domain.
3. **A CI only where an environment is shared.** A group with more than one development environment gets its own CI, and with it its own window, because a shared CI is a shared resource that needs synchronising. A group with one environment needs neither.
4. **No more full copies.** Application environments call the shared platform over the Istio mesh, instead of each getting its own copy of it, the way a developer machine no longer clones the whole codebase.
5. **Each group produces its own manifest.** Platform has one, each domain has one.
6. **An aggregation step stitches them together** into the one full manifest, tagged as today.
7. **CD is unchanged.** It still sees a manifest, a tag and a release.

## Reliable development environments, straight to QA

The one big CI environment that everyone shares goes away. What remains are small CIs, one per group with several development environments, and the path from there leads to QA. That is safe only because the development environment becomes the place where tests are enforced.

- **No more choosing tests.** The flexibility to pick which tests run in a development environment goes away. Every development environment runs the same, standard set.
- **Green means merge.** If the development environment is green, the change is merged there. The merge moves earlier, into the development environment.
- **Small CIs where environments are shared.** Platform services build in their own environments; application services in theirs, clustered into domains. Where a group has several development environments working in parallel, they synchronise through a small shared CI of their own. Fewer people compete for each one, so it is faster.
- **Aggregate, then QA.** Each group produces its own small manifest. Before QA, an aggregation step composes them into the one full manifest, so the contract with the CD system stays intact: CD never learns that the manifest was decomposed and composed back.

This removes both halves of today's main catch: the double test run for diligent teams, and the batch rollback caused by one team that skipped tests.

A separate enhancement layers on top: a differ, which deploys only the services that changed. It is described in [The release journey: from intent to certified](https://claude.ai/artifact/HbGm5CwzAPB7b2bVUh4EqN) and does not change the CD contract either.

## The trade-off: integration risk moves to QA

Decomposing buys speed, but it moves the first full test of the whole product later. Tests that passed in a development environment are trusted and not rerun in the group's CI. The aggregated manifest is first exercised end to end in QA, the next stop. That is an accepted, deliberate deferral: changes reach QA faster, and QA becomes the first place the full manifest is certified.

## The story arc

The talk is three steps, each a clip, each answering the problem the previous one leaves:

1. **The current system** (clip 1): one CI, one window, full copies. It works, at the cost of waits, rejections and double test runs.
2. **Decompose** (clip 2, this doc): platform and domains build independently, the windows shrink to where CI is still shared, and manifests are aggregated. The cost: integration risk moves to QA.
3. **Win the confidence back early** (later clip): PR sandboxes on a shared baseline over the mesh test each change against the real shared platform, and contract tests guard the line between platform and application services. QA becomes a confirmation rather than the first surprise.

## Clip 2: beats and visuals

Clip 2 starts on clip 1's landscape and recomposes it, mostly with the `view` verb (Flip): the same actors glide into a new layout.

1. **Recap:** clip 1's landscape; the one big door is highlighted as the bottleneck.
2. **Two kinds of service:** inside each environment, services are marked platform or application.
3. **Split:** the build zone separates into a platform lane and application lanes, one per domain.
4. **No copies:** application environments shrink to their own services and connect to the shared platform through the mesh.
5. **Smaller doors:** each lane with more than one environment gets its own small CI and window; single-environment lanes have none.
6. **Many manifests, one release:** each lane produces a manifest; they flow into an aggregation step and come out as one tagged manifest.
7. **CD unchanged:** the deploy-only zone (QA to prod) is exactly as in clip 1, still receiving one tag.
8. **The cost:** QA is where the full manifest meets end-to-end tests for the first time, which sets up the sandbox clip.

Nouns to check before building: service kinds (platform or application) on `Workloads.Service`, the mesh boundary, and an aggregation step for manifests (`Artifacts` compose may already cover it). In clip 1, environments could be relabelled the same way, with platform and application services instead of example repos.
