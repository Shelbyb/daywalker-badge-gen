# Roadmap

Ordered by how much each item improves reliability and adoption.

## Reliability (do first)
1. **Last-known-good fallback.** When GitHub/npm/PyPI fail or rate-limit, serve the previous value (greyed or with a small "stale" marker) instead of an error badge. Needs a small persistent cache (DO Managed Redis/Valkey or SQLite on a volume).
2. **Per-IP and per-badge rate limiting.** Protects upstream quotas and the origin. Cloudflare rate-limit rules in front of the app, plus an in-app guard for `/s/json`.
3. **GitHub token pool or a GitHub App.** Higher limits, and it unlocks private-repo badges for installs.
4. **Status page and upstream health.** `/status` showing each source's recent success rate, plus an uptime monitor and DO alerts.
5. **CDN purge on deploy.** Call the Cloudflare purge API (or version URLs) when renderer output changes so style fixes roll out immediately.
6. **Request metrics.** Anonymous counts per source/style/error to spot breakage early. No user tracking.

## Features people will ask for
7. **shields.io-compatible routes.** `/badge/<label>-<message>-<color>` and common `img.shields.io` paths, so migrating is a find-and-replace.
8. **More sources.** Docker Hub, Maven, NuGet, RubyGems, Packagist, VS Code Marketplace, Homebrew, Go, GitLab pipelines, Coveralls, SonarCloud, Discord, Mastodon, YouTube, website up/down.
9. **Endpoint and push badges.** Your own JSON endpoint, or a signed `POST` that updates a badge value from CI. Great for internal metrics.
10. **Custom logos.** Upload or pass a base64 SVG, with size and colour control.
11. **Badge groups.** One SVG that bundles several badges, so a README header is a single request.
12. **PNG output.** `.png` for places that block SVG (some emails, Slack, social cards).
13. **Style variants and theming.** Presets (brand packs), per-badge corner radius, font choice, and shields-style names (`flat-square`, `for-the-badge`).
14. **Clickable badges.** Real `link` support inside the SVG for pages that embed inline.
15. **Accounts (optional).** Saved boards synced across devices, team libraries, badge analytics (views by day). Keep anonymous use free and frictionless.

## Developer experience
16. **API docs page and OpenAPI spec.** Every parameter with live examples.
17. **GitHub Action and CLI.** `npx badgesmith` to generate or refresh a README badge block.
18. **Browser extension / VS Code extension** that inserts a badge from the editor.
19. **Embeddable widget.** A `<badge-forge>` web component for docs sites.

## Quality
20. **Test suite.** Snapshot tests for every style, unit tests for the URL codec, JSON path and SSRF guard, and a smoke test in CI that hits the deployed health check.
