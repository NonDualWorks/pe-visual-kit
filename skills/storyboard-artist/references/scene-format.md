# Scene description format

YAML (JSON also works). No coordinates, ever: the kit lays everything out.

```yaml
title: Multi-region EKS, active-active     # for people; not drawn
layout: row                                # top-level parts side by side (default) or column
nodes:
  - id: east                               # your name for it; links refer to it
    is: Places.AWS.Region                  # a catalogue id
    label: us-east-1                       # the text on it (each part has a default)
    layout: column                         # how its children are arranged: row (default) | column
    contains:                              # containers only (📦 in CATALOG.md)
      - id: east-eks
        is: Places.EKS.Cluster
        label: eks-east
        contains:
          - { id: east-checkout, is: Workloads.Service, label: checkout, owner: app, envoy: true }
      - { id: east-db, is: Data.RDS.Aurora, label: "orders DB\nAurora (writer)" }
  - { id: dns, is: Network.AWS.Route53, label: Route 53 }     # not in the kit: placeholder, reported
links:
  - { from: dns, to: east-checkout, kind: request, label: null }   # label: null hides the caption
  - { from: east-db, to: west-db, kind: sync-pull, label: replication }
```

## Rules

- **`is`** must be a catalogue id, or a proposed id for something missing (it becomes a placeholder).
- **Options** (`owner`, `envoy`, `variant`, `state`…) go next to `is`, as listed in `CATALOG.md`. Unknown options are ignored.
- **Only containers hold parts.** Nesting follows the real world: region › cluster › mesh › namespace › workloads. Data stores sit in the region (managed services) or in a namespace (in-cluster).
- **Order is layout.** Children are drawn in the order you list them, left to right (or top to bottom in a column). Put things that link to each other next to each other.
- **Links** join any two parts by `id`, at any depth. The kit picks edges that avoid crossing other parts and binds the arrow, so it follows the boxes when moved in Excalidraw.
- **Link kinds:** `request`, `request-tagged`, `deploy`, `promote`, `sync-forced`, `sync-pull`, `back-merge`, `push` (see `CATALOG.md`). The kind sets the line style and colour; `label` sets the caption (`null` for none).
- Multi-line labels: `"first line\nsecond line"`, quoted.

## Running it

```bash
cd ~/projects/pe-visual-kit/excalidraw-kit
npm run draw -- path/to/scene.yaml --out ~/projects/talks/my-talk/public/figures
```

It prints the files it wrote, then any **missing parts** and **warnings** (unknown link ids, contents given to a part that can't hold them). Read them before showing the picture.
