# Operations runbook

## Deployments

Build with `pnpm build` and run the standalone server with `pnpm start`. The container listens on port `8080`. Run database migrations before enabling OAuth or private badges.

## Health checks

- `/healthz` is a cheap liveness endpoint and does not contact dependencies.
- `/api/health` returns the service health-check response and is suitable for monitoring.

## Incident response

1. Check `/healthz`, application logs, database connectivity, and Redis connectivity.
2. Disable optional features through deployment configuration if an upstream credential is compromised.
3. Rotate the affected provider token and `AUTH_ENCRYPTION_KEY` when required.
4. Review WAF/rate-limit events and upstream error rates before restoring traffic.

Use `pnpm audit --prod`, `pnpm lint`, `pnpm typecheck`, and `pnpm test -- --run` before releases.
