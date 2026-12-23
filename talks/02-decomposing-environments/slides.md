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
layout: figure
kicker: 02 · After
caption: "TODO caption"
figure: /images/TODO-clip-02-doors.svg
alt: "TODO: clip 02, beats recap to smaller doors; the one door splits into smaller doors on the same scene."
---

# One door becomes many

<!--
TODO: speaker notes
-->

---
layout: concept
kicker: 02 · After
---

# TODO: one big hole, many small holes

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 02 · After
---

# Compete with a few, not with everyone

- TODO

<!--
TODO: speaker notes
-->

---
layout: punch
---

# Fewer competitors at each door.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 3
---

# How we get there

<!--
TODO: speaker notes
-->

---
layout: compare
kicker: 03 · How we get there
leftLabel: today
rightLabel: tomorrow
---

# Green means merge

::left::

- TODO

::right::

- TODO

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · How we get there
caption: "TODO caption"
figure: /images/TODO-split.svg
alt: "TODO: clip 02 split beat."
---

# Platform and application, then domains

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · How we get there
caption: "TODO caption"
figure: /images/TODO-no-copies.svg
alt: "TODO: clip 02 no-copies beat; application environments call the shared platform over the mesh."
---

# TODO (confirm): no more full copies

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · How we get there
caption: "TODO caption"
figure: /images/TODO-small-cis.svg
alt: "TODO: clip 02 smaller-doors beat."
---

# A small CI only where environments share one

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 03 · How we get there
caption: "TODO caption"
figure: /images/TODO-two-syncs.svg
alt: "TODO: clip 02 two-sync-flows beat. Within a domain, environments sync from the domain's CI. Across domains, every domain syncs the platform's last certified tag from QA."
---

# Two sync flows

<!--
TODO: speaker notes
-->

---
layout: statement
---

# The shared CI goes away

<!--
TODO: speaker notes. A full environment is no longer needed.
-->

---
layout: figure
kicker: 03 · How we get there
caption: "TODO caption"
figure: /images/TODO-manifests.svg
alt: "TODO: clip 02 many-manifests beat."
---

# Many manifests, one release

<!--
TODO: speaker notes
-->

---
layout: statement
---

# CD never notices

<!--
TODO: speaker notes
-->

---
layout: statement
---

# More doors, one release.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 4
---

# The cost

<!--
TODO: speaker notes
-->

---
layout: figure
kicker: 04 · The cost
caption: "TODO caption"
figure: /images/TODO-cost.svg
alt: "TODO: clip 02 cost beat."
---

# QA meets the full manifest first

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 04 · The cost
---

# A leak is caught later, in a QA everyone shares

- TODO

<!--
TODO: speaker notes
-->

---
layout: default
kicker: 04 · The cost
---

# When QA goes red

- Find the piece first: platform, a domain, or a dependency between domains
- Bisect the manifest: put one piece back to its last certified version, rerun
- Then: hold the changed piece back for a round (default) · send the domains back · go ahead

<!--
TODO: speaker notes. Rollback, data included, works as today.
-->

---
layout: default
kicker: 04 · The cost
---

# Next: winning the confidence back early

- TODO

<!--
TODO: speaker notes
-->

---
layout: turn
---

We trade a check at the door

::twist::

for a check in QA.

<!--
LANDING · TODO: speaker notes
-->

---
layout: section
number: 5
---

# Success criteria

<!--
TODO: speaker notes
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
TODO: speaker notes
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

- Worst-case wait: TODO
- Test runs per change: one
- One CI failure rolls back: one group

<!--
TODO: speaker notes
-->

---
layout: statement
---

# TODO: the question for the meeting

<!--
TODO: speaker notes
-->

---
layout: end
---

# Fewer competitors at each door. Small changes, flowing.

<!--
TODO: speaker notes
-->
