// Network & mesh: how things are connected.
import { C, Style, rect, label } from "./core.js";

// Mesh boundary: translucent overlay. Make it bigger than the namespaces it covers, then "Send to back".
export function meshBoundary(s: Style) {
  const box = rect(0, 0, 840, 360, s, {
    strokeColor: C.mesh.stroke, backgroundColor: C.mesh.wash, fillStyle: s.meshFill,
    strokeStyle: "dotted", opacity: 45,
  });
  return [box, label(box, "mesh: istio", 20, s, "top-left")];
}

export function controlPlane(s: Style) {
  const box = rect(0, 0, 180, 70, s, { strokeColor: C.mesh.stroke, backgroundColor: C.mesh.light });
  return [box, label(box, "istiod\ncontrol plane", 16, s)];
}

// Routing rule: what the mesh does with the routing key. One per sandbox (or per service candidate).
export function routingRule(s: Style, key = "sandbox=pr-482", target = "a04′ (ns pr-482)") {
  const box = rect(0, 0, 250, 62, s, { strokeColor: C.mesh.stroke, backgroundColor: C.mesh.light, strokeStyle: "dashed" });
  return [box, label(box, `match ${key}\n→ ${target}`, 15, s, "center", { fontFamily: s.monoFamily })];
}

// Ingress gateway: where outside callers (e2e suites, real clients) enter the mesh.
export function ingressGateway(s: Style) {
  const box = rect(0, 0, 150, 80, s, { strokeColor: C.mesh.stroke, backgroundColor: C.mesh.bg });
  return [box, label(box, "istio\ningress gateway", 15, s)];
}

// Ambient mode. ztunnel: layer-4 proxy, one per node (DaemonSet). Draw it as a bar under the pods of a node.
export function ztunnel(s: Style, w = 420) {
  const box = rect(0, 0, w, 40, s, { strokeColor: C.neutral.stroke, backgroundColor: C.neutral.bg, strokeStyle: "dashed" });
  return [box, label(box, "ztunnel · L4 · per node", 15, s)];
}

// Waypoint: layer-7 proxy (Gateway API Gateway, class istio-waypoint). One per namespace by default.
export function waypoint(s: Style, ns = "baseline") {
  const box = rect(0, 0, 190, 70, s, { strokeColor: C.mesh.stroke, backgroundColor: C.mesh.light });
  return [box, label(box, `waypoint · L7\nns ${ns}`, 15, s)];
}

// HTTPRoute: one per PR in ambient mode, attached to the service it overrides.
export function httpRoute(s: Style, pr = "pr-482", svc = "a04") {
  const box = rect(0, 0, 270, 62, s, { strokeColor: C.app.stroke, backgroundColor: C.app.light, strokeStyle: "dashed" });
  return [box, label(box, `HTTPRoute ${pr} → ${svc}\nbaggage ~ sandbox=${pr}`, 14, s, "center", { fontFamily: s.monoFamily })];
}
