# API reference

## Static badge

`GET /b/<style>/<label>/<value>.svg`

## Live badge

`GET /s/<source>/<metric>/<arguments...>.svg?style=<style>`

Live responses are cacheable SVGs with ETags. Upstream failures may return a stale value when one is available.

## Health

`GET /api/health` returns the service health response. `GET /healthz` is the minimal liveness probe.

## Push metrics

`POST /api/metrics/<namespace>/<name>` requires `Authorization: Bearer <METRICS_PUSH_TOKEN>`. The JSON body accepts `label`, `value`, optional `color`, `numeric`, `series`, and `ttl`. Read the public badge at `/m/<namespace>/<name>.svg`.

Metric writes are validated, rate-limited, and stored with a TTL. Use a separate token per environment and rotate it if exposed.
