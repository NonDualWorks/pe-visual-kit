// The catalogue: every part a scene can use, by its dotted id (Category.Type.Subtype).
// It wraps the kit's components with parameters, so one part covers several library items
// (Workloads.Service draws p01, a04, a04′, with or without envoy).
// `npm run catalog` writes CATALOG.md from this file, so the docs agents read can never drift.

import * as k from "../kit/index.js";

export type Opts = Record<string, any>;
export type Part = {
  id: string;
  about: string;
  /** containers are drawn around their children and sized by the layout */
  container?: boolean;
  /** option name → allowed values or description; the default comes first */
  options?: Record<string, string>;
  /** default label when the scene gives none */
  label?: string;
  /** leaf parts: draw at the origin */
  build?: (s: k.Style, label: string, o: Opts) => k.El[];
  /** container parts: draw the frame at the size the layout chose */
  frame?: (s: k.Style, w: number, h: number, label: string, o: Opts) => k.El[];
  /** smallest size of an empty container */
  min?: [number, number];
};

// Replace a component's main (first) text, keeping a bound label centred in its box.
export function relabel(els: k.El[], str: string | undefined): k.El[] {
  if (str === undefined) return els;
  const t = els.find((e) => e.type === "text");
  if (!t) return els;
  t.text = t.originalText = str;
  t.width = Math.max(...str.split("\n").map((l) => l.length)) * t.fontSize * 0.6;
  t.height = str.split("\n").length * t.fontSize * (t.lineHeight ?? 1.25);
  const box = els.find((e) => e.id === t.containerId);
  if (box && t.textAlign === "center") {
    t.x = box.x + (box.width - t.width) / 2;
    t.y = box.y + (box.height - t.height) / 2;
  }
  return els;
}

const owner = (o: Opts): k.Owner => (o.owner === "platform" ? "platform" : "app");
const yes = (v: unknown) => v === true || v === "true" || v === "yes";

export const PARTS: Part[] = [
  // ---------- Places: where things run (containers nest: region › cluster › namespace) ----------
  {
    id: "Places.AWS.Region", container: true, label: "us-east-1", min: [420, 260],
    about: "An AWS region. Label: the region code (us-east-1). Holds clusters, data stores and other regional things.",
    frame: (s, w, h, l) => k.frame(s, w, h, `AWS · ${l}`, k.C.frame),
  },
  {
    id: "Places.EKS.Cluster", container: true, label: "eks-dev", min: [360, 220],
    about: "An EKS cluster. Label: the cluster name. Holds namespaces, a mesh boundary, or workloads directly.",
    frame: (s, w, h, l) => k.frame(s, w, h, `EKS · ${l}`, { stroke: k.C.inkStrong, bg: "transparent" }),
  },
  {
    id: "Places.K8s.Namespace", container: true, label: "baseline", min: [300, 180],
    options: { variant: "baseline | sandbox (dashed: ephemeral, e.g. one per PR)" },
    about: "A Kubernetes namespace. Label: the namespace name. Holds workloads and in-cluster data.",
    frame: (s, w, h, l, o) =>
      k.frame(s, w, h, `ns: ${l}`, { stroke: k.C.neutral.stroke, bg: k.C.surface }, o.variant === "sandbox" ? { strokeStyle: "dashed" } : {}),
  },
  {
    id: "Network.Mesh.Boundary", container: true, label: "istio", min: [360, 200],
    about: "The service-mesh boundary: a see-through hatched area around everything in the mesh. Label: the mesh (istio).",
    frame: (s, w, h, l) => {
      const box = k.rect(0, 0, w, h, s, {
        strokeColor: k.C.mesh.stroke, backgroundColor: k.C.mesh.wash, fillStyle: s.meshFill, strokeStyle: "dotted", opacity: 45,
      });
      return [box, k.label(box, `mesh: ${l}`, 20, s, "top-left")];
    },
  },

  // ---------- Places: environments ----------
  {
    id: "Places.Env.Card", label: "f03",
    options: { kind: "one line, e.g. feature env · app", contents: "one line, default 50 svcs + DB", status: "one line", owner: "app | platform | shared" },
    about: "An environment as a card: name, kind, contents, status. Stroke colour = owner.",
    build: (s, l, o) => k.envCard(s, {
      name: l, kind: o.kind ?? "environment", contents: o.contents, status: o.status ?? "",
      owner: o.owner === "platform" || o.owner === "app" ? o.owner : undefined,
    }),
  },

  // ---------- Workloads ----------
  {
    id: "Workloads.Service", label: "a04",
    options: { owner: "app | platform", envoy: "false | true (sidecar tab)", ephemeral: "false | true (dashed: a PR version)" },
    about: "One service. Label: its name. Colour = owner.",
    build: (s, l, o) => yes(o.envoy) ? k.serviceWithSidecar(s, owner(o), l, yes(o.ephemeral)) : k.service(s, owner(o), l, yes(o.ephemeral)),
  },
  {
    id: "Workloads.Service.Stack", label: "+47 services",
    options: { owner: "app | platform" },
    about: "Many services shown as a stack. Label: how many, e.g. +47 services.",
    build: (s, l, o) => relabel(k.serviceStack(s, owner(o)), l),
  },

  // ---------- Data ----------
  {
    id: "Data.RDS.Aurora", label: "RDS Aurora",
    about: "A relational database (RDS Aurora). Label: name and engine, two lines allowed.",
    build: (s, l) => k.database(s, l, false),
  },
  {
    id: "Data.RDS.AuroraServerless", label: "Aurora Serverless",
    about: "A short-lived database (Aurora Serverless), dashed. Label: name and engine.",
    build: (s, l) => k.database(s, l, true),
  },
  {
    id: "Data.SNS.Topic", label: "orders",
    about: "An SNS topic. Label: the topic name.",
    build: (s, l) => relabel(k.snsTopic(s, l), `SNS topic\n${l}`),
  },
  {
    id: "Data.SQS.Queue", label: "orders",
    options: { filter: "one line, e.g. filter: no sandbox", ephemeral: "false | true" },
    about: "An SQS queue. Label: the queue name.",
    build: (s, l, o) => k.sqsQueue(s, l, o.filter ?? "", yes(o.ephemeral)),
  },
  {
    id: "Data.Messages.Topic", label: "orders",
    options: { ephemeral: "false | true" },
    about: "A message log or stream topic (Kafka-style). Label: the topic name.",
    build: (s, l, o) => k.messageLog(s, l, yes(o.ephemeral)),
  },

  // ---------- Network ----------
  {
    id: "Network.Istio.ControlPlane", label: "istiod\ncontrol plane",
    about: "The istio control plane (istiod).",
    build: (s, l) => relabel(k.controlPlane(s), l),
  },
  {
    id: "Network.Istio.IngressGateway", label: "istio\ningress gateway",
    about: "Where outside callers enter the mesh.",
    build: (s, l) => relabel(k.ingressGateway(s), l),
  },
  {
    id: "Network.Istio.RoutingRule", label: "sandbox=pr-482",
    options: { target: "where matching traffic goes, e.g. a04′ (ns pr-482)" },
    about: "A routing rule. Label: the match key.",
    build: (s, l, o) => k.routingRule(s, l, o.target ?? "a04′ (ns pr-482)"),
  },
  {
    id: "Network.Ambient.Waypoint", label: "baseline",
    about: "An ambient-mode waypoint (L7 proxy) for a namespace. Label: the namespace.",
    build: (s, l) => k.waypoint(s, l),
  },
  {
    id: "Network.Ambient.Ztunnel", label: "ztunnel · L4 · per node",
    about: "Ambient-mode ztunnel, a bar under the pods of a node.",
    build: (s, l) => relabel(k.ztunnel(s), l),
  },

  // ---------- Dev ----------
  {
    id: "Dev.Laptop.Service", label: "a04′",
    options: { key: "routing key, e.g. sandbox=dev-phani" },
    about: "A developer's laptop running one service as part of the environment (inner loop).",
    build: (s, l, o) => k.laptopAsService(s, l, o.key ?? "sandbox=dev-phani"),
  },
  {
    id: "Dev.Agent.Cloud", label: "cloud agent",
    about: "A coding agent running in the cloud.",
    build: (s, l) => k.cloudAgent(s, l),
  },

  // ---------- Delivery ----------
  {
    id: "Artifacts.Release.Tag", label: "product/v5.3.0",
    about: "A tagged, immutable release. Label: the tag.",
    build: (s, l) => relabel(k.release(s), `🔒 ${l}`),
  },
  {
    id: "Flow.CD.System", label: "CD\nJenkins / Concourse",
    about: "The CD system that deploys releases.",
    build: (s, l) => relabel(k.cdSystem(s), l),
  },
  {
    id: "CI.Concourse.Job", label: "deploy a04′",
    options: { state: "succeeded | pending | started | failed" },
    about: "A Concourse job box, in Concourse's own colours. Label: the job name.",
    build: (s, l, o) => k.job(s, l, (["pending", "started", "succeeded", "failed"].includes(o.state) ? o.state : "succeeded") as k.JobState),
  },

  // ---------- Control and testing ----------
  {
    id: "Control.Gate", label: "must be current",
    options: { who: "automated | human", state: "pending | passed | blocked" },
    about: "A gate that must pass before something moves on. Label: the rule.",
    build: (s, l, o) => k.gate(s, o.who === "human" ? "human" : "automated", (["passed", "blocked"].includes(o.state) ? o.state : "pending") as k.State, l),
  },
  {
    id: "Control.TTL", label: "TTL 48h after last push",
    about: "A time-to-live note on something ephemeral.",
    build: (s, l) => k.ttl(s, l),
  },
  {
    id: "Testing.Suite", label: "T01",
    options: { kind: "contract | api | e2e …", e2e: "false | true (dashed: runs outside the cluster)" },
    about: "A test suite as a hexagon. Label: its id.",
    build: (s, l, o) => k.testSuite(s, l, o.kind ?? "api", yes(o.e2e)),
  },
  {
    id: "Annotations.Badge", label: "v2.4.3",
    options: { tone: "neutral | ok | warn" },
    about: "A small badge with a short note.",
    build: (s, l, o) => k.badge(s, (["ok", "warn"].includes(o.tone) ? o.tone : "neutral") as "neutral" | "ok" | "warn", l),
  },
  {
    id: "Annotations.Step", label: "1",
    about: "A numbered step marker. Label: the number.",
    build: (s, l) => k.step(s, Number(l) || 1),
  },

  // ---------- Fallback ----------
  {
    id: "Generic.Box", label: "?",
    about: "Stand-in for something the kit doesn't have yet. Always reported as a missing piece.",
    build: (s, l) => {
      const box = k.rect(0, 0, Math.max(160, l.length * 9 + 40), 64, s, { strokeColor: k.C.neutral.stroke, backgroundColor: k.C.neutral.light, strokeStyle: "dashed" });
      return [box, k.label(box, l, 16, s)];
    },
  },
];

export const LINK_KINDS: Record<string, k.FlowKind> = {
  request: "request",
  "request-tagged": "requestTagged",
  deploy: "deploy",
  promote: "promote",
  "sync-forced": "syncForced",
  "sync-pull": "syncPull",
  "back-merge": "backMerge",
  push: "push",
};

export const partById = (id: string) => PARTS.find((p) => p.id === id);
