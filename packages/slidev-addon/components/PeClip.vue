<!--
  <PeClip>: the Slidev stage. Plays a clip on a slide, one beat per click (→ / space / click),
  and back again (←). Entering the slide mid-way jumps straight to that beat.

    ---
    clicks: 10            # one per beat of the clip
    ---
    <PeClip :clip="clip" :picture="picture" />

    <script setup>
    import * as clip from "pe-clip-01-promotion-windows"
    import picture from "pe-clip-01-promotion-windows/picture?url"
    </script>

  To play only part of a clip, name the beat to start from. The slide opens where that beat
  begins, and each click plays one more beat from there. Set `clicks` to the beats you want:

    ---
    clicks: 3             # open → queue → batch
    ---
    <PeClip :clip="clip" :picture="picture" from="open" />

  It only drives the clip's master timeline; it never reaches into the clip.
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useSlideContext } from "@slidev/client";
import { loadPicture, checkClip, playBeat, beatEnd, type Clip, type ClipResult } from "@nondualworks/pe-verbs";

const props = defineProps<{ clip: Clip; picture: string; from?: string }>();
const stage = ref<HTMLElement>();
const captions = ref<HTMLElement>();
const { $clicks } = useSlideContext();
let result: ClipResult | null = null;
let offset = 0;   // beats skipped before `from`: click n plays the clip's beat offset + n

// Slidev mounts slides ahead of time, hidden. A hidden SVG measures as zero (getBBox), and the
// clip's focus and framing are worked out from those measurements, so a clip built then shows nothing.
// Wait until the stage is actually on screen with a size before building.
function whenVisible(el: HTMLElement): Promise<void> {
  if (el.offsetWidth > 0 && el.offsetHeight > 0) return Promise.resolve();
  return new Promise((done) => {
    const watcher = new ResizeObserver(() => {
      if (el.offsetWidth > 0 && el.offsetHeight > 0) { watcher.disconnect(); done(); }
    });
    watcher.observe(el);
  });
}

onMounted(async () => {
  const svg = await loadPicture(props.picture, stage.value!);
  await whenVisible(stage.value!);
  result = props.clip.build(svg, { captions: captions.value });
  checkClip(result);
  if (props.from) {
    offset = result.beats.indexOf(props.from);
    if (offset < 0) throw new Error(`PeClip: no beat "${props.from}"; the beats are ${result.beats.join(", ")}`);
  }
  result.master.seek(beatEnd(result, offset + $clicks.value));     // no animation when arriving mid-way
});
watch($clicks, (n) => { if (result) playBeat(result, offset + n); });
onBeforeUnmount(() => result?.master.kill());
</script>

<template>
  <div class="pe-clip">
    <div ref="stage" class="pe-clip-picture" />
    <div ref="captions" class="pe-clip-captions" />
  </div>
</template>

<style>
.pe-clip { position: absolute; inset: 0; }
.pe-clip-picture { position: absolute; inset: 0; }
.pe-clip-picture svg { width: 100%; height: 100%; display: block; }
/* Dark mode: the same treatment kolam gives still figures, so dark ink turns light and the stills and clips match. */
html.dark .pe-clip-picture svg { filter: invert(0.9) hue-rotate(180deg); }
.pe-clip-captions { position: absolute; left: 0; right: 0; bottom: 5%; display: grid; justify-items: center; pointer-events: none; }
.pe-clip-captions .caption { grid-area: 1 / 1; max-width: 80%; padding: .4em .9em; border-radius: 8px;
  background: rgba(43, 38, 32, .88); color: #fbf8f2; font-size: 1.1rem; text-align: center; }
</style>
