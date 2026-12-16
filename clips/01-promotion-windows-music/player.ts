// Turns the score (score.ts) into sound with Tone.js, and keeps it in step with the clip's master timeline.
// The clip never knows about the music: the player only watches master.time(), like the stage's controls do.
import * as Tone from "tone";
import { gsap } from "gsap";
import type { Note, Voice } from "./score";

type Instrument = { play: (n: Note, time: number) => void };

// The ensemble. Kept small and soft: a marimba-like pluck, a warm pad, a bass, a tick, a low hit, a bell.
export function ensemble(dest: Tone.InputNode): { voices: Record<Voice, Instrument>; ready: Promise<void> } {
  const reverb = new Tone.Reverb({ decay: 3.5, wet: 0.3 }).connect(dest);
  const marimba = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: "triangle" }, envelope: { attack: 0.002, decay: 0.35, sustain: 0, release: 0.2 }, volume: -10,
  }).connect(reverb);
  const pad = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: "fatsawtooth", count: 3, spread: 18 }, envelope: { attack: 1.2, decay: 0.5, sustain: 0.7, release: 2.5 }, volume: -24,
  }).connect(new Tone.Filter(900, "lowpass").connect(reverb));
  const bass = new Tone.MonoSynth({
    oscillator: { type: "sine" }, envelope: { attack: 0.02, decay: 0.3, sustain: 0.6, release: 0.6 }, volume: -12,
  }).connect(dest);
  const tick = new Tone.NoiseSynth({ noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.03, sustain: 0 }, volume: -28 })
    .connect(new Tone.Filter(6000, "highpass").connect(dest));
  const hit = new Tone.MembraneSynth({ octaves: 4, envelope: { attack: 0.001, decay: 0.9, sustain: 0 }, volume: -6 }).connect(reverb);
  const bell = new Tone.FMSynth({ harmonicity: 3, modulationIndex: 6, envelope: { attack: 0.005, decay: 1.2, sustain: 0, release: 1 }, volume: -12 })
    .connect(reverb);
  const voices: Record<Voice, Instrument> = {
    marimba: { play: (n, t) => marimba.triggerAttackRelease(n.notes, n.dur, t, n.vel) },
    pad: { play: (n, t) => pad.triggerAttackRelease(n.notes, n.dur, t, n.vel) },
    bass: { play: (n, t) => bass.triggerAttackRelease(n.notes as string, n.dur, t, n.vel) },
    tick: { play: (n, t) => tick.triggerAttackRelease(n.dur, t, n.vel) },
    hit: { play: (n, t) => hit.triggerAttackRelease(n.notes as string, n.dur, t, n.vel) },
    bell: { play: (n, t) => bell.triggerAttackRelease(n.notes as string, n.dur, t, n.vel) },
  };
  return { voices, ready: reverb.ready };   // the reverb builds its impulse asynchronously
}

// Puts every note on a transport at its time in seconds. Works for the live transport and for an offline render.
export function schedule(notes: Note[], voices: Record<Voice, Instrument>, transport: ReturnType<typeof Tone.getTransport>) {
  for (const n of notes) transport.schedule((time) => voices[n.voice].play(n, time), n.at);
}

// Live playback that follows the clip. The stage moves master by playing, by tweenTo (beat steps) and by
// scrubbing, so the player watches how master's time moves on each frame:
//   moving forward at normal speed → the transport runs, nudged back in step if it drifts
//   standing still → the transport pauses
//   a jump, or 0.5×/2× speed → silence, and the transport waits at the new time
export function follow(master: gsap.core.Timeline, notes: Note[]) {
  const transport = Tone.getTransport();
  schedule(notes, ensemble(Tone.getDestination()).voices, transport);
  let last = master.time();
  let lastAt = performance.now();
  let still = 0;
  gsap.ticker.add(() => {
    const now = performance.now();
    const t = master.time();
    const moved = t - last;
    const real = (now - lastAt) / 1000;
    last = t;
    lastAt = now;
    const running = transport.state === "started";
    if (moved > 0 && Math.abs(moved - real) < 0.06) {
      still = 0;
      if (!running) transport.start(undefined, t);
      else if (Math.abs(transport.seconds - t) > 0.12) transport.seconds = t;
    } else if (moved === 0) {
      if (running && ++still > 3) transport.pause();
    } else {
      if (running) transport.pause();
      transport.seconds = Math.max(0, t);
    }
  });
  return transport;
}

// The whole score rendered offline to an audio buffer (no speakers, no clicks): for previews and exports.
export async function renderScore(notes: Note[], seconds: number): Promise<Tone.ToneAudioBuffer> {
  return Tone.Offline(async ({ transport }) => {
    const { voices, ready } = ensemble(Tone.getDestination());
    await ready;
    schedule(notes, voices, transport);
    transport.start(0);
  }, seconds);
}
