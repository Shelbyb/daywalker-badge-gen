<div align="center">
  <img src="https://raw.githubusercontent.com/Shelbyb/daywalker-service-auth/main/public/brand/logo-512.png" alt="Daywalker" width="160">

  # Badgesmith

  **Beautiful, live README badges as plain SVG.**

  Design badges in the editor, embed them in Markdown, or self-host the whole service.

  [![CI](https://badge.daywalker.dev/s/github/actions/Shelbyb/daywalker-badge-gen.svg)](https://github.com/Shelbyb/daywalker-badge-gen/actions/workflows/ci.yml)
  [![Coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Shelbyb/daywalker-badge-gen/main/coverage-badge.json)](https://github.com/Shelbyb/daywalker-badge-gen/actions/workflows/ci.yml)
  [![Status](https://badge.daywalker.dev/s/json/status?url=https%3A%2F%2Fbadge.daywalker.dev%2Fapi%2Fhealth&path=%24.status&style=pill)](https://badge.daywalker.dev/api/health)

  [![Node.js](https://badge.daywalker.dev/b/pill/node/22.svg?c=,339933&i=,nodedotjs)](https://nodejs.org/)
  [![Next.js](https://badge.daywalker.dev/b/pill/Next.js/16.svg?c=,000000&i=,nextdotjs)](https://nextjs.org/)
  [![React](https://badge.daywalker.dev/b/pill/React/19.svg?c=,61dafb&i=,react)](https://react.dev/)
  [![License: MIT](https://badge.daywalker.dev/b/pill/license/MIT.svg?c=,6366f1&i=,opensourceinitiative)](LICENSE)

  <p>
  <a href="https://cloud.digitalocean.com/apps/new?repo=https://github.com/Shelbyb/daywalker-badge-gen/tree/main"><img src="https://www.deploytodo.com/do-btn-blue.svg" alt="Deploy to DigitalOcean" height="36"></a>
  <a href="https://render.com/deploy?repo=https://github.com/Shelbyb/daywalker-badge-gen"><img src="https://render.com/images/deploy-to-render-button.svg" alt="Deploy to Render" height="36"></a>
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/Shelbyb/daywalker-badge-gen"><img src="https://vercel.com/button" alt="Deploy with Vercel" height="36"></a>
</p>
</div>

## 🧭 Contents

- [What you can build](#what-you-can-build)
- [Use the hosted service](#use-the-hosted-service)
- [Badge URL reference](#badge-url-reference)
- [GitHub App integration](#github-app-integration)
- [One-click deployment](#one-click-deployment)
- [Run locally](#run-locally)
- [Self-host with Docker](#self-host-with-docker)
- [Configuration](#configuration)
- [Security and operations](#security-and-operations)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [Supported services](#-supported-services)
- [License and third-party notices](#license-and-third-party-notices)

## ✨ What you can build

Badgesmith supports static and live SVG badges with ten styles, themes, icons, sparklines, animation, and threshold-based colors.

```md
![coverage](https://badge.daywalker.dev/s/codecov/coverage/acme/widget.svg)
![build](https://badge.daywalker.dev/s/github/actions/acme/widget.svg)
![version](https://badge.daywalker.dev/s/npm/version/react.svg?style=pill)
```

Available live sources:

| Source | Examples |
|---|---|
| GitHub | stars, forks, issues, license, language, last commit, release, Actions |
| npm | version, downloads, license, types |
| PyPI | version, license, Python requirement, downloads |
| crates.io | version, downloads, recent downloads, license |
| Codecov | coverage |
| Public JSON | any public HTTPS JSON URL plus a JSON path |
| Series | custom numeric sparkline data |

### 🎨 Badge gallery

Here are some examples using different sources, styles, and options:

| Preview | Copy this |
|---|---|
| <img src="https://badge.daywalker.dev/b/pill/build/passing.svg?c=,2ea44f" alt="build" height="32"> | `![build][build]` |
| <img src="https://badge.daywalker.dev/s/github/stars/vercel/next.js.svg?style=gradient" alt="stars" height="32"> | `![stars][stars]` |
| <img src="https://badge.daywalker.dev/s/npm/version/react.svg?style=flatplus" alt="npm" height="32"> | `![npm][npm]` |
| <img src="https://badge.daywalker.dev/s/npm/downloads/react.svg?style=neon" alt="downloads" height="32"> | `![downloads][downloads]` |
| <img src="https://badge.daywalker.dev/s/pypi/version/requests.svg?style=outline" alt="PyPI" height="32"> | `![PyPI][pypi]` |
| <img src="https://badge.daywalker.dev/s/crates/version/serde.svg?style=retro" alt="crate" height="32"> | `![crate][crate]` |
| <img src="https://badge.daywalker.dev/s/codecov/coverage/vercel/next.js.svg?style=pill" alt="coverage" height="32"> | `![coverage][coverage]` |
| <img src="https://badge.daywalker.dev/s/github/release/vercel/next.js.svg?style=minimal" alt="release" height="32"> | `![release][release]` |
| <img src="https://badge.daywalker.dev/b/ribbon/performance/92.svg?s=70,76,81,88,92&ts=75,90&tc=red,orange,green" alt="trend" height="32"> | `![trend][trend]` |
| <img src="https://badge.daywalker.dev/b/terminal/status/online.svg?i=github,terminal" alt="icon" height="32"> | `![icon][icon]` |
| <img src="https://badge.daywalker.dev/b/glossy/coverage/98.4%25.svg?c=,2ea44f&i=,shieldcheck" alt="coverage" height="32"> | `![quality][quality]` |
| <img src="https://badge.daywalker.dev/b/neon/api/healthy.svg?c=,00d4ff&i=,activity" alt="api" height="32"> | `![api][api]` |
| <img src="https://badge.daywalker.dev/b/gradient/downloads/12.8k.svg?c=,7c3aed&i=,download" alt="downloads" height="32"> | `![downloads-total][downloads-total]` |
| <img src="https://badge.daywalker.dev/b/retro/license/MIT.svg?c=,f59f00&i=,opensourceinitiative" alt="license" height="32"> | `![license][license]` |

[build]: https://badge.daywalker.dev/b/pill/build/passing.svg?c=,2ea44f
[stars]: https://badge.daywalker.dev/s/github/stars/vercel/next.js.svg?style=gradient
[npm]: https://badge.daywalker.dev/s/npm/version/react.svg?style=flatplus
[downloads]: https://badge.daywalker.dev/s/npm/downloads/react.svg?style=neon
[pypi]: https://badge.daywalker.dev/s/pypi/version/requests.svg?style=outline
[crate]: https://badge.daywalker.dev/s/crates/version/serde.svg?style=retro
[coverage]: https://badge.daywalker.dev/s/codecov/coverage/vercel/next.js.svg?style=pill
[release]: https://badge.daywalker.dev/s/github/release/vercel/next.js.svg?style=minimal
[trend]: https://badge.daywalker.dev/b/ribbon/performance/92.svg?s=70,76,81,88,92&ts=75,90&tc=red,orange,green
[icon]: https://badge.daywalker.dev/b/terminal/status/online.svg?i=github,terminal
[quality]: https://badge.daywalker.dev/b/glossy/coverage/98.4%25.svg?c=,2ea44f&i=,shieldcheck
[api]: https://badge.daywalker.dev/b/neon/api/healthy.svg?c=,00d4ff&i=,activity
[downloads-total]: https://badge.daywalker.dev/b/gradient/downloads/12.8k.svg?c=,7c3aed&i=,download
[license]: https://badge.daywalker.dev/b/retro/license/MIT.svg?c=,f59f00&i=,opensourceinitiative

## 🚀 Use the hosted service

Open the [Badgesmith editor](https://badge.daywalker.dev/editor) to design a badge and copy Markdown, HTML, URL, or React output. The [catalogue](https://badge.daywalker.dev/catalogue) contains ready-made examples and [/icons](https://badge.daywalker.dev/icons) lets you browse available icons.

The hosted service is free to use and requires no account. Boards are saved only in your browser's local storage.

## 🔗 Badge URL reference

### 🧱 Static badges

```text
/b/<style>/<label>/<value>[/<value>…].svg
```

Example:

```md
![build](https://badge.daywalker.dev/b/pill/build/passing.svg?c=,2ea44f&i=github,)
```

### 📡 Live badges

```text
/s/<source>/<metric>/<arguments…>?style=pill
```

Examples:

```md
![stars](https://badge.daywalker.dev/s/github/stars/vercel/next.js.svg)
![npm](https://badge.daywalker.dev/s/npm/version/react.svg?style=flatplus)
![release](https://badge.daywalker.dev/s/github/release/acme/widget.svg)
![json](https://badge.daywalker.dev/s/json/version?url=https%3A%2F%2Fexample.com%2Fdata.json%26path%3D%24.version)
```

Supported styles are `flatplus`, `gradient`, `outline`, `pill`, `glossy`, `neon`, `retro`, `minimal`, `ribbon`, and `terminal`.

| Query | Meaning |
|---|---|
| `c` | Comma-separated segment colors, for example `,2ea44f` |
| `i` | Icon slug per segment, for example `github,` |
| `s` | Numeric sparkline values, for example `2,4,3,6` |
| `t` | `light`, `dark`, or `auto` |
| `a` | `pulse`, `shimmer`, or `blink` |
| `lc` / `ic` | Label color / icon color |
| `ts` / `tc` | Numeric thresholds and colors |

Use `_` for spaces and `__` for a literal underscore.

## 🔐 GitHub App integration

> **Private repositories work with the hosted Badgesmith service. You do not need to self-host.** Install the official [Badgesmith GitHub App](https://github.com/apps/badgesmith), select the repositories it may access, and start using private-repository badges. No credentials need to be copied into your repository.

There are two supported deployment paths:

| Path | Private repositories | Which GitHub App? | When to choose it |
|---|---|---|---|
| **Hosted Badgesmith** | ✅ Yes | Install the official [Badgesmith App](https://github.com/apps/badgesmith) | The recommended, simplest option |
| **Self-hosted Badgesmith** | ✅ Yes | Create and operate your own GitHub App | You need your own hostname, independent credentials, private networking, custom retention, or full operational control |

For public repositories, no GitHub App credentials are needed on either path.

### Hosted Badgesmith: install and use

> **Recommended for most users.** The hosted site and official GitHub App work together; installing the App is all that is required for private repository badges.

1. Open the [Badgesmith App page](https://github.com/apps/badgesmith) and click **Install**.
2. Choose **Only select repositories** unless the App genuinely needs broader access.
3. Add the badge URL to your README or workflow output:

   ```md
   ![private build](https://badge.daywalker.dev/s/github/actions/acme/private-repo.svg)
   ```

> **What the App enables:** private repository metadata and GitHub Actions status badges. It does not create a Badgesmith account, perform OAuth login, or expose your GitHub token.

Configure these server-only variables:

```env
GITHUB_APP_ID=123456
GITHUB_APP_INSTALLATION_ID=12345678
GITHUB_APP_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\\n..."
GITHUB_WEBHOOK_SECRET=use-a-random-secret
```

The app token is minted server-side and never appears in badge URLs or SVG output.

### Self-hosted App: setup checklist

> **Optional advanced path.** Self-hosting is not required for private repositories. Choose it only when you need your own hostname, independent GitHub App credentials, private networking, custom retention, or full operational control.

1. Create a GitHub App from [GitHub Developer Settings](https://github.com/settings/apps/new).
2. Set the **Homepage URL** to your Badgesmith origin.
3. Grant read-only repository metadata and Actions permissions needed by the sources you plan to use.
4. Generate a private key and install the App on selected repositories.
5. Set the App ID, installation ID, and private key as server-only deployment secrets.
6. Optionally configure the webhook below for faster cache invalidation.

### Optional webhook: faster refreshes

Set the App's webhook URL to:

```text
https://your-badgesmith.example/api/github/webhook
```

Subscribe to `push`, `release`, and `workflow_run` events. The webhook secret must match `GITHUB_WEBHOOK_SECRET`; unsigned requests are rejected.

The webhook is optional. Without it, cached live values refresh on their normal schedule. With it, Badgesmith invalidates the relevant GitHub cache when those events occur.

### GitHub Actions workflow example

Once the App is installed, any workflow can publish its status through the badge URL—no workflow secret or custom action is required:

```yaml
name: README badge example

on:
  push:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test
```

Then reference the latest run in your README:

```md
![build](https://your-badgesmith.example/s/github/actions/acme/private-repo.svg)
```

Badgesmith does not use GitHub OAuth login, so no user-facing OAuth **Authorization callback URL** or redirect URI is required. If you add an OAuth-based feature to your own fork later, configure that callback separately and never reuse the webhook URL as an OAuth redirect URI.

## ☁️ One-click deployment

Choose the platform that best matches how you want to operate Badgesmith:

<p>
  <a href="https://cloud.digitalocean.com/apps/new?repo=https://github.com/Shelbyb/daywalker-badge-gen/tree/main"><img src="https://www.deploytodo.com/do-btn-blue.svg" alt="Deploy to DigitalOcean" height="36"></a>
  <a href="https://render.com/deploy?repo=https://github.com/Shelbyb/daywalker-badge-gen"><img src="https://render.com/images/deploy-to-render-button.svg" alt="Deploy to Render" height="36"></a>
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/Shelbyb/daywalker-badge-gen"><img src="https://vercel.com/button" alt="Deploy with Vercel" height="36"></a>
</p>

| Platform | Best for | Included configuration |
|---|---|---|
| [DigitalOcean](https://cloud.digitalocean.com/apps/new?repo=https://github.com/Shelbyb/daywalker-badge-gen/tree/main) | The closest match to the hosted deployment | `.do/deploy.template.yaml`, Docker, health checks |
| [Fly.io](https://fly.io/docs/getting-started/launch/) | Docker-native deployments with regional placement | `fly.toml`, port 8080, HTTPS, health checks |
| [Render](https://render.com/deploy?repo=https://github.com/Shelbyb/daywalker-badge-gen) | Simple managed Docker hosting | `render.yaml`, health checks, manual auto-deploy approval |
| [Vercel](https://vercel.com/new/clone?repository-url=https://github.com/Shelbyb/daywalker-badge-gen) | Native Next.js hosting and previews | Next.js auto-detection and server functions |

### 🪰 Fly.io

Fly.io does not provide the same repository-button flow as the other platforms. Install `flyctl`, clone the repository, review the generated app name and region, then deploy:

```bash
fly launch --no-deploy
fly secrets set NEXT_PUBLIC_SITE_URL=https://your-app.fly.dev FEATURES=legal,privacy,contact
fly deploy
```

The included [`fly.toml`](fly.toml) keeps one machine warm for predictable badge latency and uses `/healthz` for health checks. Change `app = "badgesmith-change-me"` before deploying.

### ✅ After deployment

Every platform still requires you to configure your own domain, environment values, and any GitHub App secrets. Put the app behind the platform's TLS and request controls, configure edge rate limits for public badge routes, and verify `/healthz` before sharing badge URLs.


## 💻 Run locally

Requirements: Node.js 22 or newer and pnpm 11.

```bash
git clone https://github.com/Shelbyb/daywalker-badge-gen.git
cd daywalker-badge-gen
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Useful commands:

```bash
pnpm lint
pnpm test
pnpm typecheck
pnpm build && pnpm start
```

Font Awesome is optional. Without a Font Awesome package, Simple Icons still work. To pack a local Font Awesome installation:

```bash
FA_SRC=/path/to/@fortawesome/fontawesome-free pnpm fa:pack
```

## 🐳 Self-host with Docker

```bash
docker build -t badgesmith .
docker run --rm -p 8080:8080 \
  -e NEXT_PUBLIC_SITE_URL=https://badges.example.com \
  -e GITHUB_APP_ID=... \
  -e GITHUB_APP_INSTALLATION_ID=... \
  -e GITHUB_APP_PRIVATE_KEY="..." \
  badgesmith
```

The image runs as a non-root user and listens on port `8080`. Put it behind a reverse proxy or CDN that provides TLS, request filtering, rate limiting, and logs.


## ⚙️ Configuration

| Variable | Required | Purpose |
|---|---:|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL, sitemap, and metadata |
| `GITHUB_APP_ID` | Optional | GitHub App ID for private repository data |
| `GITHUB_APP_INSTALLATION_ID` | Optional | GitHub installation ID |
| `GITHUB_APP_PRIVATE_KEY` | Optional | GitHub App private key; server-only |
| `GITHUB_WEBHOOK_SECRET` | Optional | HMAC secret for cache invalidation webhooks |
| `GITHUB_TOKEN` | Optional | Local fallback for GitHub API access |

## 🛡️ Security and operations

- User text is XML-escaped before SVG rendering.
- Public JSON fetching requires HTTPS, rejects private DNS results, blocks redirects, and caps response size.
- Webhooks require HMAC SHA-256 signatures and have a 256 KB body limit.
- The contact form uses Turnstile, server-side validation, a honeypot, and request limits.
- Live badge requests have bounded last-known-good fallback for temporary upstream outages; stale values end in `*`.
- Add edge rate limits for `/api/contact`, `/s/*`, `/api/icons`, and `/api/github/webhook`.
- Keep GitHub, Resend, Turnstile, and Font Awesome secrets outside source control.
- See [SECURITY.md](SECURITY.md), [docs/edge-security.md](docs/edge-security.md), and [NOTICE.md](NOTICE.md).

## 📤 Push your own metric

Self-hosters can publish CI or application metrics through the Redis/Valkey-backed write API:

```bash
curl --fail-with-body -X POST \
  -H "Authorization: Bearer $METRICS_PUSH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"label":"build","value":"passing","color":"#2ea44f","ttl":86400}' \
  https://badges.example.com/api/metrics/acme/build
```

Embed the public read-only badge URL with `https://badges.example.com/m/acme/build.svg`. Configure `REDIS_URL` and `METRICS_PUSH_TOKEN` as server-only secrets. Writes are authenticated, rate-limited, validated, and expire automatically.

```yaml
- name: Publish build metric
  if: always()
  env:
    BADGESMITH_PUSH_TOKEN: ${{ secrets.BADGESMITH_PUSH_TOKEN }}
  run: |
    curl --fail-with-body -X POST \
      -H "Authorization: Bearer $BADGESMITH_PUSH_TOKEN" \
      -H "Content-Type: application/json" \
      -d '{"label":"build","value":"passing","color":"#2ea44f"}' \
      https://badges.example.com/api/metrics/${{ github.repository_owner }}/build
```

## 🧩 Architecture

### Optional provider credentials

These integrations are disabled unless their server-only credentials are configured. Never put provider tokens in badge URLs, browser code, or client-side environment variables.

| Provider | Variable | Example route |
|---|---|---|
| GitHub Sponsors | Existing GitHub App or `GITHUB_TOKEN` | `/s/sponsors/sponsors/<github-user>` |
| UptimeRobot | `UPTIMEROBOT_API_KEY` | `/s/uptimerobot/status/<monitor-id>` |
| Better Stack | `BETTERSTACK_API_TOKEN` | `/s/betterstack/status/<monitor-id>` |
| Checkly | `CHECKLY_API_KEY` | `/s/checkly/status/<check-id>` |
| Pingdom | `PINGDOM_API_TOKEN` | `/s/pingdom/status/<check-id>` |
| SonarQube/SonarCloud | `SONAR_TOKEN`, optional `SONAR_URL` | `/s/sonarqube/quality/<project-key>` |
| Semgrep | `SEMGREP_API_TOKEN` | `/s/semgrep/status/<deployment>` |
| Snyk | `SNYK_API_TOKEN` | `/s/snyk/issues/<org-id>` |
| Open Collective | optional `OPENCOLLECTIVE_API_KEY` | `/s/opencollective/backers/<slug>` |
| Patreon | `PATREON_API_TOKEN` | `/s/patreon/patrons/<campaign-id>` |
| JetBrains Marketplace | optional `JETBRAINS_API_TOKEN` | `/s/jetbrains/downloads/<plugin-id>` |

Provider API limits and response fields can change independently of Badgesmith. Keep these adapters behind your own rate limits and verify them against the provider account used by your deployment.

- `app/b` — deterministic SVG badge route handlers
- `app/s` — live source badge route handlers
- `app/api` — icons, contact, and GitHub webhook APIs
- `lib/render` — pure SVG renderer and visual styles
- `lib/sources` — upstream source adapters and SSRF-safe HTTP helpers
- `lib/recipe.ts` — URL-to-badge specification codec
- `components/editor` — browser editor and badge preview UI
- `Dockerfile` — standalone production image

Badges are generated as SVG at request time and cached using HTTP cache headers, Next.js cache components, and ETags. No image storage or database is required.

## 🤝 Contributing

```bash
pnpm install
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

Please open an issue before large changes. Security issues should follow [SECURITY.md](SECURITY.md) rather than being posted publicly.

## 🧰 Supported services

Badgesmith currently supports these services and ecosystems. Optional integrations only activate when their required server-side credentials are configured.

#### 🧑‍💻 Source control and CI

| Service | Service | Service |
|---|---|---|
| ![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white) GitHub | ![GitLab](https://img.shields.io/badge/GitLab-FC6D26?logo=gitlab&logoColor=white) GitLab | ![GitHub Sponsors](https://img.shields.io/badge/GitHub_Sponsors-EA4AAA?logo=githubsponsors&logoColor=white) GitHub Sponsors |
| ![Codecov](https://img.shields.io/badge/Codecov-F01F7A?logo=codecov&logoColor=white) Codecov | ![Checkly](https://img.shields.io/badge/Checkly-1F2937?logo=checkly&logoColor=white) Checkly | ![Semgrep](https://img.shields.io/badge/Semgrep-11B981?logo=semgrep&logoColor=white) Semgrep |
| ![Sonar](https://img.shields.io/badge/Sonar-4E9BCD?logo=sonar&logoColor=white) SonarQube / SonarCloud | ![Snyk](https://img.shields.io/badge/Snyk-4C4A73?logo=snyk&logoColor=white) Snyk | ![OpenSSF](https://img.shields.io/badge/OpenSSF-2D2D2D?logo=openssf&logoColor=white) OpenSSF Scorecard |

#### 📦 Packages, registries, and containers

| Service | Service | Service |
|---|---|---|
| ![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white) npm | ![PyPI](https://img.shields.io/badge/PyPI-3775A9?logo=pypi&logoColor=white) PyPI | ![Rust](https://img.shields.io/badge/crates.io-000000?logo=rust&logoColor=white) crates.io |
| ![RubyGems](https://img.shields.io/badge/RubyGems-CC342D?logo=rubygems&logoColor=white) RubyGems | ![NuGet](https://img.shields.io/badge/NuGet-004880?logo=nuget&logoColor=white) NuGet | ![Maven](https://img.shields.io/badge/Maven-C71A36?logo=apachemaven&logoColor=white) Maven Central |
| ![Packagist](https://img.shields.io/badge/Packagist-8892BF?logo=packagist&logoColor=white) Packagist | ![Terraform](https://img.shields.io/badge/Terraform-7B42BC?logo=terraform&logoColor=white) Terraform Registry | ![Homebrew](https://img.shields.io/badge/Homebrew-FBB040?logo=homebrew&logoColor=black) Homebrew |
| ![Anaconda](https://img.shields.io/badge/Conda-44A833?logo=anaconda&logoColor=white) Conda | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) Docker Hub | ![Google](https://img.shields.io/badge/deps.dev-4285F4?logo=google&logoColor=white) deps.dev |

#### 🧩 Extensions and marketplaces

| Service | Service | Service |
|---|---|---|
| ![VS Code](https://img.shields.io/badge/VS_Code-007ACC?logo=visualstudiocode&logoColor=white) VS Code Marketplace | ![Firefox](https://img.shields.io/badge/Firefox-FF7139?logo=firefoxbrowser&logoColor=white) Firefox Add-ons | ![Open VSX](https://img.shields.io/badge/Open_VSX-DA70D6?logo=openvscode&logoColor=white) Open VSX |
| ![JetBrains](https://img.shields.io/badge/JetBrains-000000?logo=jetbrains&logoColor=white) JetBrains Marketplace | — | — |

#### 🛡️ Security, monitoring, and funding

| Service | Service | Service |
|---|---|---|
| ![OSV](https://img.shields.io/badge/OSV-2D2D2D?logo=openssf&logoColor=white) OSV.dev | ![UptimeRobot](https://img.shields.io/badge/UptimeRobot-1ABC9C?logo=uptimerobot&logoColor=white) UptimeRobot | ![Pingdom](https://img.shields.io/badge/Pingdom-FFF?logo=pingdom&logoColor=black) Pingdom |
| ![Better Stack](https://img.shields.io/badge/Better_Stack-000000?logo=betterstack&logoColor=white) Better Stack | ![Open Collective](https://img.shields.io/badge/Open_Collective-7F4F24?logo=opencollective&logoColor=white) Open Collective | ![Patreon](https://img.shields.io/badge/Patreon-FF424D?logo=patreon&logoColor=white) Patreon |
| ![JSON](https://img.shields.io/badge/JSON-000000?logo=json&logoColor=white) Public JSON endpoints | 📈 Custom series | 📤 Push-your-own metrics |

## 📄 License and third-party notices

Badgesmith source code is available under the [MIT License](LICENSE). Third-party software and icon assets remain subject to their own licenses; see [NOTICE.md](NOTICE.md). Font Awesome Free and Pro have separate license terms, and brand names and logos belong to their respective owners.
