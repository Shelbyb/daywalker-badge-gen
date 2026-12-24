# Configuration

Copy `.env.example` to a local environment and set only the values needed for the features you enable. Secrets should be configured in the hosting platform, never committed.

## Required for core hosting

- `NEXT_PUBLIC_SITE_URL` — canonical public URL.
- `TRUSTED_PROXY_HEADERS` — keep `false` unless a trusted reverse proxy supplies client IP headers.

## Optional infrastructure

- `DATABASE_URL` — PostgreSQL for GitHub OAuth and private badges.
- `REDIS_URL` — Redis/Valkey for push metrics and distributed rate limits.
- `AUTH_ENCRYPTION_KEY` — encryption key for stored GitHub OAuth tokens.
- `METRICS_PUSH_TOKEN` — bearer token for the push-metric write API.

Feature-specific variables are intentionally documented only in the deployment configuration and operator runbook. Do not expose server-only values to browser code.
