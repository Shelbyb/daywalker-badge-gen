# Edge security

DigitalOcean App Platform does not currently express Cloudflare WAF or rate-limit rules in `.do/deploy.template.yaml`. The public hostname is therefore protected at the Cloudflare zone level. Configure these rules for `badge.daywalker.dev` (or manage the equivalent rules with the Cloudflare dashboard/API):

## Rate limits

Create separate rules so normal README image traffic is not treated like expensive upstream lookups:

| Path | Limit | Period | Action |
|---|---:|---:|---|
| `/api/github/webhook` | 30 requests | 1 minute per IP | Block with 1 hour duration |
| `/api/icons*` | 120 requests | 1 minute per IP | Managed Challenge |
| `/s/*` | 120 requests | 1 minute per IP | Managed Challenge |
| `/b/*` | 600 requests | 1 minute per IP | Managed Challenge |
| `/api/contact` | 5 requests | 10 minutes per IP | Managed Challenge or block |

Use the GitHub webhook provider/IP allowlist as an exception for `/api/github/webhook` when the provider's documented ranges are available. Do not bypass signature verification in the application.

## WAF custom rules

Enable the Cloudflare Managed Ruleset, then add a block rule for clearly invalid methods on the API and badge endpoints:

```text
http.host eq "badge.daywalker.dev" and
starts_with(http.request.uri.path, "/api/") and
not http.request.method in {"GET" "POST" "HEAD" "OPTIONS"}
```

Add a challenge rule for oversized or suspicious query strings if your Cloudflare plan supports it. Keep `/healthz` available to the App Platform health checker and do not challenge static assets.

## Verification

After deploying the rules, verify from an external machine:

```bash
curl -sSI https://badge.daywalker.dev/healthz
curl -sSI https://badge.daywalker.dev/api/icons?q=github
curl -sSI https://badge.daywalker.dev/s/json/demo?url=https%3A%2F%2Fexample.com%2Fdata.json%26path%3D%24.version
```

Confirm that normal requests work, repeated bursts receive `429` or a challenge, and Cloudflare logs show the rule action. Do not commit API tokens or zone identifiers; configure those in the deployment system's secret store.
