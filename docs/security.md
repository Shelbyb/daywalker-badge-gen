# Security model

## Request protection

All upstream requests have HTTPS validation, redirects disabled, response-size limits, and timeouts. User-supplied JSON URLs are checked against private and local address ranges before fetching. For production deployments, put the service behind an edge WAF and configure distributed Redis/Valkey rate limiting.

The application-level DNS check is a defense-in-depth control; standard runtime DNS resolution can theoretically change between validation and connection. Deployments handling high-risk untrusted URLs should route outbound requests through an egress proxy that enforces destination allow/deny rules at connection time.

`TRUSTED_PROXY_HEADERS` must remain `false` unless a trusted proxy rewrites client IP headers. Enabling it behind a directly reachable app lets clients spoof their rate-limit identity.

## Credentials and sessions

Provider tokens are server-side environment secrets. GitHub OAuth tokens are encrypted with `AUTH_ENCRYPTION_KEY`; database records store badge and session hashes where appropriate. Session cookies are HttpOnly, Secure, SameSite=Lax, and expire after 30 days.

Rotate provider credentials and `AUTH_ENCRYPTION_KEY` through the deployment platform. Never put secrets in `.env.example`, badge URLs, logs, or client components.

## Webhooks and forms

GitHub webhooks require HMAC SHA-256 signatures and have payload limits. Contact submissions require Turnstile, validation, a honeypot, body limits, and rate limits. Keep the application behind a WAF with request-size and bot rules.
