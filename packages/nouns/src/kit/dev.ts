// Dev: where changes are made and tried, by people and by agents.
import { C, Style, rect, text, group } from "./core.js";

// A developer laptop standing in for a service (Telepresence / mirrord): it receives that key's requests.
export function laptopAsService(s: Style, svc = "a04′", key = "sandbox=dev-phani") {
  const screen = rect(0, 0, 220, 120, s, { strokeColor: C.app.stroke, backgroundColor: C.surface, strokeStyle: "dashed" });
  const bar = rect(-16, 120, 252, 14, s, { strokeColor: C.inkStrong, backgroundColor: C.neutral.bg, roundness: null });
  return group([screen, bar, text("laptop · IDE + breakpoints", 14, 12, 14, s, { strokeColor: C.muted }),
    text(`runs ${svc}`, 14, 42, 20, s, { strokeColor: C.app.stroke }), text(key, 14, 82, 13, s, { fontFamily: s.monoFamily, strokeColor: C.app.stroke })]);
}

// A cloud coding agent: works in its own container, opens PRs, reads results.
export function cloudAgent(s: Style, name = "cloud agent") {
  const box = rect(0, 0, 200, 96, s, { strokeColor: C.inkStrong, backgroundColor: C.warm.soft });
  return group([box, text(`✦ ${name}`, 14, 12, 19, s), text("own container · no cluster", 14, 46, 13, s, { strokeColor: C.muted }),
    text("opens PRs, reads results", 14, 68, 13, s, { strokeColor: C.muted })]);
}
