# API reference

## Static badge

`GET /b/<style>/<label>/<value>.svg`

## Live badge

`GET /s/<source>/<metric>/<arguments...>.svg?style=<style>`

Live responses are cacheable SVGs with ETags. Upstream failures may return a stale value when one is available.

### Website status

`GET /s/website/<metric>/<url>.svg`

Example:

```md
![website status](https://badge.daywalker.dev/s/website/status/https%3A%2F%2Fbadge.daywalker.dev.svg)
```

The website provider performs a safe HTTPS `HEAD` check with redirects disabled and a five-second timeout. Available metrics are `status`, `http-status`, `response-time`, `ssl-expiration`, `dns`, `uptime`, `incident`, and `version`. The last three read the `x-uptime-percentage`, `x-incident-state`, and `x-deployment-version` response headers respectively.


### Fallbacks and collection images

Add `fallback=source1,source2` to try providers in order when the primary provider fails. Boards can render a complete badge row or grid at `/collection?items=<base64url-json>&gap=8`.

## Health

`GET /api/health` returns the service health response. `GET /healthz` is the minimal liveness probe.

The health endpoint follows the IETF Health Check Response Format and returns a JSON object with `status`, `version`, and service metadata. It is safe to use from uptime monitors and status badges.

## Push metrics

`POST /api/metrics/<namespace>/<name>` requires `Authorization: Bearer <METRICS_PUSH_TOKEN>`. The JSON body accepts `label`, `value`, optional `color`, `numeric`, `series`, and `ttl`. Read the public badge at `/m/<namespace>/<name>.svg`.

Metric writes are validated, rate-limited, and stored with a TTL. Use a separate token per environment and rotate it if exposed.

## Icons

`GET /api/icons?q=<query>&page=<number>&pageSize=<number>` searches the available icon catalogue. The endpoint is intended for the editor and returns only public icon metadata.

## GitHub OAuth

- `GET /api/github/connect` starts the optional GitHub OAuth flow.
- `GET /api/github/callback` completes the flow and creates the server-side session.
- `GET /api/github/logout` clears the current session.

These endpoints are application authentication endpoints, not a general-purpose public API. OAuth requires the corresponding server-side configuration and uses short-lived, single-use state records.

## Contact and webhooks

- `POST /api/contact` accepts the gated contact form and requires Turnstile verification.
- `POST /api/github/webhook` accepts signed GitHub webhook events for cache invalidation.

Both endpoints are rate-limited or signature-protected and should remain behind the application’s WAF.

## Private badges

`POST /api/private-badges` creates a private GitHub badge definition for the authenticated user. `GET` lists definitions; `PATCH` supports metadata updates, `action: revoke`, and `action: rotate`. Private badges support expiration dates, access counts, last-access timestamps, and access logs after migration `db/003_badge_operations.sql`.
