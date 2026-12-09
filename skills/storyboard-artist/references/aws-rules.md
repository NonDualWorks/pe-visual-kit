# House rules: AWS and platform engineering

Your own knowledge of AWS, Kubernetes and delivery does the understanding. These rules make the pictures consistent. Scope for now: **AWS**.

## Meaning in the picture

- **Colour = owner or state, never decoration.** `owner: platform` (green in kolam) for platform-run things, `owner: app` (plum) for product teams' things. Mesh parts are blue. States: pending (amber), passed (green), blocked (brick).
- **Shape = what it is.** A cylinder is a database, a hexagon a test suite, a diamond a gate.
- **Dashed = short-lived.** PR namespaces, PR databases, sandbox routing: `ephemeral: true` or `variant: sandbox`.
- **Line style = kind of movement.** Runtime traffic is `request`; a deployment is `deploy`; changes moving between environments are `promote` or `sync-*`; data copying across regions is `sync-pull` labelled `replication`.

## Reading common requests

| They say | Draw |
|---|---|
| "multi-region", "two regions", "us-east-1 and us-west-1" | One `Places.AWS.Region` per region, side by side, label = region code. Same internals in each unless told otherwise. |
| "an EKS cluster" | `Places.EKS.Cluster` inside its region. Label: the name if given, else `eks-<region short>` |
| "active-active" | Traffic into both regions (a `request` link to each); data replicating both ways or writer→reader |
| "active-passive", "DR", "failover" | Second region's parts as they are, traffic only into the first; replication link to the second; label the second region's note `standby` with an `Annotations.Badge` |
| "service mesh", "istio" | `Network.Mesh.Boundary` inside the cluster, holding the namespaces or workloads; `Network.Istio.IngressGateway` inside it when traffic enters from outside |
| "ambient mode" | `Network.Ambient.Ztunnel` under the workloads, `Network.Ambient.Waypoint` per namespace that needs L7 |
| "a PR sandbox", "preview environment" | A `Places.K8s.Namespace` with `variant: sandbox` beside the baseline namespace; a `Network.Istio.RoutingRule` with the routing key |
| "Aurora", "RDS", "Postgres on RDS" | `Data.RDS.Aurora` in the region (managed service, outside the cluster) |
| "SNS", "SQS", "topic", "queue" | `Data.SNS.Topic`, `Data.SQS.Queue`, or `Data.Messages.Topic` for a stream log |
| "environments", "dev, staging, prod" | `Places.Env.Card` per environment, in promotion order, linked by `promote` |

## Defaults when they don't say

- Labels: the region code; cluster `eks-<short>`; services by the names they used, else `a01`… for app services and `p01`… for platform services (the kit's naming).
- Order: traffic flows left to right; things that link sit next to each other.
- Keep it small: draw what was asked, plus only what's needed for it to make sense. Offer extra detail as a choice in the read-back ("Add the databases?").

## Not in the kit yet (use proposed ids, drawn as placeholders)

Use these ids so placeholders are consistent until a real part is added:

| Thing | Proposed id |
|---|---|
| Route 53 | `Network.AWS.Route53` |
| Application / Network Load Balancer | `Network.AWS.LoadBalancer` |
| CloudFront | `Network.AWS.CloudFront` |
| VPC | `Places.AWS.VPC` |
| Availability zone | `Places.AWS.AZ` |
| Transit gateway | `Network.AWS.TransitGateway` |
| S3 bucket | `Data.S3.Bucket` |
| DynamoDB table | `Data.DynamoDB.Table` |
| Lambda function | `Workloads.Lambda.Function` |
| Account | `Places.AWS.Account` |

Placeholders can't hold other parts. If a missing container (VPC, AZ, account) matters to the picture, say so in the read-back and offer to add it to the kit first.
