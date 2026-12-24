# Security policy

## Supported versions

Only the latest commit on `main` is supported. Security fixes land there.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability** (private vulnerability reporting). Include:

- a description of the issue and its impact,
- steps to reproduce, or a proof of concept,
- the affected commit or URL.

You can expect an acknowledgement within 7 days. Confirmed issues are fixed on `main` through a pull request, then disclosed through a GitHub security advisory.

## Repository safeguards

- Dependabot alerts and automated security updates are enabled.
- Secret scanning and push protection are enabled where the plan allows.
- `main` requires a pull request, and force pushes and deletions are blocked.

## Edge protections

The production hostname is fronted by Cloudflare. Rate limits and managed WAF rules for the public badge routes and webhook are deployment requirements; see [docs/edge-security.md](docs/edge-security.md). The DigitalOcean App Platform spec cannot provision these rules.

The site currently does not require registration or login. User boards remain in browser local storage and no account data is stored server-side. Authentication should be introduced together with a server-side feature that needs access control, not merely as a security decoration.

The `/contact` form uses Cloudflare Turnstile and Resend. Keep its endpoint rate-limited at the edge and store `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` only as runtime secrets.
