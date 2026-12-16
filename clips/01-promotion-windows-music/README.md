# Clip 01 · promotion windows, scored

The same clip as `clips/01-promotion-windows` (same picture, same timeline), with music generated in code by [Tone.js](https://tonejs.github.io/). No audio files and nothing to license.

```bash
npm run clip:01:music      # from the repo root, then click "Sound off" once to turn sound on
```

| File | What it does |
|---|---|
| `score.ts` | The cue sheet (`CUES`: one entry per beat, with its tone and music in words) and `score()`, which turns the clip's beat labels into notes in seconds. No audio here. |
| `player.ts` | The ensemble (marimba-like pluck, pad, bass, tick, low hit, bell), `follow()` to keep the music in step with the master timeline, and `renderScore()` for an offline render. |
| `web.ts` | The web stage from `pe-verbs`, plus the sound button. |
| `score.test.ts` | The score's contract on the real timeline: a cue for every beat, the door theme rising then falling, the clock speeding up in the queue, silence before the rollback hit, one instrument up close. |

The music follows normal-speed play and beat steps (→, Space). Scrubbing and 0.5× or 2× are silent; the music picks up again from wherever the timeline is.

To change the music for a beat, edit its entry in `CUES`. The beat labels are the cue points, so retiming the clip moves the music with it.
