# Architecture

Badgesmith is a Next.js App Router application. Static badges are rendered locally. Live badges use provider adapters in `lib/sources`, render SVG on the server, and return cache-aware responses from route handlers.

## Request flow

1. A route validates path/query input and selects a source adapter.
2. The adapter performs a bounded upstream request with a timeout.
3. The result is normalized to `SourceResult`.
4. The renderer escapes text and generates SVG.
5. `svgResponse` adds ETags, CORS, security headers, and cache policy.

Provider credentials remain server-only. They are never accepted from badge URLs or returned in responses.

## State

Anonymous boards, drag-and-drop section layouts, and brand kits use browser storage. Collection images are stateless SVGs built from encoded badge paths. GitHub accounts and private badge definitions use PostgreSQL. Push metrics, distributed rate limits, and privacy-safe aggregate badge analytics use Redis/Valkey when `REDIS_URL` is configured. Without Redis, rate limiting and analytics are disabled or fall back to best-effort behavior.
