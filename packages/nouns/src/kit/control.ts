// Control: who or what decides.
import { C, Style, State, base, rect, text, label, line, group } from "./core.js";

// Gate: diamond marker + label beside it. Glyph = who decides (⚙ automated, 👤 human). Color = state.
export function gate(s: Style, who: "automated" | "human", state: State, name: string) {
  const c = C[state];
  const d = base("diamond", 0, 0, 48, 48, s, { strokeColor: c.stroke, backgroundColor: c.bg });
  return group([d, label(d, who === "human" ? "👤" : "⚙", 18, s), text(name, 58, 13, 18, s)]);
}

// Threshold bar: three zones (free / nudge / must). Works for skew windows, error budgets, SLOs.
export function thresholdBar(s: Style) {
  const zones: [string, State][] = [["0–2 behind · free", "passed"], ["3–5 · nudge", "pending"], ["6+ · must sync", "blocked"]];
  return group(zones.flatMap(([t, st], i) => {
    const b = rect(i * 170, 0, 170, 40, s, { strokeColor: C[st].stroke, backgroundColor: C[st].bg, roundness: null });
    return [b, label(b, t, 15, s)];
  }));
}

// Sandbox infra: what the pipeline creates for one PR. Routing rule always; DB and queues only when the change needs them.
export function sandboxInfra(s: Style, pr = "pr-482", db = true, queues = true) {
  const box = rect(0, 0, 270, 130, s, { strokeColor: C.neutral.stroke, backgroundColor: C.surface, strokeStyle: "dashed" });
  const row = (y: number, on: boolean, t: string) => text(`${on ? "☑" : "☐"} ${t}`, 16, y, 16, s, { strokeColor: on ? C.ink : C.muted });
  return group([box, text(`sandbox infra · ${pr}`, 16, 12, 17, s, { strokeColor: C.neutral.stroke }),
    row(46, true, "routing rule  (always)"), row(72, db, "PR DB  (if DDL)"), row(98, queues, "queues  (if events)")]);
}

// TTL: backup cleanup timer on anything ephemeral.
export function ttl(s: Style, str = "TTL 48h after last push") {
  const b = rect(0, 0, str.length * 8.4 + 44, 32, s, { strokeColor: C.pending.stroke, backgroundColor: C.warm.soft, strokeWidth: 1.5, strokeStyle: "dashed" });
  return [b, label(b, "⏳ " + str, 14, s)];
}

// ---------- Bespoke: drawn for one clip, kept here so it gets ids and states like any noun ----------

// Promotion window as a doorway: environments pass through it into CI while it's open.
// Open = doors swung out, a clock ring inside showing how much of the window is left.
// Closed = two door panels shut. Taller than an env card on purpose: it reads as THE gate.
export function promotionDoor(s: Style, state: "open" | "closed", name = "promotion window", note = "", left = 0.7) {
  const W = 96, H = 120;
  const ok = C.passed, shut = C.neutral;
  const els = [];
  if (state === "open") {
    els.push(rect(0, 0, W, H, s, { strokeColor: C.inkStrong, backgroundColor: ok.bg, strokeWidth: 2, roundness: null }));
    // the two doors, swung outward
    els.push(line(0, 0, [[0, 0], [-20, -10], [-20, H + 10], [0, H], [0, 0]], s, { strokeColor: ok.stroke, backgroundColor: ok.bg }));
    els.push(line(W, 0, [[0, 0], [20, -10], [20, H + 10], [0, H], [0, 0]], s, { strokeColor: ok.stroke, backgroundColor: ok.bg }));
    // clock ring: grey track + the part of the window that is left
    const cx = W / 2, cy = H / 2, r = 20;
    els.push(base("ellipse", cx - r, cy - r, 2 * r, 2 * r, s, { strokeColor: C.muted, strokeWidth: 1, backgroundColor: C.surface, fillStyle: "solid" }));
    const n = 24, f = Math.max(0.02, Math.min(1, left));
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const a = -Math.PI / 2 + (i / n) * f * 2 * Math.PI;
      return [r * Math.cos(a), r + r * Math.sin(a)];
    });
    els.push(line(cx, cy - r, pts, s, { strokeColor: ok.stroke, strokeWidth: 5, roughness: 0 }, true));
  } else {
    els.push(rect(0, 0, W, H, s, { strokeColor: C.inkStrong, backgroundColor: "transparent", strokeWidth: 2, roundness: null }));
    els.push(rect(3, 3, W / 2 - 4, H - 6, s, { strokeColor: shut.stroke, backgroundColor: shut.bg, roundness: null }));
    els.push(rect(W / 2 + 1, 3, W / 2 - 4, H - 6, s, { strokeColor: shut.stroke, backgroundColor: shut.bg, roundness: null }));
  }
  els.push(text(name, W + 34, H / 2 - 26, 18, s, { strokeColor: C.inkStrong }));
  const status = note || (state === "open" ? "open · 1h 05m left" : "closed · next window 15:00");
  els.push(text(status, W + 34, H / 2 + 2, 15, s, { strokeColor: state === "open" ? ok.stroke : C.muted }));
  return group(els);
}
