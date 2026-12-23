<!-- Exported 2026-12-22 from the Claude doc https://claude.ai/artifact/3JQupPhZhaXQdseZaRyFzV. This file is the copy in git; if the doc changes, re-export it. -->

# Manifold: design of the manifest tool

Dec 22, 2026 · @Phanidhar Kandala

Manifold is one Go CLI with six verbs: fetch, ready, resolve, diff, plan and explain. It resolves indexes into manifests for the proposal [Decomposing environments](https://claude.ai/artifact/HcLeZET3Z6hhbvnMhgoyqg), designed on 22 Dec 2026 and kept here for implementation.

## Where it sits

Manifold sits between the decomposed groups and CD, so CD keeps its contract. Each group (the platform, each domain) keeps its own small **index** in its CI. QA’s index points at one tag of each group. Manifold resolves it into one full **manifest** and hands CD a one-entry index pointing at it, exactly what CD receives today.

- The multi-entry index is kept beside the manifest: it is the provenance, and the input to diff.
- The manifest is always generated from the index, never edited by hand.
- One ubiquitous language: the talk, the proposal and the tool all say Manifold, resolve, index, manifest and readiness. "Composable" describes the manifests, never names a part.

## Indexes and manifests

An **index** is what is stored; a **manifest** is what `manifold resolve` produces from one. Every environment holds an index: its own services and their versions, plus pointers (group name and tag) to the indexes it was certified with. Pointers stay collapsed in the source and are expanded only when resolved, like a package file and its lockfile. The expanded manifest is never stored by hand.

- **File names are per group**, not per environment: `payments.yaml`, produced only by payments CI. A development environment never produces a group’s index; it promotes into its domain’s CI, one at a time, through that domain’s window.
- **Tags carry provenance**: today’s versioning, a date plus the environment the change came from (no semantic versioning yet). In the shared vocabulary a version is a tag; “release” means an index someone deploys.
- **A development environment’s working index** (for example payments-env3) is written by its own pipeline after every successful deploy: what it runs now, and on which platform. Nobody edits it or promotes it; ready reads it.

Payments CI’s index (sketch):

```yaml
tag: 2026-12-22.payments-env3
platform: 2026-12-20.platform-ci      # the platform tag it was certified with
services:
  checkout: 2026-12-21.f03
  invoicing: 2026-12-20.f07
```

Platform CI’s index, the same shape turned round (one platform, many domains):

```yaml
tag: 2026-12-22.platform-ci
domains:                               # each domain's tag QA last certified
  payments: 2026-12-21.payments-env3
  catalog: 2026-12-20.catalog-env2
services:
  gateway: 2026-12-21.p02
  identity: 2026-12-19.p05
```

QA’s index: one pointer per group, nothing else.

```yaml
tag: 2026-12-22.qa
manifests:
  platform: 2026-12-21.platform-ci
  payments: 2026-12-21.payments-env3
```

## The commands

One noun, verbs under it, as with git and kubectl; written in Go (Cobra), one small binary dropped into a Concourse task. Every command takes environment names. One rule for the whole tool, matching the direction of promotion: the name you give is the source, what would move, and `--to` is the destination it would land in. \`manifold diff qa --to staging\` reads “what staging would receive from QA”: services in QA but not staging are added, services in staging but not QA are removed, services in both at different versions are updated. Exit code 0 means success or ready; anything else stops the pipeline and prints why.

| Command | Input | Output | Network |
| --- | --- | --- | --- |
| `manifold fetch <env>...` | any number of environment names | their repos on disk, full history, each repo cloned once | yes: the only verb that goes online |
| `manifold ready <env> --to <destination>` | the environment, its destination, code repos with full history | ready or not, and exactly why | no |
| `manifold resolve <env>` | an environment’s index and the indexes it points at | the full manifest, on stdout | no |
| `manifold diff <env> --to <env>` | the source, and the destination it would land in | what the destination would receive: added, removed, updated | no |
| `manifold plan <env> --to <env>` | the intent: source, destination, mode, reason | a plan file: exactly what CD will do | no |
| `manifold explain <env> --to <env>` | the same pair, plus code repos | per moving service, the commits and ticket keys between the two versions | no |
| `manifold config` | the config files | the config with every default applied | no |
| `manifold version` |  | the binary’s version and the highest config version it reads | no |

`--workdir` is a persistent flag (or `MANIFOLD_WORKDIR`): where the clones are. It can go anywhere on the line; on a laptop it defaults to fetch’s cache.

On a laptop, fetch first, then the command:

```sh
manifold fetch payments-env3 payments-ci qa && manifold ready payments-env3 --to payments-ci
manifold fetch staging qa && manifold diff qa --to staging
manifold fetch qa && manifold resolve qa > qa.manifest.yaml
```

In Concourse, git resources clone with full history, so there is no fetch. The task sets `MANIFOLD_WORKDIR` once:

```sh
manifold ready payments-env3 --to payments-ci && promote   # a no stops the promotion
manifold resolve qa > out/manifest.yaml                    # hand CD the one full manifest
manifold diff qa --to staging > out/impact.txt             # the release manager's impact report
```

## Plan and explain

Diff is for looking; a plan is a thing you commit to. As with `terraform plan`, the intent goes in (source, destination, mode, reason) and the impact comes out as a plan file. A human approves that exact file, or an automated job takes it straight away, and CD applies it with nothing recomputed. Manifold never applies anything: it decides, and CD (or manif) acts.

```sh
manifold plan qa --to staging                                    # diff mode: only what changed
manifold plan qa --to staging --all --reason "rotated DB secret"  # every service
manifold plan qa --to staging --only checkout --reason "emergency fix"
manifold explain qa --to staging                                 # why each service moves
```

- **Modes:** diff is the default; `--all` lists every service, changed or not; `--only` and `--except` name a set. `--all`, `--only` and `--except` require `--reason`, which goes into the plan and into CD’s log; the diff is its own reason.
- **The plan pins what was approved.** If QA moves between approval and deploy, CD still deploys only the approved plan. This closes the staleness gap.
- **Two levels.** Diff and plan stop at the service: checkout moves from 7 to 9, invoicing is removed. Explain goes inside the service: the commits between the two versions and the ticket keys in their messages (a convention: every commit message carries its ticket key). Only explain needs the code repos.

**Compute once, carry it.** The plan file is the payload handed to CD. It holds what CD strictly needs (the services to deploy and the suites to run, from the team-owned test map) and an optional section with what plan time already computed: the diff, and explain’s commits and ticket keys per service. CD ignores what it does not use; the pipeline’s final steps (update work orders, post to Slack) read that section instead of computing it again. Because a plan is pinned to two exact index tags, its results never go stale, so they can also be cached.

The same plan serves three journeys; only the approval differs:

| Who | Runs | Approval |
| --- | --- | --- |
| Release manager | plan, then approves the plan file | a person |
| Scheduled job (for example, every morning QA’s latest to staging) | plan, then CD applies at once | none |
| SRE or DevOps engineer on a laptop | plan or diff as a dry run, to troubleshoot | nothing is deployed |

## Fetch

Fetch knows what, not how (the deep option of the two designed). Given environment names, it reads the config, clones each environment’s repo, reads its index, and follows the pointers to the repos they name, again through the config; for ready it also clones the services’ code repos. Always full history; no `--depth` flag. Deepening step by step (`git fetch --deepen`) is a later optimisation, only if full clones get slow.

- **Shells out to the git binary**, not a Go git library: full Git semantics, and whatever auth git already has. go-git’s auth and partial clones are patchy.
- **Auth:** the config names the environment variable holding the token (`token_env`). Manifold passes it to that one git process only, as an auth header through git’s config-by-environment (`GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0=http.extraHeader`, `GIT_CONFIG_VALUE_0=Authorization: Bearer <token>`). The token never goes in the clone URL, so it is not written to `.git/config`, not in error messages, not in `ps`. Manifold never prints its environment.
- **In pipelines, Concourse’s git resource does the cloning**: it keeps credentials in its own container and hands tasks a clean `.git/config`. Manifold’s fetch is mostly for laptops.
- On a laptop, fetch always pulls the latest; the cache is never trusted as it stands.

## The config: manifold.yaml

Every verb reads it: it turns names into places. Found by `--config`, else by walking up from the current folder, as git does; it lives at the root of the repo that holds the indexes, so in Concourse it arrives with that clone. The shared file is committed and reviewed, like the test map; a user file can only add local settings (such as the cache folder), never change sources.

```yaml
version: 1                 # the config format; bumped only on a breaking change
requires: ">= 1.4.3"      # the oldest manifold binary that understands this file

defaults:
  host: bitbucket.org
  workspace: acme
  token_env: BITBUCKET_TOKEN

sources:                   # one source = one Git repo of indexes
  manifests: { repo: manifests }

groups:                    # names used in index pointers; each names its source
  platform: { source: manifests }
  payments: { source: manifests }

environments:              # source, branch (default: the repo's default branch), index (default: index.yaml)
  payments-env3: { source: manifests, index: payments/env3.yaml }
  payments-ci:   { source: manifests, index: payments/ci.yaml }
  platform-ci:   { source: manifests, index: platform/ci.yaml }
  qa:            { source: manifests, index: qa.yaml }
  staging:       { source: manifests, index: staging.yaml }

platform_from: qa          # the environment whose certified platform tag ready checks against

services:                  # code repos; convention: the repo is named like the service, in the default workspace
  invoicing: { repo: invoicing-svc }
  billing:   { repo: billing, workspace: acme-old, token_env: OLD_BITBUCKET_TOKEN }
```

- **Layout is the repos’ choice, not the tool’s.** An environment can differ by branch or by index file; one repo for everything or one per group both work.
- **Defaults are manifold’s own rule**, applied in code after loading, not YAML anchors or merge keys. Any entry takes the same fields and fills the rest from `defaults`.
- **Services follow a convention**: only exceptions are listed, so 100 services may need three lines. If a repo is not found, manifold fails loudly; `manifold config` prints every applied default, so the hidden rules are visible.
- **Strict parsing:** unknown fields are rejected, so a typo like `toke_env` fails at once, with a hint to upgrade manifold if the key may be newer than the binary.
- **Versions:** `version` changes only on a breaking change (a renamed, removed or redefined key); a new optional key keeps version 1. The loader reads each old version into its own struct and converts it once to the current shape, so no other code knows about versions. `requires` names the oldest binary that understands the file: whoever adds a key bumps it in the same reviewed commit, and an older binary says plainly that it must be upgraded instead of failing on an unknown field. The binary’s own version (1.4.2, 1.4.3) moves independently of the config version.

## The manifests repo

One repo, one main branch, a folder per place (not a branch per environment, so places can be read side by side). Git is the storage: plain YAML, with review, approval, audit and history for free, so Pier needs no database.

```text
manifests/
  manifold.yaml
  CODEOWNERS                  # who may merge for each folder
  test-map.yaml               # service → test suites, team-approved
  ci/                         # sync points: they integrate, they do not run
    platform/index.yaml
    payments/index.yaml
  environments/               # places that run
    payments-env3/index.yaml  # a working index
    qa/intent.yaml
    qa/certified.yaml
    staging/intent.yaml
    staging/certified.yaml
  plans/
    2026-12-22-qa-to-staging.yaml
```

- **ci/** holds each CI’s index; CI keeps its name because it continuously integrates the environments of one domain (or the platform). On the command line it is still `payments-ci`.
- **A build environment** (payments-env3) has one working index, rewritten by its pipeline on every successful deploy.
- **A deploy-only environment** (QA, staging) has two files: `intent.yaml` (one pointer: what someone wants here) and `certified.yaml` (what last passed here).
- **plans/** holds approved plan files, never edited after merging.
- **Versions are Git tags on the manifests repo**, one file per CI plus a tag per version, prefixed by CI: `payments-ci/2026-12-21.env3`. Resolve reads the file at that tag. Service versions stay as tags in each service’s own repo; ready and explain look there.

**Who writes what.** Pipelines write CI indexes, working indexes and certified files, never people. People only write intent, through a pull request that also adds the plan file; merging it is the approval, and CODEOWNERS says who may merge for each folder (production needs a release manager, a domain’s CI its team). CD applies the merged plan and, on success, writes `certified.yaml`. The history of any place is `git log` on its folder.

## Dependencies between the commands

The arrows run one way. Diff depends on resolve; resolve never depends on diff.

- **resolve** is a pure core: index in, manifest out, from files on disk. It knows nothing about diffs, history or the network.
- **diff** has two layers: a core that compares two full manifests (two lists of service and version), and an entry point that takes two environments, resolves each one’s index, then calls the core. Built in the first iteration, unused until the release manager’s flow needs it.
- **ready** reads indexes and the services’ Git history; it may use resolve.
- **fetch** is the only verb that touches the network; nothing else calls it.

No valid case was found for resolve depending on diff. The two candidates both belong elsewhere: incremental resolving (re-expanding only what moved) is an optimisation not worth having, since expanding is a handful of small YAML files; stamping “what changed since QA’s last green” onto a manifest is a separate diff step run after resolve. If resolve ever seems to need diff, something is leaking into it.

## Promotion readiness

Green is not enough: an environment is ready only if it was green against the latest of where it is going. `manifold ready <env> --to <destination>` runs before every promotion, into a domain’s CI and into QA, and again right at the door, because the destination can move while tests run.

Ready checks two channels, the same two as the two sync flows:

1. **The platform channel, checked against QA** (`platform_from`), not against the destination. A domain’s CI index only records the platform its last promotion used, and can be stale: payments CI can say platform 15 while QA has certified 16. Ready compares the environment’s platform tag with QA’s certified one. Two small files, no Git history: cheap, so it runs first and fails fast.
2. **The app channel, checked against the destination’s index.** For each service there: if the environment runs the same version, it passes with no Git work. Only where the versions differ does ready check ancestry in that service’s code repo (`git merge-base --is-ancestor`): the destination’s version must be an ancestor of the environment’s. So an environment waking up after two days costs a few Git checks for the services its team touched, not one per service.

The platform channel has a **compatibility window**: how many platform versions behind QA is accepted. It starts at **zero (strict)**: the environment’s platform must equal QA’s certified tag, to build confidence in the system first. There are two windows, both zero to start: domains against QA’s platform, and the platform against QA’s domains. Each is one setting, read by ready and by the compatibility promise, so it can be relaxed in one place. They trade against each other: loosening the platform’s window lets it promote more often, which makes domains on a strict window sync more often. Tune them together from two numbers measured from day one: how often ready says no on the platform channel, and how many resyncs a promotion takes.

One version tags the image, the commit and the manifest line, which is what makes the app channel a pure Git question. It needs the services’ code repos with full history: on a shallow clone ready stops and says the history is missing, never guesses. When it says no, it names the service that is behind, and by what; its error message is the product.

Ready proves the environment is synced, not that the versions work together; that is the contract tests’ job.

Rules ready relies on: domains never call each other (anything shared lives in the platform); the test map (which services need which suites) is fixed, team-owned, changed only by approval, and kept in Git.

## Checked against A Philosophy of Software Design

The design was checked against John Ousterhout’s *A Philosophy of Software Design*.

| Principle | What it asks | Here |
| --- | --- | --- |
| Deep modules | a small interface hiding a lot | resolve (an environment in, a manifest out), ready (two names in, yes or no) and fetch (names in, repos on disk) each hide most of their work |
| Pull complexity downward | the module takes the hard part, not the caller | fetch works out which repos and how much history; no `--depth` flag |
| Define errors out of existence | design so the error cannot happen | fetch always gets full history; `requires` turns “unknown field” into “upgrade manifold” |
| Information leakage | one decision, one home | the compatibility window is one setting; config versions are known only to the loader |
| Make it obvious | hidden rules made visible | `manifold config` prints every applied default; ready names the exact service that is behind |
| Design it twice | two real options before choosing | done for the resolve/diff boundary and for fetch |

## Manifold and manif

manif ([CLI ergonomics](https://claude.ai/artifact/1hyfQBaAKNtC7fdXqrVBnQ)) is the deploy side: it moves a manifest between deploy-only environments. Manifold is the side before QA: it produces, checks and resolves indexes. They complement each other and meet at one point, the diff.

|  | Manifold | manif |
| --- | --- | --- |
| Where | build environments, domain CIs, into QA | QA onward: staging, UAT, prod |
| Verbs | fetch, resolve, diff, ready | promote, rollback, redeploy |
| Question it answers | is this ready, and what is the full manifest? | what gets deployed, and why? |
| Diff | computes it | consumes it: promote’s default mode deploys only what changed |

manif’s three deploy modes:

- **diff** (default for promote): only the components whose version changed since the target’s pinned manifest. Not all 100 services, and no Helm run bailing out on them.
- **all** (redeploy, rollback): every component, with `--reason`. Rollback is always all: a return to a known-good full state, never partial.
- **manual** (`--only`, `--except`): a named set, such as one urgent fix. A hotfix lane is urgent care; deploying one component now is the emergency.

Valid reasons to redeploy when no code changed: a rotated secret or credential; changed configuration or Helm values; an infrastructure change underneath (cluster or node upgrade, mesh or sidecar upgrade, certificate rotation); repairing drift after a manual change; rebuilding an environment; recovering a stuck or failed Helm release.

To take from manif into Manifold: the verb records the intent; `--only` and `--except` rather than include or exclude; `--reason`, required on edges that need it; validation that warns rather than fails when a flag has no effect.

Open: one diff core shared by both, as a Go package; whether the two stay separate CLIs or become one; and one syntax for source and target (`qa→stg` in manif, `--to` in Manifold). The names manif and Manifold are close enough to confuse.

## Future vision: two journeys

**The release manager (Pier).** A UI on top of Manifold, for exploring before deciding:

1. **Explore:** pick several environments side by side and see which services run where, at which versions (resolve on each).
2. **What if:** pick an intent, such as QA’s index from an hour ago onto staging, and see the plan: which services move, which are removed.
3. **Why:** for each moving service, the stories and bugs it carries (explain), so the release manager can check that everything promised to a client is in, without asking any team.
4. **Approve:** the plan file is pinned, and CD applies exactly that.

**The product owner.** Never opens Pier. They watch their work order (Jira or Linear) and it tells them where their change is, like a parcel tracker: “now in staging”. No one has to be asked.

This is one process, outside Manifold: after a successful deploy, the pipeline runs its terminal operations, any number of them, such as updating each work order the plan’s explain listed, or posting to Slack. Manifold’s part is only to make the list of tickets available.

## Later, not now

- Widen the compatibility window from zero once the system has earned confidence.
- Fetch deepening step by step instead of full clones, only if full clones get slow.
- Semantic versioning, so a tag itself says whether a change breaks.
- The release manager’s flow (intent, impact, approve) on top of diff: the release journey side episode. Approval must pin the exact index tag reviewed, never “whatever is in QA”. Manifold can back that UI: it would need a \`--output json\` flag on diff and ready, and perhaps a verb that maps changed services to test suites and tickets.
- The name Manifold is a working name.
