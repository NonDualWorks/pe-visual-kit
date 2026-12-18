---
theme: kolam
title: "Current state"
layout: cover
kicker: Episode 01 · current state
author: Phanidhar
addons:
  - "@nondualworks/slidev-addon-pe-clips"
ornaments:
  bottom-right: stack
routerMode: hash
---

# Current state

How we build, and how changes get into main

<!--
This is the current state of how we build software, and how a change gets into main.

It comes in four chapters. First, where we build: our feature environments. Second, how a change gets into main: the promotion window. Third, where that hurts today. And last, the question I'd like us to answer together in the meeting.

If you already know a chapter, skip ahead to the next one.
-->

---
layout: turn
marks:
  waiting: highlight
---

Teams have plenty of changes ready.

::twist::

Most of them are waiting.

<!--
Teams have plenty of changes ready.

[click]

Most of them are waiting.

[pause]

This episode is about why: where we build, how a change gets into main, and what that costs us today.
-->

---
layout: section
number: 1
---

# Where we build: feature environments

<!--
Chapter one: where we build.

Every feature gets its own environment, a feature environment. Some teams call these preview environments. Ours belong to a feature, not a single pull request, and they stay up while the feature is built, which is always. They can scale up and down, but with teams spread across regions, they're almost always on.

If you already know how we build, skip to chapter two.
-->

---
layout: concept
kicker: 01 · Where we build
items:
  - { label: "1", title: "Many features at once", text: "as many features as possible, developed in parallel" }
  - { label: "2", title: "Main always green", text: "so it is always releasable" }
marks:
  parallel: underline
  releasable: underline
---

# Build in parallel, keep main releasable

<!--
Everything in this setup serves two goals.

The first: as many features as possible, developed in parallel. That's why every feature gets its own environment.

The second: main is always green, so it is always releasable. That's continuous delivery: at any moment, what's on main could ship.

Keep both in mind. Everything that follows is a trade-off between them.
-->

---
layout: figure
kicker: 01 · Where we build
caption: "Nothing is built on the right; tagged manifests are deployed."
marks:
  only: circle
figure: /images/zones.svg
alt: "On the left, the build-and-deploy zone, a column of feature environments (f01, f03, f05, 46 more, f50) and a hotfix environment. On the right, the deploy-only zone: CI, then QA, then staging, performance and DB schema compatibility in parallel, then UAT and prod."
---

# Build and deploy in one place, deploy only in all the others

<!--
We build and deploy in one place, and only deploy in all the others.

On the left: where we build, and deploy what we build. Feature environments, one per feature, and almost always on. Plus one hotfix environment, kept in step with what's in staging.

On the right: CI, QA, then staging, performance and the DB schema compatibility check side by side, then UAT and production. Nothing gets built there. What arrives is a tagged manifest, a list of exactly which versions to run, and it gets deployed.

Remember this picture: it's the one that starts moving in chapter two. The rest of this episode is about the line between the two sides: how a change crosses from where we build into CI.
-->

---
layout: figure
kicker: 01 · Where we build
figure: /images/git-analogy.svg
alt: "On the left, Git, a branch feat-482 with two commits and a git push into main. On the right, our environments, feature environment f03 promoting into CI, where main lives."
caption: "A feature environment works like a branch, across many repos."
marks:
  unit of promotion: underline
---

# The unit of promotion is a whole environment

<!--
A feature environment works like a branch.

In Git, you work on a branch, and when it's ready you push it into main.

We do the same thing, one level up. A feature environment is a branch across many repos at once. When the feature is ready, the whole environment is promoted into CI, where main lives.

So the unit of promotion isn't a branch in one repo. It's the whole environment.

The moves are the same. What's different is the size of the unit. A Git rebase takes seconds. Ours redeploys a whole environment.
-->

---
layout: figure
kicker: 01 · Where we build
figure: /images/one-main.svg
alt: "The build-and-deploy column of feature environments (f01, f03, f05, 46 more, f50) beside the deploy-only zone, where main sits under CI. No lines yet: all of them share this one main."
caption: "Fifty environments, one origin, like every Git branch comes from origin/main."
---

# Every feature environment branches from one main

<!--
Now picture all of them.

Every feature environment branches from the same main, the way every Git branch comes from origin/main. Fifty environments, one origin.
-->

---
layout: figure
kicker: 01 · Where we build
figure: /images/main-moves.svg
alt: "The same picture. f01 is promoted into CI, where it is merged into main; dotted sync lines run from main back into f03, f05, f50 and 46 more, all redeploying."
caption: "By design: every environment gets continuous feedback from main."
---

# When main moves, every environment follows

<!--
When one feature lands, main moves. And when main moves, every other environment follows: it's synced to the new main and redeploys.

That's by design. We want continuous feedback: every team finds out now, not at the end, whether its work still fits with what everyone else has landed.
-->

---
layout: statement
marks:
  parallel: underline
  main: underline
  releasable: underline
---

# Many environments in parallel, one main that is always releasable.

<!--
So that's how we build. Many environments in parallel, and one main that is always releasable.

[pause]

Which leaves one question: with fifty environments all building at once, how does a change actually get into main? That's chapter two.
-->

---
layout: section
number: 2
---

# Getting into main: the promotion window

<!--
Chapter two: getting into main.

Fifty environments are building at once. Sooner or later, several of them are ready on the same day, and they all want to get into main. This chapter is about how they get in: the promotion window.
-->
---
layout: compare
kicker: 02 · Getting into main
leftLabel: three years ago
rightLabel: what we changed
---

# Three years ago, we fixed this once

::left::

- One environment promoted at a time
- Every feature environment a real full copy

::right::

- Promotion windows: environments promote as a batch
- Product lines: environments are no longer full copies

<!--
It wasn't always like this. Three years ago it was worse.

Only one environment could promote at a time, so everyone else waited. And every feature environment was a real full copy of the whole product.

So we made two changes. Promotion windows: instead of one at a time, environments promote together as a batch. And product lines: an environment no longer has to be a full copy of everything.

Both served us really well. But they've aged. Which is why we're here again.
-->
---
layout: concept
kicker: 02 · Getting into main
items:
  - { label: "conflict", title: "Many ready at once", text: "Many environments are ready together, and some touch the same repos" }
  - { label: "queue", title: "Someone has to decide", text: "Who goes into CI, and in what order" }
  - { label: "merge queue", title: "Our answer", text: "A merge queue, where the unit is a whole environment" }
---

# Many are ready, one main: who goes in?

<!--
On any given day, many environments are ready at the same time. And some of them touch the same repos, so they can conflict.

Something has to decide who goes into CI, and in what order.

You probably know the answer from Git hosting: a merge queue. Ours is the same idea, with one difference. The unit in our queue isn't a pull request. It's a whole environment.

That queue is the promotion window.
-->
---
clicks: 3
---

<!-- animated clip 01 from the "open" beat; clicks: open → queue → batch. The same picture as the stills in chapter 1, now moving. -->

<PeClip :clip="clip" :picture="picture" from="open" />

<script setup>
import * as clip from "pe-clip-01-promotion-windows"
import picture from "pe-clip-01-promotion-windows/picture?url"
</script>

<!--
Here's the same picture, now moving.

[click] The promotion window opens. It stays open for at least an hour and a half.

[click] Teams queue for it, first come, first served. f05 touches orders, just like f01, so it can't go in with this batch.

[click] f01 and f03 go in together, as one batch. CI runs the end-to-end tests, they pass, and the batch produces tagged manifest number eight.
-->

---
layout: concept
kicker: 02 · Getting into main
items:
  - { label: "≥ 1.5 h", title: "The window is open", text: "Long enough for teams across regions to get their environments in" }
  - { label: "~ 1.5 h", title: "CI runs on the batch", text: "The full suite, on everything that got in" }
  - { label: "8 rounds", title: "At most a day", text: "No limit on what a round carries; only a conflict keeps an environment out" }
marks:
  eight a day: highlight
---

# Three hours a round, eight a day

<!--
Here are the numbers behind the window.

A window stays open for at least an hour and a half. That gives the teams across regions time to get their environments in.

When it closes, CI runs on the whole batch. That takes about another hour and a half.

So one round, from window open to a green batch in main, is about three hours. Twenty-four hours, three hours a round: at most eight rounds a day.

There's no limit on what a round carries. Any number of environments can go in together, each touching as many services as it needs. The only thing that keeps an environment out is a conflict with one that signed up first.

So one environment that touches every service, and fifty environments that each touch a different one, are the same round: the same amount of change through the door.

[pause] Eight rounds a day is the ceiling, no matter how many environments are ready.
-->

---
layout: concept
kicker: 02 · Getting into main
items:
  - { label: "manifest", title: "Tagged on green", text: "Each green batch in main produces a tagged manifest" }
  - { label: "certified", title: "A person picks", text: "A release manager picks a certified manifest" }
  - { label: "deliberate", title: "Deployed on purpose", text: "It goes to the next environment when someone decides" }
---

# Every round leaves a tagged manifest

<!--
Every round ends with something we can ship. When the batch is green in main, it produces a manifest: the exact versions of everything in it, with a tag.

That's the continuous delivery part. Main is always releasable, and every round gives us a new candidate.

But nothing moves on by itself. A release manager picks a certified manifest and deploys it to the next environment, QA, staging, and on to prod. Deliberately, by a person.

[pause] Continuous delivery, deliberate deployment.
-->

---
layout: figure
kicker: 02 · Getting into main
figure: /images/hotfix-lane.svg
alt: "Feature environment f01 is promoted into CI through the promotion window, then on to QA, then performance, DB schema compatibility and staging in parallel, then UAT and prod. A hotfix environment, on staging's tag, is promoted to staging and backported into CI through the window."
caption: "A hotfix starts from staging's tag, lands in staging, and is backported to main through the window."
marks:
  own lane: underline
---

# Hotfixes have their own lane, through staging

<!--
One exception to the window: hotfixes.

A hotfix environment doesn't start from main. It's synced to the tag that's running in staging, so it fixes exactly what's on its way to customers.

It doesn't queue for the window. It's promoted straight to staging. From there it goes on the usual way: a release manager deploys it deliberately, through UAT to prod.

[pause] And the fix can't live only in that lane. Every hotfix is backported to main, and that backport goes through the promotion window like any feature. Otherwise the next release would undo it.
-->

---
layout: statement
kicker: 02 · Getting into main
marks:
  one tagged manifest: underline
---

# One window, one batch, one tagged manifest.

<!--
LANDING · end of chapter 2

So that's how changes get into main today. One window opens. The ready environments go in together as one batch. CI runs on it, and if it's green, we get one tagged manifest.

[pause] Then the next window opens. And that's where things get interesting.
-->

---
layout: section
number: 3
---

# When it goes wrong: one rollback, everyone waits

<!--
So far, the window works the way it was designed. Now let's look at what happens when a batch fails.

One rollback, and everyone waits.
-->

---
clicks: 4
---

<!-- animated clip 01 from the "rollback" beat; clicks: rollback → expand → resync → missed. -->

<PeClip :clip="clip" :picture="picture" from="rollback" />

<script setup>
import * as clip from "pe-clip-01-promotion-windows"
import picture from "pe-clip-01-promotion-windows/picture?url"
</script>

<!--
Now the same window, when it goes wrong.

[click] A test fails, and only in CI. The whole batch rolls back, every environment in it, and CI is down while it recovers.

[click] Let's go up close on f05, the one that waited. It holds only its own product line's services, and its own commits.

[click] Main has moved on since f05 last synced. So f05 pulls, replays its commits on top, and reruns its full suite.

[click] A flaky test, a rerun, and the door closes. The next window is about three hours away.
-->

---
layout: compare
kicker: 03 · When it goes wrong
leftLabel: "your feature environment"
rightLabel: "CI"
marks:
  isn't green: underline
---

# Green in your environment isn't green in CI

::left::

- Your data and your feature toggles
- The tests you choose to run
- Green here

::right::

- Shared data and CI's own toggles
- Every test, enforced for the first time
- One failure rolls back the whole batch

<!--
Here's the catch. A team gets everything green in their feature environment, joins the window, and their changes fail in CI.

Usually for one of two reasons, and neither is carelessness.

The first is drift. A feature environment has its own data and its own configuration. A feature toggle is switched on there, and nobody switched it on in CI. The tests pass honestly in one place and fail in the other.

The second is judgement. A team skips a test because it doesn't look related to the service they touched. Most of the time that's right. Sometimes it isn't.

[pause] Either way, CI is the first place every test runs against the same setup. So that's where we find out. And when one environment fails, the whole batch rolls back.
-->

---
layout: concept
kicker: 03 · When it goes wrong
items:
  - { label: "2×", title: "Tests run twice", text: "Careful teams test in their environment, then again in CI" }
  - { label: "flaky", title: "Flaky tests miss windows", text: "One flaky end-to-end test, and the environment waits for the next window" }
  - { label: "rollback", title: "The whole batch goes back", text: "One failing environment rolls back the batch: database clean-up, and CI is down meanwhile" }
marks:
  costs us time: underline
---

# Three ways the window costs us time

<!--
Here's what that costs.

First, tests run twice. The careful teams run the full suite in their own environment, then CI runs it all again. That's hours, every time.

Second, flaky tests. One flaky end-to-end test fails, and the environment misses the window. It waits three hours for the next one.

Third, the rollback. One environment fails in CI, and the whole batch goes back, everyone in it. The database has to be cleaned up, and CI is down while that happens.

[pause] One more thing, and it's the rare one: the drift between a feature environment and CI is almost always a feature toggle. That one is fixable.
-->

---
layout: concept
kicker: 03 · When it goes wrong
items:
  - { label: "more PRs", title: "AI-assisted development", text: "More changes, produced faster" }
  - { label: "8 rounds", title: "The same door", text: "Still eight rounds a day; rounds don't grow with the changes" }
  - { label: "conflicts", title: "More overlap", text: "More changes touch the same repos, so more environments miss the round" }
marks:
  all queue here: underline
---

# AI is raising the number of PRs, and they all queue here

<!--
So why talk about this now?

Because the number of PRs has gone up. With AI-assisted development, teams are producing more changes, and producing them faster.

But every one of those changes still goes through the same window, and the window hasn't grown: still three hours a round, eight rounds a day. The same as before we batched.

A round has no limit on how much it carries. What keeps an environment out is a conflict. And the more changes there are, the more of them touch the same repos, so the more environments miss the round and wait three hours for the next one.

[pause] More changes, same door, more collisions.
-->

---
layout: punch
---

# One door: one batch gets in, everyone else catches up.

<!--
LANDING · end of chapter 3 · the take-away

So here's where we are. One door. Each round, one batch gets in. Everyone else misses the train.

Some weren't ready in time. Others signed up for the window, but someone touching the same repo had signed up first.

[pause] Either way, they wait for the next window, and spend the time catching up with main instead of getting their changes to QA.
-->

---
layout: statement
kicker: 04 · The question
---

# How do we get changes to QA in smaller pieces, more often?

<!--
Chapter 4 · the question for the meeting.

Today, teams hold many changes in their feature environments and keep catching up, just to promote one batch.

So here's the question for our meeting. [pause] How do we get changes to QA in smaller pieces, more often?

That's what we'll work through together.
-->

---
layout: end
---

# One door. Let's open more.

<!--
That's where we are today. One door, and everyone queuing at it.

In the meeting, we'll look at a proposal for opening more doors. [pause] Thanks.
-->
