// Delivery: where built things are stored, and the automation that builds and ships them.
import { C, Style, El, rect, text, line, group, frame } from "./core.js";

// Registry: a shelf of stored versions. Title = the product (ECR, Artifactory), label = the repository.
export function registry(s: Style, vendor: string, repo: string): El[] {
  const w = 210, h = 92;
  const box = rect(0, 0, w, h, s, { strokeColor: C.inkStrong, backgroundColor: C.neutral.bg });
  const shelves = [0, 1, 2].map((i) => line(14, 50 + i * 13, [[0, 0], [w - 28, 0]], s, { strokeColor: C.muted, strokeWidth: 1 }));
  return group([box, text(vendor, 12, 8, 18, s, { strokeColor: C.inkStrong }), text(repo, 12, 30, 13, s, { strokeColor: C.muted }), ...shelves]);
}

// Container image: three offset layers and its name:tag.
export function image(s: Style, name: string): El[] {
  const layers = [0, 1, 2].map((i) =>
    rect(10 + i * 5, 12 + i * 5, 26, 20, s, { strokeColor: C.app.stroke, backgroundColor: i === 2 ? C.app.bg : C.surface, strokeWidth: 1 }));
  const box = rect(0, 0, 200, 56, s, { strokeColor: C.app.stroke, backgroundColor: C.surface });
  return group([box, ...layers, text(name, 56, 18, 15, s, { fontFamily: s.monoFamily })]);
}

// Package: a library artifact. kind = jar | wheel | npm | …, shown as a tag; label = name@version.
export function pkg(s: Style, kind: string, name: string): El[] {
  const box = rect(0, 0, 190, 56, s, { strokeColor: C.platform.stroke, backgroundColor: C.surface });
  const tag = rect(10, 10, 46, 20, s, { strokeColor: C.platform.stroke, backgroundColor: C.platform.bg, strokeWidth: 1 });
  return group([box, tag, text(kind, 16, 12, 13, s, { fontFamily: s.monoFamily, strokeColor: C.platform.stroke }), text(name, 64, 12, 14, s, { fontFamily: s.monoFamily }), text("package", 10, 34, 12, s, { strokeColor: C.muted })]);
}

// Automation platform: the tool itself (Concourse, Jenkins). Title = vendor, label = what it is used for.
export function platform(s: Style, vendor: string, purpose: string): El[] {
  const box = rect(0, 0, 200, 70, s, { strokeColor: C.inkStrong, backgroundColor: C.neutral.bg, roundness: null });
  return group([box, text(vendor, 14, 10, 20, s, { strokeColor: C.inkStrong }), text(purpose, 14, 40, 14, s, { strokeColor: C.muted })]);
}

// Frames for the containers in this family.
export const pipelineFrame = (s: Style, w: number, h: number, name: string) =>
  frame(s, w, h, `pipeline · ${name}`, { stroke: C.neutral.stroke, bg: C.surface });
export const boundaryFrame = (s: Style, w: number, h: number, title: string) =>
  frame(s, w, h, title, C.frame, { strokeStyle: "dashed" });
export const groupFrame = (s: Style, w: number, h: number, title: string, owner: "app" | "platform") =>
  frame(s, w, h, title, { stroke: C[owner].stroke, bg: "transparent" }, { strokeStyle: "dashed" });
