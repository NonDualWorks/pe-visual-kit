---
theme: kolam
title: "The proposal"
layout: cover
kicker: Episode 02 · the proposal
author: Phanidhar
addons:
  - "@nondualworks/slidev-addon-pe-clips"
ornaments:
  bottom-right: stack
routerMode: hash
---

# The proposal

Standard environments, composable manifests

<!--
This is the proposal: standard environments, composable manifests.

Episode one showed the current state. Forty to fifty environments, one door into CI, and everyone catching up instead of promoting. This episode answers the question it ended on: how do we get changes to QA in smaller pieces, more often?

It comes in five chapters. A short recap of the one door. What it looks like with many small doors. How we get there. What it costs. And how we'll know it worked.
-->

---
layout: turn
---

One door.

::twist::

Let's open more.

<!--
One door.

[click]

Let's open more.

[pause]

That's where episode one ended. This one is about what more doors means, and what it takes to get there.
-->

---
layout: section
number: 1
---

# Before: one door

<!--
Chapter one: before. A short recap of where we are today.

If you watched episode one, you can skip ahead to chapter two.
-->

---
clicks: 0
---

<!-- clip 01 held where its "batch" beat starts (the end of "queue"): environments queued at the one door, f05 turned away. Chapter 2's clip 02 starts from this frame. -->

<PeClip :clip="clip" :picture="picture" from="batch" />

<script setup>
import * as clip from "pe-clip-01-promotion-windows"
import picture from "pe-clip-01-promotion-windows/picture?url"
</script>

<!--
Here's the picture from episode one.

Forty to fifty environments, and one door into CI: the promotion window. Every environment that's ready queues at it. First come, first served, and a conflict turns an environment away until the next round.

As long as there's no conflict, they all go through together, as a batch. But everybody is competing against everyone else, for the same door.
-->

---
layout: concept
kicker: 01 · Before
items:
  - { label: "1", title: "Catching up", text: "teams keep syncing and rerunning instead of promoting" }
  - { label: "2", title: "Tests run twice", text: "once in the feature environment, again in CI" }
  - { label: "3", title: "One failure, whole batch", text: "a CI-only failure rolls back every environment in the batch, and CI is down while it recovers" }
---

# What one door costs

<!--
One door costs us three things.

First, catching up. Teams have changes ready, but they spend their time syncing and rerunning, just to stay current, instead of promoting.

Second, tests run twice. A careful team runs everything in its feature environment, and then CI runs it all again.

Third, one failure takes the whole batch with it. If a test fails only in CI, every environment in that batch rolls back, and CI is down while it recovers.
-->

---
layout: statement
---

# Everyone waits on everyone, for one door.

<!--
LANDING · end of chapter 1

So that's where we are. Forty to fifty environments, one door, and everyone waits on everyone at it.

And the waiting is real, with or without a conflict.

With a conflict, it's a prioritisation problem. Only one of them can go, and someone says: my change matters more, it carries what the client is waiting on.

Without a conflict, they can all ride the same train, as long as they don't change the same repo. But they share one departure time, so it's a waiting problem. A team that's almost ready asks: can you hold off fifteen minutes? And the teams already on board say: we've waited an hour and a half. It's not fair. Not even five more minutes.

[pause]

Chapter two: what it looks like with many small doors.
-->

---
layout: section
number: 2
---

# After: many small doors

<!--
Chapter two: after. What it looks like when the one door becomes many small ones.

No mechanics yet. That's chapter three. First, the picture.
-->

---
clicks: 1
---

<!-- clip 02 from its "doors" beat: the one door and the shared CI fade; a small door appears for each CI. Still for reference: public/images/clip02-after.svg -->

<PeClip :clip="clip" :picture="picture" from="doors" />

<script setup>
import * as clip from "pe-clip-02-composable-manifests"
import picture from "pe-clip-02-composable-manifests/picture?url"
</script>

<!--
Here's the same landscape, with one door and one shared CI.

[click] The one big door is gone. Instead, each CI has its own small door. Platform has one, payments has one. Catalog has a single environment, so it needs no door at all.

Each door is still a promotion window. But at the payments door, three environments compete, not fifty. At the platform door, two.

[pause]

And on the right, nothing changed. QA, staging, UAT, prod, exactly as today.
-->

---
layout: figure
kicker: 02 · After
figure: /images/flow-today.svg
alt: "Today: six environments, platform, payments and catalog alike, all compete for one door."
caption: "today · one door, six compete"
---

# Flow, not batches

<!-- picture: stills/flow-today.yaml (npm run stills). Animation later: the one door splits into the channel doors. -->

<!--
Think of it as water.

Today, everything pours into one funnel. Six environments, one door. The neck is narrow, so the water backs up and waits.
-->

---
layout: figure
kicker: 02 · After
figure: /images/flow-tomorrow.svg
alt: "Tomorrow: platform has a door for two, payments a door for three, and catalog needs none."
caption: "tomorrow · a door per domain"
---

# Flow, not batches

<!-- picture: stills/flow-tomorrow.yaml (npm run stills). -->

<!--
Tomorrow, it runs in many channels, side by side, like the lanes in the picture. A door for platform, a door for payments. Catalog needs none.

Each one carries a little, all the time.

The flow never stops. That's the point: continuous, not in batches.
-->

---
layout: default
kicker: 02 · After
---

# Compete with a few, not with everyone

- Each environment competes only with the few in its own domain
- A smaller queue means a shorter wait at each door
- Changes reach QA in smaller pieces, more often

<!--
Inside a domain, the flow is the one you know. Only one environment promotes into the domain's CI at a time, and the others rebase and queue again.

What changes is how many you compete with. A few, in your own domain. Not everyone.

So the wait at each door is shorter, and changes reach QA in smaller pieces, more often.
-->

---
layout: punch
---

# Fewer competitors at each door.

<!--
LANDING · end of chapter 2

Fewer competitors at each door.

[pause]

Chapter three: how we get there.
-->

---
layout: section
number: 3
---

# How we get there

<!--
Chapter three: how we get there.

Two moves. First we standardise the environments, so green means the same thing everywhere. Then we compose: split the services into groups, give each group its own small door, and put the pieces back together before QA.
-->

---
layout: compare
kicker: 03 · How we get there
leftLabel: today
rightLabel: tomorrow
---

# Green means merge

::left::

- Each team chooses which tests run, and which services and platform its environment syncs
- The enforcement layer is the shared CI
- Careful teams run everything twice

::right::

- Ready-made, pre-configured environments, running the same standard tests
- The enforcement moves left, into the environment
- Green means ready to merge; tests run once

<!--
First, standardise.

Today each team chooses which tests run in its feature environment. The real enforcement is the shared CI, which nobody can touch. So careful teams run everything twice.

Tomorrow environments are ready-made and pre-configured: teams no longer choose which services and platform they sync, or which tests run. Every environment runs the same standard set, from one team-owned test map. That's what we mean by standard environments, and it comes with a clearer definition of a product. The enforcement moves left, into the environment itself. When it's green, it's ready to merge. Tests run once.
-->

---
layout: concept
kicker: 03 · How we get there
items:
  - { label: "1", title: "Platform", text: "the services every domain depends on" }
  - { label: "2", title: "Application", text: "split into domains of services that change together" }
  - { label: "3", title: "Domains don't call each other", text: "anything shared lives in the platform" }
---

# Platform and application, then domains

<!--
Then we split the services.

Platform services on one side, application services on the other. That already matches how our teams are organised.

Then the application services split into domains: services that change together, like payments or catalog.

One rule makes it work: domains don't call each other. Anything shared lives in the platform.
-->

---
layout: concept
kicker: 03 · How we get there
items:
  - { label: "several", title: "Environments share one", text: "a small CI and its own window" }
  - { label: "one", title: "Environment alone", text: "no CI and no window needed" }
  - { label: "inside", title: "The same flow", text: "one promotes at a time; the others rebase, against a few" }
---

# A small CI only where environments share one

<!--
Where several environments in a group share one CI, that CI is a synchronisation point. So it keeps a promotion window, a small one.

A group with only one environment needs neither.

And before anything goes through a door, a readiness check confirms it's green against the latest of where it's going. Not just green.
-->

---
layout: compare
kicker: 03 · How we get there
leftLabel: within a domain
rightLabel: across domains
---

# Two sync flows

::left::

- Environments sync from their domain's CI
- As today, against a few

::right::

- Every domain syncs the platform from QA
- To the platform version QA last certified

<!--
Decomposing gives us two sync flows.

Within a domain, environments sync from their domain's CI, as they do today.

Across domains, every domain syncs the platform from QA: the version QA last certified. Otherwise each domain would certify against a different platform, and they'd only meet, for the first time, in QA.
-->

---
layout: statement
---

# The shared CI goes away

<!--
And the one shared CI, a full environment, is no longer needed. It goes away.

The first place the whole product comes together is QA.
-->

---
clicks: 1
---

<!-- clip 02 from its "resolve" beat: each CI's index appears, and Manifold resolves them into one manifest for QA -->

<PeClip :clip="clip" :picture="picture" from="resolve" />

<script setup>
import * as clip from "pe-clip-02-composable-manifests"
import picture from "pe-clip-02-composable-manifests/picture?url"
</script>

<!--
[click] Each CI keeps a small index: its own services and versions, and which platform it was certified with.

Before QA, a small tool we're calling Manifold resolves those indexes into one full manifest.

So QA, and everything after it, still receives one manifest, with one tag.
-->

---
layout: statement
---

# CD never notices

<!--
CD never notices. It still receives a manifest, a tag and a release, exactly as today.

Rollback in QA works as today too.
-->

---
layout: statement
---

# More doors, one release.

<!--
LANDING · end of chapter 3

More doors, one release.

[pause]

Chapter four: what it costs.
-->

---
layout: section
number: 4
---

# The cost

<!--
Chapter four: the cost. Every proposal has one, and this one has a clear one.
-->

---
layout: default
kicker: 04 · The cost
---

# QA meets the full manifest first

- Tests that passed in an environment are trusted, not rerun
- The whole product is first tested together in QA
- A deliberate trade: changes reach QA faster

<!--
Decomposing buys speed, but it moves the first full test of the whole product later.

Tests that passed in an environment are trusted. They aren't rerun in the group's CI. So QA is the first place the full manifest is tested end to end.

That's a deliberate trade. Changes reach QA faster, and QA becomes the first place the whole thing is certified.
-->

---
layout: default
kicker: 04 · The cost
---

# A leak is caught later, in a QA everyone shares

- If a green environment wasn't really reliable, the feedback arrives in QA
- QA is shared by everyone, so a red QA affects everyone
- That's why standard tests come first

<!--
And here's the risk. If a green environment wasn't really reliable, we find out late, in QA.

And QA is shared by everyone. So a red QA isn't one team's problem.

That's why the standard tests come first. Green has to mean the same thing everywhere before we take the shared CI away.
-->

---
layout: default
kicker: 04 · The cost
---

# When QA goes red

- Find the piece first: the platform, a domain, or a dependency between domains
- Bisect the manifest: put one piece back to its last certified version, rerun
- Then: hold the changed piece back for a round (default) · send the domains back · go ahead

<!--
When QA goes red, don't assume who broke it. It could be the new platform, a gap in a domain's readiness, or a dependency nobody knew about.

The good news: the manifest is now made of pieces, so we can bisect it. Compare with QA's last green manifest, put one piece back to its last certified version, and rerun.

Once we know, the default is to hold that piece back for a round. Rollback itself works as today.
-->

---
layout: default
kicker: 04 · The cost
---

# Next: winning the confidence back early

- One baseline, called over the mesh, instead of a platform copy in every environment
- PR sandboxes test each change against that baseline, before it merges
- QA becomes a confirmation, not the first surprise

<!--
Winning that confidence back early is where the series goes next.

First, in the next episode, domains stop copying the platform. They call one baseline over the mesh: its own environment, running QA's certified manifest, so QA isn't crowded.

Then PR sandboxes test each change against that same baseline, before it merges. Namespaces per change come and go; the baseline stays. Contract tests guard the line between the platform and the domains.

Then QA becomes a confirmation, not the first surprise.
-->

---
layout: turn
---

We trade a check at the door

::twist::

for a check in QA.

<!--
LANDING · end of chapter 4

We trade a check at the door

[click]

for a check in QA.

[pause]

Chapter five: how we'll know it worked.
-->

---
layout: section
number: 5
---

# Success criteria

<!--
Chapter five: success criteria.

A proposal is only as good as how we'll prove it. So here's what we'll measure.
-->

---
layout: compare
kicker: 05 · Success criteria
leftLabel: milestone 1
rightLabel: milestone 2
---

# Two milestones, each paying off

::left::

- Green means merge; the shared CI goes
- Tests run once, not twice

::right::

- Domains, each with its own small CI
- The wait drops

<!--
We get there in two milestones, and each one pays off on its own.

Milestone one: green means merge, and the shared CI goes away. Tests run once, not twice. Environments still queue to merge, so the wait barely changes. It's small, but it's on the road, not a detour.

Milestone two: the domains, each with its own small CI. That's where the wait drops.
-->

---
layout: compare
kicker: 05 · Success criteria
leftLabel: today
rightLabel: tomorrow
---

# How we will know it worked

::left::

- Worst-case wait: about three hours a missed round, more after a conflict
- Test runs per change: two
- One CI failure rolls back: the whole batch

::right::

- Worst-case wait: measured against today's baseline
- Test runs per change: one
- One failure rolls back: one domain, or the platform

<!--
Here's how we'll know.

Today, a change that misses a round waits about three hours, more after a conflict. Tomorrow, we measure it against that baseline.

Test runs per change go from two to one. And one failure rolls back one domain, or the platform, not the whole batch.

We'll also watch two numbers from day one: how often readiness says no on the platform, and how many resyncs a promotion takes. If those climb, teams are chasing, and we tune.
-->

---
layout: statement
---

# Shall we start with milestone one?

<!--
So here's the question for the meeting.

Shall we start with milestone one: standard tests, green means merge, and the shared CI goes away?
-->

---
layout: end
---

# Fewer competitors at each door. Small changes, flowing.

<!--
Fewer competitors at each door, so less waiting, and small changes flowing all the time.

The proposal itself is written up, with all the detail. Thanks.
-->
