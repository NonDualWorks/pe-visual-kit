# @nondualworks/slidev-addon-pe-clips

The Slidev stage for pe-visual-kit clips: `<PeClip>` plays a clip on a slide, one beat per click.

```md
---
addons:
  - "@nondualworks/slidev-addon-pe-clips"
---

---
clicks: 10
---

<PeClip :clip="clip" :picture="picture" />

<script setup>
import * as clip from "pe-clip-01-promotion-windows"
import picture from "pe-clip-01-promotion-windows/picture?url"
</script>
```

Set `clicks` to the clip's number of beats. → plays the next beat, ← plays back; opening the slide
mid-way (or in the overview) jumps straight to that beat. The decks in the `pe-talks` repo use it (`talks/02-decomposing-environments` embeds two clips).

To play only part of a clip, add `from` with the beat to start at. The slide opens where that beat
begins, and each click plays one more beat. Set `clicks` to how many beats the slide plays:

```md
---
clicks: 3
---

<PeClip :clip="clip" :picture="picture" from="open" />
```
