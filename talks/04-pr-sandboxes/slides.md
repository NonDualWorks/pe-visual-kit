---
theme: kolam
title: "One baseline, a sandbox per PR"
layout: cover
kicker: Episode 04 · PR sandboxes
author: Phanidhar
ornaments:
  bottom-right: stack
routerMode: hash
---

# One baseline, a sandbox per PR

The long-term design for our development environments

<!--
This is the long-term part only. I want your feedback before it goes to a wider audience.
The open questions at the end are the real point of this session.
-->

---
layout: default
---

# What we'll cover

<div class="columns-2 gap-x-12">
<v-clicks>

1. The end state
2. Same pipeline, new plumbing
3. Building the baseline
4. Life of a PR
5. Test suites are components
6. Transition for developers
7. Concourse: the developer's harness
8. Inner loop: people and agents
9. Will it scale?
10. The mesh: sidecar or ambient?
11. Keeping it safe
12. Open questions

</v-clicks>
</div>

<!--
End state first, so the rest has something to hang on. Then how we get there, then the hard parts.
-->

---
layout: section
number: 1
---

# The end state

---
layout: figure
kicker: "01 · The end state"
figure: /images/ins-end-state.svg
alt: "One baseline, request-routed sandboxes"
---

# One baseline, request-routed sandboxes

<!--
One shared baseline tracking main, run like a small production. Everyone else's calls go straight to it.
A PR deploys only what it changed, a04′, into its own sandbox namespace.
Purple requests carry the routing key sandbox=pr-482; the mesh sends them to a04′, and a04′'s own calls continue into the baseline.
Tests T01, T02 run inside the sandbox; the e2e suite E01 comes in from outside through the ingress gateway, like a real client.
-->

---
layout: default
kicker: "01 · The end state"
---

# Words we'll use

| Term | Meaning |
|---|---|
| **Baseline** | The shared environment tracking `main`. What our CI env becomes. |
| **Sandbox** | A namespace per PR with only the changed services (`a04′`) |
| **Routing key** | `sandbox=pr-482`, carried on every call and message |
| **`p01…` / `a01…`** | Platform services / application services |
| **`T01…` / `E01…`** | Test suites in the PR namespace / e2e suites outside the cluster |
| **Tier 1 · 2 · 3** | Service with no data · relational DB · DB + messages |

<!--
"Baseline" is the term sandbox tools use. Lyft calls theirs shared staging. Uber and DoorDash use production itself.
-->

---
layout: default
kicker: "01 · The end state"
---

# Who already works this way

<v-clicks>

- **Lyft:** full copies per developer → **shared staging** with request overrides (our closest match)
- **Uber** (SLATE, BITS) and **DoorDash** (test tenant): the baseline is **production** itself
- Path in one line: **shared staging first**, production with tenancy maybe one day

</v-clicks>

<div v-click>

The driver isn't the repo layout. It's many services that only meet each other at runtime.

</div>

<!--
Lyft and DoorDash are mostly separate repos, like us. The repo layout decides whether you need a merge queue; the microservices decide whether you need a baseline.
-->

---
layout: section
number: 2
---

# Same pipeline, new plumbing

---
layout: figure
kicker: "02 · Same pipeline, new plumbing"
figure: /images/ins-same-pipeline.svg
alt: "Developers keep their harness"
---

# Developers keep their harness

<!--
Top: today. The pipeline deploys into f04, a full copy of 100 services with their DBs and queues.
Bottom: the same jobs, the same rerun button, the same logs. One new job creates the sandbox infra, and only a04′ gets deployed.
That's the message: same pipeline, same buttons, same logs. Only what's behind it changes.
-->

---
layout: section
number: 3
---

# Building the baseline

---
layout: figure
kicker: "03 · Building the baseline"
figure: /images/ins-baseline-groups.svg
alt: "Choosing the baseline"
---

# Choosing the baseline

<!--
It doesn't have to be one cluster or one namespace forever.
Start with one. Split by service group, where calls mostly stay inside the group. Split by developer region only when one region's daytime collides with another's maintenance.
-->

---
layout: figure
kicker: "03 · Building the baseline"
figure: /images/ins-tiers.svg
alt: "Three tiers of services"
---

# Three tiers of services

<!--
Tier 1: no data at all, REST only, like a gateway. Rare but simplest: a PR needs only a routing rule.
Tier 2: owns a relational schema. A PR may need its own schema in a PR DB.
Tier 3: DB plus SNS/SQS. A PR may need its own queue.
We build the baseline in this order, so we learn on the easy cases.
-->

---
layout: section
number: 4
---

# Life of a PR

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-pr-map.svg
alt: "Ten steps, each a Concourse job"
---

# Ten steps, each a Concourse job

<!--
This is the map for the next slides. Each step is visible as a job in the PR's pipeline.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-1-2.svg
alt: "1–2 · PR opened, image published"
---

# 1–2 · PR opened, image published

<!--
PR 482 changes a04. CI builds, runs unit and contract tests, dockerizes and publishes the image, pinned by digest.
Nothing exists in the cluster for this PR yet. The baseline is untouched.
(Security scans: optional toggle on the PR; enforced after merge to master.)
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-3-4.svg
alt: "3–4 · Plan, then create the sandbox infra"
---

# 3–4 · Plan, then create the sandbox infra

<!--
The plan step reads the diff and picks the tier. A plain code change is Tier 1.
Create sandbox infra: the namespace and the routing rule. The routing rule is always there; DB and queues only when the change needs them.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-5-6.svg
alt: "5–6 · Deploy the system under test"
---

# 5–6 · Deploy the system under test

<!--
helm upgrade --install a04 into ns pr-482, image pinned by digest, with --wait and --atomic.
Ready check: pods pass readiness probes and the routing rule is active. Only then do tests start.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-7.svg
alt: "7 · Tests run with the routing key"
---

# 7 · Tests run with the routing key

<!--
T01 and T02 run inside the sandbox; E01 comes from outside through the ingress gateway.
Every call carries sandbox=pr-482. The mesh sends a04 calls to a04′; a04′ calls p01 in the baseline as usual.
Everyone else keeps going straight to the baseline.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-8-9.svg
alt: "8–9 · Results, then the re-push loop"
---

# 8–9 · Results, then the re-push loop

<!--
Results show on the PR as a build status that links to the pipeline.
A new push resets the checks (repo rule), redeploys a04′ in place, and runs the suites again: all, or only the failed ones.
The sandbox stays up between pushes, so the developer can inspect it.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-life-10.svg
alt: "10 · Merge or close"
---

# 10 · Merge or close

<!--
On merge, main deploys the new a04 to the baseline. The sandbox and its routing rule are deleted.
On close, the same teardown. The TTL catches anything the close event missed.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-deploy-failed.svg
alt: "When the deploy itself fails"
---

# When the deploy itself fails

<!--
--wait makes Helm wait for readiness; --atomic rolls back if it never gets there.
The deploy job is red, the test jobs never start, and the PR check fails with a link to the logs.
Fix and push, or press + on the deploy job if it was a temporary problem.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-tier2-sandbox.svg
alt: "Tier 2 · the PR gets its own schema"
---

# Tier 2 · the PR gets its own schema

<!--
Same steps. Plan sees a Liquibase changeset, so create-infra adds a PR DB (Aurora Serverless).
Liquibase applies the PR's changesets there before a04′ starts. Purple traffic from a04′ goes to the PR DB; the baseline DB is untouched.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-tier2-merge.svg
alt: "Tier 2 · on merge"
---

# Tier 2 · on merge

<!--
Order matters: the DDL reaches the baseline DB first, then the new a04.
Migrations only add (expand). Removing old columns waits for a later release (contract).
That's what lets the code roll back while the DB only ever moves forward.
-->

---
layout: figure
kicker: "04 · Life of a PR"
figure: /images/ins-tier3-messages.svg
alt: "Tier 3 · messages"
---

# Tier 3 · messages

<!--
One SNS topic, as today. The PR gets its own SQS queue, subscribed with a filter policy sandbox = pr-482.
The baseline queue's filter skips anything tagged with a sandbox. The tag travels as a message attribute.
-->

---
layout: section
number: 5
---

# Test suites are components

---
layout: figure-note
kicker: "05 · Test suites are components"
figure: /images/ins-tests-components.svg
alt: "Tests are versioned and deployed like services"
---

# Tests are versioned and deployed like services

- Which suites run is configuration: an app service runs its own suites; a platform service runs its own **plus its main consumers'**.

<!--
Our suites live in their own repos. A change to tests is just another component in a sandbox.
A tests-only PR runs the new tests against the plain baseline: it proves the tests pass on main before they merge.
Full e2e runs before merge in the sandbox; after merge only a light check (see Keeping it safe).
-->

---
layout: section
number: 6
---

# Transition for developers

---
layout: figure
kicker: "06 · Transition for developers"
figure: /images/ins-transition.svg
alt: "Three steps, no big bang"
---

# Three steps, no big bang

<!--
Step 2 is the key: the same agreed feature branch name across repos, but instead of a full copy we deploy only the repos that have that branch, as one sandbox on the baseline.
Developers change nothing about how they work. Step 3 then moves to per-PR sandboxes.
-->

---
layout: figure-note
kicker: "06 · Transition for developers"
figure: /images/ins-linked-prs.svg
alt: "Linked PRs: one shared name"
---

# Linked PRs: one shared name

- The key comes from the **branch name** (PR title as fallback), is checked against an open Jira issue, and works the same for PRs opened by people or agents.

<!--
PRs don't reference each other. They all carry one link name, like the Jira key FEAT-123, which is today's feature branch name.
The first PR's pipeline creates the sandbox; later ones add their service to it. Order stops mattering.
Since tests live in separate repos, most changes touch two repos, so this must be cheap and automatic.
Merge providers first. The sandbox goes away when the last linked PR closes.
-->

---
layout: section
number: 7
---

# Concourse: the developer's harness

---
layout: figure
kicker: "07 · Concourse: the developer's harness"
figure: /images/ins-harness.svg
alt: "Which suite failed, its logs, rerun"
---

# Which suite failed, its logs, rerun

<!--
One pipeline per PR, grouped as instances of pr-sandbox in the UI.
Each suite is its own job: a red box shows which failed, its log has the test output (streamed with kubectl logs -f), and + reruns just that suite.
-->

---
layout: default
kicker: "07 · Concourse: the developer's harness"
---

# Seeing the service side

<v-clicks>

- **Test output** streams into the Concourse job log
- **Service logs** stay in the log sink. Each job prints a link already filtered by `sandbox=pr-482`
- The shared library puts **routing key, trace ID and span ID** on every log line
- Traces: a small span processor copies the key onto each span, so traces filter by sandbox too

</v-clicks>

<!--
Sending developers to a Kubernetes dashboard is too low-level. One click from a red job to the right events.
-->

---
layout: default
kicker: "07 · Concourse: the developer's harness"
---

# Retention

| What | When it goes |
|---|---|
| Sandbox namespace, routing rule, PR DB schema, PR queue | On PR merge or close · **TTL ~48h after last push** as backup |
| PR pipeline | Archived on close (soft delete, still browsable) |
| Archived PR pipelines | Destroyed after **~1 week** by a small scheduled job |
| Build logs | `build_log_retention` per job |

<!--
The PR DB lives outside the cluster, so deleting the namespace doesn't remove it. It needs its own cleanup step.
-->

---
layout: section
number: 8
---

# Inner loop: people and agents

---
layout: default
kicker: "08 · Inner loop: people and agents"
---

# Outer loop vs inner loop

<v-clicks>

- **Outer loop:** push → pipeline → sandbox → results. Minutes per try. Right for proof, slow for debugging
- **Inner loop:** save → test against the real system in seconds, breakpoints in the IDE
- Tools for this appeared with Kubernetes, not with the first microservices wave: Telepresence started in 2017

</v-clicks>

---
layout: figure
kicker: "08 · Inner loop: people and agents"
figure: /images/ins-inner-loop.svg
alt: "Your laptop as a04′"
---

# Your laptop as `a04′`

<!--
Same routing key, one more destination. Requests carrying your personal key reach the process on your laptop; everything else, and everyone else, stays on the baseline.
Catches: the tools' network interface can clash with a corporate VPN, and each developer needs cluster credentials.
-->

---
layout: default
kicker: "08 · Inner loop: people and agents"
---

# Tools and cost

| Tool | What it does | Cost |
|---|---|---|
| **Telepresence** | Laptop joins the cluster; CNCF Sandbox since 2018 | Free, Apache 2.0 (commercial line moved into Gravitee's Blackbird) |
| **mirrord** | Runs a local process as if it were a pod | OSS free (MIT); Team ~$40–50 per seat per month |
| **Gefyra** | Local container on the cluster network | Free, open source |
| **Skaffold · Tilt · DevSpace** | Rebuild and sync into the cluster on save | Free, open source |
| **Signadot** | PR sandboxes + local override as a platform | Commercial |

Prices as listed in late 2026; check before buying.

<!--
Prices as listed in late 2026; check before buying. Routing only your own requests needs header filtering: confirm it in the free versions.
-->

---
layout: figure
kicker: "08 · Inner loop: people and agents"
figure: /images/ins-agents.svg
alt: "Agents use the same path"
---

# Agents use the same path

<!--
A cloud coding agent works in its own small container; it can't run 100 services either.
Option 1 needs nothing new: it opens a PR and reads the results, same as a person.
Option 2 is the inner loop for agents: fast, but it needs credentials scoped to its own sandbox.
-->

---
layout: default
kicker: "08 · Inner loop: people and agents"
---

# What agents need from us

<v-clicks>

- **A verifiable "done":** suites green in the PR's sandbox is the contract for delegated work
- **Machine-readable results:** JUnit, logs and traces filtered by the routing key, the PR status
- **Guardrails:** validated routing key, TTL, per-author limits, access to its own namespace only
- **Cheap sandboxes:** agents multiply PR volume, which is one more reason for one service plus a route

</v-clicks>

---
layout: default
kicker: "08 · Inner loop: people and agents"
---

# Our call on the inner loop

- Try **mirrord OSS** and **Telepresence OSS** in the PoC, against the same baseline
- Check VPN conflicts and how developers get scoped credentials, early
- Agents start with option 1 (through the pipeline); option 2 once credentials are scoped

---
layout: section
number: 9
---

# Will it scale?

---
layout: default
kicker: "09 · Will it scale?"
---

# Rough sizing at peak

| | Estimate |
|---|---|
| New PRs | ~500/day · ~40/hour at peak |
| Pipeline runs | ~1,500/day (≈3 pushes per PR) |
| Live sandboxes at once | ~500–1,000 |
| Sandbox compute | ~250 vCPU idle for 1,000: about today's 12 full copies, for 500 PRs/day |
| Test load on the baseline | ~300 requests/s: tiny next to production |
| Concourse pipelines | ~500 new/day, ~2,500 kept for a week |

Assumes 100 services and ~5 PRs per service per day.

<!--
The baseline's capacity is not the problem. The number of things each PR creates is.

Assumes 100 services, ~5 PRs per service per day, PRs open 1–2 days. Load won't be even: some repos will see 100 PRs a day.
-->

---
layout: default
kicker: "09 · Will it scale?"
---

# Where it gets tight

<v-clicks>

- **PR DBs:** one Aurora cluster per PR hits the default quota of 40 clusters per region → **one PR DB cluster per domain, a schema per PR**
- **Idle sandboxes:** scale to zero after a few hours, back up on the next push (cuts compute 3–5×)
- **Concourse:** trigger PR pipelines by webhook, not polling; load-test early
- **Istio:** ~1,000 routing rules pushed to every sidecar → see section 10 (ambient mode)

</v-clicks>

---
layout: figure
kicker: "09 · Will it scale?"
figure: /images/ins-domain-prdbs.svg
alt: "PR DBs by domain"
---

# PR DBs by domain

<!--
Domains mostly line up with the dev teams' regions too, so this also hints at how baselines might split later.
-->

---
layout: default
kicker: "09 · Will it scale?"
---

# Not every PR needs a sandbox

| Change | Path |
|---|---|
| Docs only (`README`, `*.md`) | Lint only. No build, no sandbox |
| Test repo only | New tests against the baseline |
| Config (Helm values, flags) | Reuse main's image digest · render and check the chart · smoke tests only if runtime behavior changes |
| Code | Full path |
| Code + DDL / events | Full path + Tier 2/3 infra |

<!--
The plan step is a router: it classifies the change by the paths it touches and picks the cheapest safe path.
-->

---
layout: default
kicker: "09 · Will it scale?"
---

# Keeping main green

<v-clicks>

- **Most repos:** branch up to date with `main` + passing sandbox run before merge; a Concourse job auto-rebases and reruns
- **Hot repos** (50–100 PRs/day): a **merge queue** (Bitbucket Cloud has one; it triggers its own Pipelines, so Concourse needs a spike)
- **Across repos:** "latest enough" + contract tests, and the baseline's post-merge check

</v-clicks>

---
layout: section
number: 10
---

# The mesh: sidecar or ambient?

---
layout: figure
kicker: "10 · The mesh: sidecar or ambient?"
figure: /images/ins-mesh-hops.svg
alt: "Routing happens hop by hop"
---

# Routing happens hop by hop

<!--
No component "knows" the sandbox. Each call is checked against the header; a rule exists only for the service a PR changed.
The catch is propagation: a service that doesn't pass the key on breaks the chain, and the mesh can't fix that.
-->

---
layout: default
kicker: "10 · The mesh: sidecar or ambient?"
---

# What sidecar mode costs at our scale

<v-clicks>

- A proxy in **every pod**: ~1,000 sandboxes means ~1,000 more proxies
- **Every rule pushed to every sidecar**, on every sandbox create and teardown
- **Test Jobs** wait on their sidecar to finish (native sidecars help on newer versions)
- One VirtualService per service, edited by many pipelines → we'd need a **controller**

</v-clicks>

---
layout: figure
kicker: "10 · The mesh: sidecar or ambient?"
figure: /images/ins-ambient.svg
alt: "Ambient: the sidecar split in two"
---

# Ambient: the sidecar split in two

<!--
ztunnel, one per node, does layer 4: mTLS, identity, simple allow and deny. It can't read headers.
The waypoint, a Gateway API Gateway with class istio-waypoint, does layer 7. One for the baseline; sandboxes need none.
-->

---
layout: default
kicker: "10 · The mesh: sidecar or ambient?"
---

# What changes for us

<v-clicks>

- **One small HTTPRoute per PR**, attached to the service it overrides → no controller
- A new sandbox is **a namespace label**, nothing injected
- **Jobs finish normally**: no sidecar to shut down
- Rules reach a few waypoints, not thousands of sidecars
- **Unchanged:** every service must still pass the routing key on

</v-clicks>

---
layout: compare
kicker: "10 · The mesh: sidecar or ambient?"
leftLabel: catches
rightLabel: our call
---

# Catches, and our call

::left::

- An extra hop through the waypoint; it needs replicas
- Multi-cluster ambient is less mature; some EnvoyFilters unsupported
- ztunnel upgrades touch every pod on a node
- Unlabelled namespaces silently bypass the mesh
- Check the EKS CNI and the Istio version

::right::

- Prove it in the PoC: kind + Istio ambient, one waypoint, an HTTPRoute per PR
- Decide sidecar vs ambient from the PoC, not from slides
---
layout: section
number: 11
---

# Keeping it safe

---
layout: figure
kicker: "11 · Keeping it safe"
figure: /images/ins-service-candidate.svg
alt: "Service candidate: the baseline stays green"
---

# Service candidate: the baseline stays green

<!--
After merge the new a04 runs next to the live one with no traffic. A light post-merge check (or none, if the baseline hasn't changed since the sandbox run) goes to it with route=a04-candidate.
Same routing mechanism as sandboxes, one key. Shift right away per service; no batches.
A failed candidate is rejected: removed, and main is reverted or fixed fast.
-->

---
layout: default
kicker: "11 · Keeping it safe"
---

# Rollback when the DB already moved

<v-clicks>

- **Code goes back, the DB goes forward.** Redeploy the previous release; never auto-undo DDL on shared DBs
- Works because migrations **only add** (expand/contract)
- Old code must tolerate new data: new enum values, columns, event fields
- Bad data → a **new changeset** that fixes it. Keep data changes separate from DDL
- Baseline only: restoring from a snapshot or reseeding is an acceptable escape hatch

</v-clicks>

---
layout: default
kicker: "11 · Keeping it safe"
---

# Hard cases

| Case | Approach |
|---|---|
| Calls must carry the key | **OpenTelemetry agents** carry `baggage` over HTTP; a platform library later for work that isn't a request; flag requests without the key |
| Cron and batch jobs | PR's job sets its own key; batch reads the key from tagged rows |
| DLQ retries · webhooks | Key in message attributes · in the callback URL or a correlation ID |
| Caches · S3 | Prefix keys / paths with the sandbox ID; S3 lifecycle rule expires them |
| Background workers | A sandbox runs one only if the PR changed it, taking only tagged work |

---
layout: section
number: 12
---

# Open questions

---
layout: default
kicker: "12 · Open questions"
---

# For you

1. **Routing key everywhere:** who owns the shared library, and how do we find services that drop the key?
2. **Baseline ownership:** who is on call when it's red? Tests should say "infra blocked", not "your test failed"
3. **Flaky tests:** quarantine rules; separating infra failures from test failures
4. **Linked PRs:** is the feature branch name the right link? Does the test repo declare which service branch it needs?
5. **External dependencies:** vendor sandboxes and API keys shared across all PRs

<!--
These are the parts I'm least sure about. Pick the ones you have opinions on.
-->

---
layout: default
kicker: "12 · Open questions"
---

# For you, continued

6. **Baseline moving mid-test:** pause, retry, or accept?
7. **After the baseline:** pre-prod, UAT and perf stay as they are, right?
8. **Mesh today:** sidecar or ambient, which Istio version, which EKS CNI?
9. **Agent-opened PRs:** limits on live sandboxes per key and per author, a shorter TTL, and what to do with PRs that have no valid key

---
layout: end
---

# Feedback welcome: what's missing, what's wrong, what scares you.
