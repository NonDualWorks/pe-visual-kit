// The score for clip 01, generated in code. No audio here: this file only decides WHAT plays WHEN,
// as a list of notes in seconds on the clip's master timeline. player.ts turns that list into sound.
//
// Musical brief (from the director): an honest diagnosis, not a mockery. A process story with a clock in it,
// closer to a quiet heist than a drama. Minimal and pulse-driven, about 96 BPM, A minor.
//   - The door has a theme: two notes rising when it opens, the same two falling when it closes.
//   - A clock ticks under the queue and speeds up as the window runs out.
//   - Zoom sets the density: the full ensemble at the landscape, one instrument up close on f05.
//   - Rollback: silence, one low hit, then a sparse drone.
//   - The ending does not resolve: the proposal clip resolves it.

export type Voice = "marimba" | "pad" | "bass" | "tick" | "hit" | "bell";
export type Note = { at: number; voice: Voice; notes: string | string[]; dur: number; vel: number };
export type Span = { beat: string; start: number; end: number };

export const BPM = 96;
const Q = 60 / BPM;          // a quarter note in seconds
const E = Q / 2;             // an eighth note

// The cue sheet: one entry per beat label. `tone` and `music` are the brief in words (for people, and for
// a future music-director skill); `notes` writes the notes for that span of the timeline.
export type Cue = { tone: string; music: string; density: 0 | 1 | 2 | 3; notes: (s: Span) => Note[] };

export const CUES: Record<string, Cue> = {
  goals: {
    tone: "calm, setting the table", music: "a soft A minor pad, a marimba note every half bar", density: 1,
    notes: (s) => [pad(s.start, ["A2", "E3", "B3", "C4"], s.end - s.start, 0.25), ...every(s, 2 * Q, (t, i) => m(t, i % 2 ? "E4" : "A4", 0.3))],
  },
  familiar: {
    tone: "warm recognition: you know this", music: "the pulse starts: a four-note marimba ostinato in eighths", density: 2,
    notes: (s) => [pad(s.start, ["F2", "A3", "C4", "E4"], s.end - s.start, 0.22), ...ostinato(s, ["A4", "C5", "E5", "C5"], 0.32)],
  },
  landscape: {
    tone: "discovery and scale: the zoom out to fifty environments", music: "the full ensemble: ostinato, pad, a bass on the beat", density: 3,
    notes: (s) => [
      pad(s.start, ["A2", "E3", "G3", "B3", "C4"], s.end - s.start, 0.28),
      ...ostinato(s, ["A4", "C5", "E5", "G5", "E5", "C5"], 0.36),
      ...every(s, Q, (t, i) => ({ at: t, voice: "bass", notes: i % 4 === 3 ? "E2" : "A1", dur: Q * 0.9, vel: 0.45 })),
    ],
  },
  open: {
    tone: "anticipation: a clock starts", music: "the door theme rises (A4 → E5); a quiet tick on every beat", density: 2,
    notes: (s) => [
      ...doorOpens(s.start + 0.6),
      pad(s.start, ["A2", "E3", "B3", "D4"], s.end - s.start, 0.2),
      ...ostinato(s, ["A4", "C5", "E5", "C5"], 0.26),
      ...every({ ...s, start: s.start + 0.6 }, Q, (t) => tick(t, 0.25)),
    ],
  },
  queue: {
    tone: "rising tension: first come, first served", music: "the tick doubles to eighths; a soft thud when f05 is turned away", density: 2,
    notes: (s) => [
      pad(s.start, ["A2", "D3", "E3", "B3"], s.end - s.start, 0.22),
      ...ostinato(s, ["A4", "C5", "E5", "C5"], 0.3),
      ...every(s, E, (t) => tick(t, 0.22)),
      ...every(s, 2 * Q, (t) => ({ at: t, voice: "bass", notes: "A1", dur: Q, vel: 0.4 })),
      { at: s.start + 1.8, voice: "hit", notes: "G1", dur: 0.4, vel: 0.35 },
    ],
  },
  batch: {
    tone: "relief: the batch lands", music: "the tick stops; a C major chord; a falling marimba arpeggio as the commits land", density: 2,
    notes: (s) => [
      pad(s.start, ["C3", "E3", "G3", "C4"], s.end - s.start, 0.26),
      ...["G5", "E5", "C5", "G4"].map((n, i) => m(s.start + 0.9 + i * E, n, 0.38)),
      ...every({ ...s, start: s.start + 2.6 }, 2 * Q, (t) => m(t, "C5", 0.22)),
    ],
  },
  rollback: {
    tone: "the drop: the batch rolls back and CI is down", music: "silence, one low hit, then a low drone; one marimba note when CI comes back", density: 1,
    notes: (s) => [
      { at: s.start + 0.8, voice: "hit", notes: "C1", dur: 1.2, vel: 0.9 },
      { at: s.start + 1.0, voice: "bass", notes: "A1", dur: s.end - s.start - 1.0, vel: 0.3 },
      pad(s.start + 1.2, ["A2", "E3"], s.end - s.start - 1.2, 0.16),
      m(s.start + 2.6, "E5", 0.25),
    ],
  },
  expand: {
    tone: "intimate, up close on f05", music: "one instrument: the marimba alone, slower", density: 1,
    notes: (s) => every(s, Q, (t, i) => m(t, ["A4", "C5", "E5", "D5"][i % 4], 0.3)),
  },
  resync: {
    tone: "the grind: pull, replay, rerun", music: "a stuttering two-note figure (every fourth note dropped); the clock comes back, faint", density: 1,
    notes: (s) => [
      ...every(s, E, (t, i) => (i % 4 === 3 ? null : m(t, i % 2 ? "D5" : "E5", 0.28))),
      ...every(s, Q, (t) => tick(t, 0.15)),
    ],
  },
  missed: {
    tone: "flat on purpose: the door closes", music: "ticks speed up, the door theme falls (E5 → A4), silence, then a chord that does not resolve", density: 0,
    notes: (s) => [
      ...every({ ...s, end: s.start + 1.8 }, E / 2, (t) => tick(t, 0.2)),
      ...doorCloses(s.start + 1.8),
      pad(s.start + 2.8, ["F3", "A3", "B3", "E4"], s.end - s.start - 2.8 + 2, 0.24),   // Fmaj7#11: left hanging
    ],
  },
};

// The score: every beat's notes, in time order. `spans` comes from the clip's own labels (spansOf).
export function score(spans: Span[]): Note[] {
  return spans
    .flatMap((s) => {
      const cue = CUES[s.beat];
      if (!cue) throw new Error(`score: no cue for beat "${s.beat}"`);
      return cue.notes(s);
    })
    .sort((a, b) => a.at - b.at);
}

// Beat label → [start, end): each beat runs until the next label; the last one until the clip ends.
export function spansOf(labels: Record<string, number>, beats: string[], duration: number): Span[] {
  return beats.map((beat, i) => ({
    beat,
    start: labels[beat],
    end: i + 1 < beats.length ? labels[beats[i + 1]] : duration,
  }));
}

// ---------- small helpers ----------
const m = (at: number, note: string, vel: number): Note => ({ at, voice: "marimba", notes: note, dur: E, vel });
const pad = (at: number, notes: string[], dur: number, vel: number): Note => ({ at, voice: "pad", notes, dur: Math.max(0.5, dur), vel });
const tick = (at: number, vel: number): Note => ({ at, voice: "tick", notes: "C6", dur: 0.03, vel });
const doorOpens = (at: number): Note[] => [{ at, voice: "bell", notes: "A4", dur: 0.5, vel: 0.5 }, { at: at + 0.3, voice: "bell", notes: "E5", dur: 0.9, vel: 0.55 }];
const doorCloses = (at: number): Note[] => [{ at, voice: "bell", notes: "E5", dur: 0.5, vel: 0.55 }, { at: at + 0.3, voice: "bell", notes: "A4", dur: 1.4, vel: 0.5 }];

// A note every `step` seconds across the span; return null to leave a rest.
function every(s: Span, step: number, f: (t: number, i: number) => Note | null): Note[] {
  const out: Note[] = [];
  for (let i = 0, t = s.start; t < s.end - 1e-6; i++, t = s.start + i * step) {
    const n = f(t, i);
    if (n) out.push(n);
  }
  return out;
}
const ostinato = (s: Span, cycle: string[], vel: number) => every(s, E, (t, i) => m(t, cycle[i % cycle.length], vel));
