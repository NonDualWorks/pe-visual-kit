<!-- Exported 2026-12-17 from the Claude doc https://claude.ai/artifact/HbGm5CwzAPB7b2bVUh4EqN. This file is the copy in git; if the doc changes, re-export it. -->

# The release journey: from intent to certified (later clip)

Dec 12, 2026 · @Phanidhar Kandala

## Why this is its own clip

The release journey is how a release manager moves a manifest into an environment. Today every promotion deploys the whole product, 100 to 200 services. The proposal deploys only the services that changed, which makes promotion faster.

It stays out of clip 1 (how promotion windows work today) and clip 2 (decomposing environments). Mixing it into either confuses the audience. This doc is the shared reference for the journey, so later clips and the implementation start from it.

## Continuous delivery, deliberate deployment

The team practises continuous integration and continuous delivery, but not continuous deployment. Every certified manifest is releasable; deploying it to the next environment is a deliberate, human decision.

Dev teams push features into CI as fast as they can, so certified tags pile up in QA. A release manager picks one when the business is ready: partners lined up, a date agreed, sign-offs done. This is continuous delivery in its original sense, always releasable, with the deployment chosen rather than automatic.

The environment card shows this without words. "Certified #5 · deploying #8" means #6 and #7 were never deployed there: someone chose to skip them. That gap is a decision, not a delay.

The wider frame, deploy and release as two acts on independent axes, lives in [Shipping software: two acts, two axes](https://claude.ai/artifact/RJdxiz4STfJE6TuAhQnMHt). For this clip: the team is at continuous delivery with deliberate deployment, and the path runs through contract tests with partners, then feature toggles.

## The journey, step by step

The release manager states an intent and approves an impact. The automation only ever sees the diff.

1. **Intent.** The release manager picks a manifest tag and a destination environment, for example "the latest certified in QA, onto staging".
2. **Diff.** The differ compares that manifest with what the destination is running now, for example 15 of 200 services changed.
3. **Impact.** The impact has two parts: the services that will be deployed, and the test suites those changes call for. The tests are chosen at run time from a model of which services need which suites.
4. **Confirm.** The release manager reviews the impact and approves it.
5. **Hand-off.** Only the diff goes to the automation pipeline. The pipeline deploys it without knowing about the intent.
6. **Certify.** The selected tests run. When they pass, the release is certified in that environment and a certified manifest is written for it.

## Two manifests per environment: intent and certified

Each environment keeps two manifest files instead of a database: one for what is wanted, one for what is proven.

| File | Holds | Written when |
| --- | --- | --- |
| Intent manifest | a pointer: this environment should run manifest tag #N | the release manager states an intent |
| Certified manifest | the full manifest: every service and its version | the selected tests pass after a deploy |

Keeping them apart lets releases overlap safely. While a deployment into staging is still running, its intent has changed but its certified manifest has not. A release manager can promote staging's last certified manifest to production at once, without waiting for the staging deployment to finish.

Intent and certified are facets of an environment, not states of a manifest. A manifest stays plain: a tag and its services. You ask "what is intended here, and what is certified here?" of an environment. The same manifest can be certified in QA, deploying in staging and intended for production at once. On screen, an environment card shows both, for example "certified #5 · deploying #8"; when the deploy passes, #8 moves into the certified slot.

## Where each part runs

The work runs as automation. The release manager works in a UI built on top of it, which is what Pier is.

- **Differ:** an automation tool written in Go or Python (the language doesn't matter). It runs as a job on Concourse.
- **Deploy and tests:** the existing automation pipelines. They take the diff and the selected suites as input.
- **Release manager's surface:** a purpose-built UI (Pier). The release manager states an intent, sees the impact and approves it there, instead of working in pipeline tooling as today.

The proposal covers the what. This split is where the implementation starts once the proposal is accepted.

## Nouns the clip needs

Most of the cast already exists in the kit. These are proposed names, not built yet.

| Story element | Kit noun | Status |
| --- | --- | --- |
| Release manager | `People.ReleaseManager` | new category: People |
| Developer, cloud agent | `People.Developer`, `People.CloudAgent` | new; not in this clip, same category |
| Differ | `Control.Differ` | new |
| Impact: services to deploy plus tests to run | `Artifacts.Plan` | new |
| Intent manifest, certified manifest | `Artifacts.Manifest`, plain (tag + services); the environment points to it as intent and as certified | exists, plain; Places.Env has intent and certified tags |
| Destination environment | `Places.Env` | exists |
| Deploy and test pipelines | `Automation.Pipeline`, `Automation.Job` on `Automation.Platform.Concourse` | exist |
| Selected test suites | `Testing.Suite` | exists |
| The release manager's UI (Pier) | to decide | open question |

## Clip beats

The point should land in one picture: an intent goes in, a small plan comes out, and only 15 boxes light up instead of 200. These beats are a first draft.

1. **Today:** a promotion deploys all 200 services, and every box lights up.
2. **Intent:** the release manager picks manifest #N for staging in Pier.
3. **Diff:** the differ lays #N over staging's certified manifest, and 15 services stand out.
4. **Impact:** the plan appears, holding the 15 services and their test suites.
5. **Confirm:** the release manager approves the plan.
6. **Hand-off:** only the plan goes to the pipeline on Concourse, and only 15 boxes deploy.
7. **Certify:** the suites pass, and staging's certified manifest updates to #N.
8. **Overlap:** a later intent deploys into staging while production takes staging's last certified manifest without waiting.

## Open questions

- [ ] Remove the manifest's `released` state from the kit and give `Places.Env` intent and certified tags. Done in the kit on 12 Dec: Places.Env takes certified and intent.
- [ ] What is the impact called: plan, release plan, or something else?
- [ ] How does the UI (Pier) appear in a picture: a person at a screen, or its own noun?
- [ ] Where does the model of which services need which test suites live, and who keeps it current?
- [ ] A manifest schema with its own validation is planned. Is it a gate before the diff, or part of writing the intent?
