# Observability notes (deferred)

Parked on 2026-12-23 for the implementation planning. Not part of episode 02's deck or the proposal yet.
Question: what has to be in place to track the success-criteria metrics?

## The idea in three parts

1. **Define each metric as event A to event B.**
2. **One ID per change:** the app version. It already tags the image, the commit and the manifest line, so events join on it without new plumbing.
3. **An event at each step.** Most are commits in the manifests repo, so their timestamps and authors come free.

| Metric | Starts | Ends | Source |
| --- | --- | --- | --- |
| Wait to reach QA (worst case and typical) | environment green on a change | QA certifies an index containing it | pipeline result; commit to `environments/qa/certified.yaml` |
| Test runs per change | change built | certified in QA | count of suite runs carrying that version |
| What one failure rolls back | a failure in a CI or QA | its rollback | which index tags were reverted (one domain, the platform, all) |
| Readiness saying no (platform channel) | each `manifold ready` | | ready's verdict and reason |
| Resyncs per promotion | first ready attempt | promotion through the door | ready "no" verdicts and syncs in between |

Events, in order: environment green (pipeline) · ready verdict (Manifold) · through a domain's door (new CI index commit) · resolve into QA (plan or intent commit) · QA certified (`certified.yaml` commit).

## With Grafana

| Metric | Grafana data source | How it gets there |
| --- | --- | --- |
| Pipeline timings: window, CI run, tests, reruns | Prometheus | Concourse's Prometheus metrics emitter; also gives today's baseline |
| Readiness no, and why; resyncs | Loki | Manifold logs each ready verdict as one JSON line (env, destination, channel, result, reason) |
| Wait to reach QA; test runs per change; rollback scope | Postgres or another SQL source | a small job reads the manifests repo's Git history and writes one row per version: green at, through the door at, certified in QA at (a "ledger", rebuildable from Git) |

- Wait time needs a join by version, which logs do badly: hence the small table.
- Grafana annotations for each promotion and QA certification, so a spike shows which promotion caused it.
- One dashboard: the five metrics, today against tomorrow, plus a line per window or door.

## To do first, when we get here

- Measure today's baseline from Concourse history before milestone 1 changes anything (slide 29 depends on it).
- Move Manifold's structured output (`--output json`) from "later" to "now" in `manifold-design.md`.
