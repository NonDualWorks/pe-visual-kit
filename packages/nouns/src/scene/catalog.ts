// The catalogue: every part a scene can use, by its dotted id: Category.Type[.Flavour] (see LANGUAGE.md, "Naming nouns").
// It wraps the kit's components with parameters, so one part covers several library items
// (Workloads.Service draws p01, a04, a04′, with or without envoy).
// `npm run catalog` writes CATALOG.md from this file, so the docs agents read can never drift.

import * as k from "../kit/index.js";
import { manifest as drawManifest } from "../kit/artifacts.js";
import { text as drawText, C as colors } from "../kit/core.js";

export type Opts = Record<string, any>;
export type Part = {
  id: string;
  about: string;
  /** containers are drawn around their children and sized by the layout (a function: depends on the view) */
  container?: boolean | ((o: Opts) => boolean);
  /** option name → allowed values or description; the default comes first */
  options?: Record<string, string>;
  /** default label when the scene gives none */
  label?: string;
  /** leaf parts: draw at the origin */
  build?: (s: k.Style, label: string, o: Opts) => k.El[];
  /** container parts: draw the frame at the size the layout chose */
  frame?: (s: k.Style, w: number, h: number, label: string, o: Opts) => k.El[];
  /** smallest size of an empty container (a function: depends on an option, e.g. a compact lane) */
  min?: [number, number] | ((o: Opts) => [number, number]);
  /** inner padding [x, top, bottom] when it differs from the default (a function: depends on an option) */
  pad?: [number, number, number] | ((o: Opts, label: string) => [number, number, number] | undefined);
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
    id: "Places.Region.AWS", container: true, label: "us-east-1", min: [420, 260],
    about: "An AWS region. Label: the region code (us-east-1). Holds clusters, data stores and other regional things.",
    frame: (s, w, h, l) => k.frame(s, w, h, `AWS · ${l}`, k.C.frame),
  },
  {
    id: "Places.Cluster.EKS", container: true, label: "eks-dev", min: [360, 220],
    about: "An EKS cluster. Label: the cluster name. Holds namespaces, a mesh boundary, or workloads directly.",
    frame: (s, w, h, l) => k.frame(s, w, h, `EKS · ${l}`, { stroke: k.C.inkStrong, bg: "transparent" }),
  },
  {
    id: "Places.Namespace", container: true, label: "baseline", min: [300, 180],
    options: { variant: "baseline | sandbox (dashed: ephemeral, e.g. one per PR)" },
    about: "A Kubernetes namespace. Label: the namespace name. Holds workloads and in-cluster data.",
    frame: (s, w, h, l, o) =>
      k.frame(s, w, h, `ns: ${l}`, { stroke: k.C.neutral.stroke, bg: k.C.surface }, o.variant === "sandbox" ? { strokeStyle: "dashed" } : {}),
  },
  {
    id: "Places.Boundary.AWS", container: true, label: "AWS", min: [460, 280],
    about: "The widest place: an AWS account or organisation. Holds regions, registries and anything else that runs in AWS.",
    frame: (s, w, h, l) => k.boundaryFrame(s, w, h, l),
  },
  {
    id: "Places.Boundary.DataCenter", container: true, label: "data centre", min: [460, 280],
    about: "The widest place on premises: a data centre. Holds clusters, registries and other on-prem things.",
    frame: (s, w, h, l) => k.boundaryFrame(s, w, h, l),
  },
  {
    id: "Places.Registry.ECR", label: "orders",
    about: "Amazon ECR, a container registry. Label: the repository. What it holds is up to the scene.",
    build: (s, l) => k.registry(s, "ECR", l),
  },
  {
    id: "Places.Registry.Artifactory", label: "libs-release",
    about: "JFrog Artifactory: packages, and images too. Label: the repository. What it holds is up to the scene.",
    build: (s, l) => k.registry(s, "Artifactory", l),
  },
  {
    id: "Network.Mesh", container: true, label: "istio", min: [360, 200],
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
    id: "Places.Env", label: "f03",
    options: { view: "full | compact (name + tags only, for overviews)", certified: "the last manifest tag deployed and passed here, e.g. #5", intent: "the manifest tag on its way in, e.g. #8 (shown as deploying #8)", tag: "a free line instead of the two tags, e.g. orders, payments (compact view)", kind: "one line, e.g. feature env · app", contents: "one line, default 50 svcs + DB", status: "one line", owner: "app | platform | shared" },
    about: "An environment as a card: name, kind, contents, status. Stroke colour = owner. Intent and certified are facets of the env, not states of a manifest: promotion reads the certified tag. view: compact shows only the name and tags.",
    build: (s, l, o) => o.view === "compact"
      ? k.envCompact(s, { name: l, tag: o.tag ?? o.status, certified: o.certified, intent: o.intent, owner: o.owner === "platform" || o.owner === "app" ? o.owner : undefined })
      : k.envCard(s, {
      name: l, kind: o.kind ?? "environment", contents: o.contents, status: o.status ?? (o.certified || o.intent ? k.envTagLines(o).join(" · ") : ""),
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
    id: "Workloads.Group", label: "+47 services",
    container: (o) => o.view === "expanded",
    options: { view: "collapsed (a stack, label = how many) | expanded (a frame holding its services)", owner: "app | platform" },
    about: "A group of services that moves and changes as a whole (platform services, a domain's app services). Collapsed: a stack labelled with a count. Expanded: holds Workloads.Service parts.",
    build: (s, l, o) => relabel(k.serviceStack(s, owner(o)), l),
    frame: (s, w, h, l, o) => k.groupFrame(s, w, h, l, owner(o)),
    min: [260, 150],
  },

  // ---------- Data ----------
  {
    id: "Data.Database.Aurora", label: "RDS Aurora",
    about: "A relational database (RDS Aurora). Label: name and engine, two lines allowed.",
    build: (s, l) => k.database(s, l, false),
  },
  {
    id: "Data.Database.AuroraServerless", label: "Aurora Serverless",
    about: "A short-lived database (Aurora Serverless), dashed. Label: name and engine.",
    build: (s, l) => k.database(s, l, true),
  },
  {
    id: "Data.Topic.SNS", label: "orders",
    about: "An SNS topic. Label: the topic name.",
    build: (s, l) => relabel(k.snsTopic(s, l), `SNS topic\n${l}`),
  },
  {
    id: "Data.Queue.SQS", label: "orders",
    options: { filter: "one line, e.g. filter: no sandbox", ephemeral: "false | true" },
    about: "An SQS queue. Label: the queue name.",
    build: (s, l, o) => k.sqsQueue(s, l, o.filter ?? "", yes(o.ephemeral)),
  },
  {
    id: "Data.Topic", label: "orders",
    options: { ephemeral: "false | true" },
    about: "A message log or stream topic (Kafka-style). Label: the topic name.",
    build: (s, l, o) => k.messageLog(s, l, yes(o.ephemeral)),
  },

  // ---------- Network ----------
  {
    id: "Network.ControlPlane.Istio", label: "istiod\ncontrol plane",
    about: "The istio control plane (istiod).",
    build: (s, l) => relabel(k.controlPlane(s), l),
  },
  {
    id: "Network.Gateway.Istio", label: "istio\ningress gateway",
    about: "Where outside callers enter the mesh.",
    build: (s, l) => relabel(k.ingressGateway(s), l),
  },
  {
    id: "Network.RoutingRule.Istio", label: "sandbox=pr-482",
    options: { target: "where matching traffic goes, e.g. a04′ (ns pr-482)" },
    about: "A routing rule. Label: the match key.",
    build: (s, l, o) => k.routingRule(s, l, o.target ?? "a04′ (ns pr-482)"),
  },
  {
    id: "Network.Waypoint", label: "baseline",
    about: "An ambient-mode waypoint (L7 proxy) for a namespace. Label: the namespace.",
    build: (s, l) => k.waypoint(s, l),
  },
  {
    id: "Network.Ztunnel", label: "ztunnel · L4 · per node",
    about: "Ambient-mode ztunnel, a bar under the pods of a node.",
    build: (s, l) => relabel(k.ztunnel(s), l),
  },

  // ---------- Dev ----------
  {
    id: "Dev.Laptop", label: "a04′",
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
    id: "Artifacts.Manifest", label: "manifest · #7",
    options: { lines: "comma-separated component lines, e.g. orders: 4.2.0, catalog: 3.1.0", owner: "app | platform (colour), default neutral", state: "produced | rolled-back (dashed)" },
    about: "A manifest: a document with a folded corner, a header and component lines. Label: name · tag. Plain: where it is intended or certified is shown on the environment (Places.Env certified / intent), never on the manifest.",
    build: (s, l, o) => drawManifest(s, {
      title: l,
      lines: String(o.lines ?? "").split(",").map((x: string) => x.trim()).filter(Boolean),
      color: o.owner === "platform" ? colors.platform : o.owner === "app" ? colors.app : colors.neutral,
      dashed: o.state === "rolled-back",
    }),
  },
  {
    id: "Artifacts.Image", label: "orders:4.2.0",
    about: "A container image. Label: name:tag. The same image in two registries is two copies with the same label.",
    build: (s, l) => k.image(s, l),
  },
  {
    id: "Artifacts.Package", label: "ledger-client@2.5.1",
    options: { kind: "jar | wheel | npm | … (shown as a tag)" },
    about: "A library package, built and pushed to a registry, never deployed. Label: name@version.",
    build: (s, l, o) => k.pkg(s, o.kind ?? "jar", l),
  },

  // ---------- Automation: the tools that build and ship (CI and CD are roles a pipeline plays, not types) ----------
  {
    id: "Automation.Platform", label: "CD",
    options: { vendor: "the tool's name when there's no flavour, e.g. Jenkins" },
    about: "An automation platform (the tool itself). Label: what it's used for. Prefer a flavour: Automation.Platform.Concourse.",
    build: (s, l, o) => k.platform(s, o.vendor ?? "automation", l),
  },
  {
    id: "Automation.Platform.Concourse", label: "CI",
    about: "Concourse, the tool. Label: what it's used for (CI, CD). Holds pipelines in a scene.",
    build: (s, l) => k.platform(s, "Concourse", l),
  },
  {
    id: "Automation.Platform.Jenkins", label: "CD",
    about: "Jenkins, the tool. Label: what it's used for.",
    build: (s, l) => k.platform(s, "Jenkins", l),
  },
  {
    id: "Automation.Pipeline", container: true, label: "orders", min: [300, 140],
    options: { kind: "ci | cd (a role, shown in the title)" },
    about: "A pipeline: jobs and resources. Which tool runs it comes from the platform it sits in (or a flavour).",
    frame: (s, w, h, l, o) => k.pipelineFrame(s, w, h, o.kind ? `${o.kind} · ${l}` : l),
  },
  {
    id: "Automation.Resource", label: "git: orders",
    about: "A pipeline resource: an input or output (a git repo, an image, a timer), drawn as a Concourse resource.",
    build: (s, l) => k.resource(s, l),
  },
  {
    id: "Automation.Job", label: "deploy a04′",
    options: { state: "succeeded | pending | started | failed" },
    about: "A pipeline job, drawn as a Concourse job box. Label: the job name.",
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


  // ---------- Git: lanes and commits (the verbs branch / commit / merge move these) ----------
  {
    id: "Git.Main", container: true, label: "main", min: (o) => (o.view === "compact" ? [200, 56] : [420, 120]),
    pad: (o) => (o.view === "compact" ? [16, 26, 14] : undefined),
    options: { view: "full | compact (a short lane with its name close above, e.g. beside an environment card)" },
    about: "The main line, drawn as a lane. Holds Git.Commit parts in a row along it. Label: the branch name.",
    frame: (s, w, h, l, o) => (o.view === "compact" ? k.laneShort(s, w, l, "main") : k.lane(s, w, l, "main")),
  },
  {
    id: "Git.Branch", container: true, label: "f01", min: (o) => (o.view === "compact" ? [200, 56] : [420, 120]),
    pad: (o) => (o.view === "compact" ? [16, 26, 14] : undefined),
    options: { view: "full | compact (a short lane with its name close above, e.g. beside an environment card)" },
    about: "A feature branch, drawn as a lane. Holds Git.Commit parts in a row along it. Label: the branch name.",
    frame: (s, w, h, l, o) => (o.view === "compact" ? k.laneShort(s, w, l, "branch") : k.lane(s, w, l, "branch")),
  },
  {
    id: "Git.Commit", label: "",
    options: { kind: "normal | fix | merge" },
    about: "One commit, a dot on a lane. Give it an id (c1, c2…) so a verb can pop it in.",
    build: (s, _l, o) => k.commit(s, (["fix", "merge"].includes(o.kind) ? o.kind : "normal") as "normal" | "fix" | "merge"),
  },


  // ---------- Bespoke: drawn for one clip; graduates to a real category if it repeats ----------
  {
    id: "Bespoke.Door", label: "door",
    options: { state: "open | closed", note: "one line, e.g. open · 1h 05m left", left: "0–1, how much of the open time is left (clock ring), default 0.7" },
    about: "A doorway things pass through while it is open. Open: doors swung out and a clock ring of time left. Closed: doors shut. Label: what the door is in the story (e.g. promotion window).",
    build: (s, l, o) => k.promotionDoor(s, o.state === "closed" ? "closed" : "open", l, o.note ?? "", o.left ? Number(o.left) : 0.7),
  },


  // ---------- Layout: invisible helpers that arrange parts; they draw at most a header ----------
  {
    id: "Layout.Column", container: true, label: "", min: [0, 0],
    pad: (_o, l) => (l.length ? undefined : [0, 0, 0]),   // no label at all: no room reserved, so rows of a card and its lane stay tight (" " still reserves a header)
    about: "Stacks its parts in a column with no frame. Label (optional): a small header above the column. One per pipeline stage; the scene runs columns left to right.",
    options: { header: "normal | strong (a larger, darker header)", zone: "none | tint (a soft band behind the column) | divider (a dashed line on its right edge)" },
    frame: (s, w, h, l, o) => [
      ...(o.zone === "tint" ? [k.rect(-20, -8, w + 40, h + 16, s, { strokeColor: "transparent", backgroundColor: colors.neutral.bg, fillStyle: "solid", roughness: 0, roundness: { type: 3 } })] : []),
      ...(o.zone === "divider" ? [k.line(w + 24, 0, [[0, 0], [0, h]], s, { strokeColor: colors.muted, strokeStyle: "dashed", strokeWidth: 1.5 })] : []),
      drawText(l || " ", 0, o.header === "strong" ? 10 : 16, o.header === "strong" ? 22 : 16, s, { strokeColor: o.header === "strong" ? colors.inkStrong : colors.muted }),
    ],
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
