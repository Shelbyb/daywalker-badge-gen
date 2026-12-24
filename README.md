# Badgesmith

Design and serve your own README badges. Ten styles, live data, themes, sparklines and animation, all rendered by this app as plain SVG.

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4 and TypeScript.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

Optional env vars: `GITHUB_APP_ID`, `GITHUB_APP_INSTALLATION_ID`, and `GITHUB_APP_PRIVATE_KEY` for GitHub App access to private repositories; `GITHUB_TOKEN` remains a local fallback. `NEXT_PUBLIC_SITE_URL` controls sitemap and metadata URLs.

The privacy and legal pages link to `/contact`. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and `TURNSTILE_SECRET_KEY` to enable it. Only the Turnstile site key is public; keep the Resend API key and Turnstile secret server-side. The form validates submissions with Turnstile and sends mail through Resend.

### Private GitHub repositories

Create a GitHub App with read-only repository metadata and Actions permissions, install it only on the repositories you want to expose, and configure its App ID, installation ID, and private key as server-only environment variables. The existing live URLs work unchanged:

```md
![build](https://badge.daywalker.dev/s/github/actions/acme/private-repo.svg)
```

The app token is minted server-side, cached for less than an hour, and is never included in badge URLs or SVG output. Badges themselves are still public to anyone who can request the URL; use a private badge host or an authenticated/signed endpoint if the metric must also be private.

## Badge URLs

Static: `/b/<style>/<label>/<value>[/<value>…].svg`

| Query | Meaning |
|---|---|
| `c` | colours per segment, comma separated hex or names (`,2ea44f` colours only the second) |
| `i` | icon slug per segment ([simple-icons](https://simpleicons.org)), e.g. `github,` |
| `s` | sparkline numbers on the last segment, e.g. `2,4,3,6` |
| `t` | `light`, `dark` or `auto` (default) |
| `a` | `pulse`, `shimmer` or `blink` |
| `lc` | label colour (same as the first value of `c`) |
| `ic` | icon colour, applied to every icon |
| `ts`, `tc` | colour by value: thresholds `50,80` and one more colour than thresholds `red,orange,green` |

Text: `_` is a space, `__` is a literal underscore.

Live: `/s/<source>/<metric>/<args…>?style=pill`

- `/s/github/stars|forks|issues|license|language|last-commit|release/<owner>/<repo>`
- `/s/github/actions/<owner>/<repo>[/<workflow.yml>]` latest workflow run status
- `/s/pypi/version|license|python|downloads/<package>`
- `/s/crates/version|downloads|recent|license/<crate>`
- `/s/codecov/coverage/<owner>/<repo>` (built-in red to green coverage scale)
- `/s/npm/version|downloads|license|types/<package>`
- `/s/json/<label>?url=<https url>&path=$.a.b`
- `/s/series/<label>?v=1,4,2,6`

Styles: `flatplus`, `gradient`, `outline`, `pill`, `glossy`, `neon`, `retro`, `minimal`, `ribbon`, `terminal`.

## Layout

- `lib/render`: pure SVG renderer. One file per style in `styles/`, shared layout in `kit.ts`.
- `lib/sources`: live data sources behind one `Source` interface (`'use cache'` for upstream calls).
- `lib/recipe.ts`: URL to spec codec. `lib/snippets.ts`: Markdown/HTML/URL/React output.
- `app/b`, `app/s`: SVG route handlers. `app/editor`, `app/catalogue`, `app/boards`: UI.

## Notes

- All user text is XML-escaped; colours are validated; `/s/json` only fetches public HTTPS URLs, rejects private DNS results, and does not follow redirects. Keep the edge rate limits and WAF rules in [docs/edge-security.md](docs/edge-security.md) enabled because badge URLs are intentionally public.
- Animations are CSS, so `prefers-reduced-motion` is respected.
- There is no user account system: boards are stored in the browser's local storage, and the site has no server-side personal data or private user workspace to protect with login. A register/login flow would add credential, session, password-reset, and account-recovery attack surface without providing value for the current feature set. Add authentication only when introducing server-persisted boards, private badges, or user-specific integrations.
- Live badges retain the last successful value for up to 24 hours when an upstream service temporarily fails; a trailing `*` indicates a stale value.

## License

Badgesmith source code is available under the [MIT License](LICENSE). Third-party software and icon assets remain subject to their own licenses; see [NOTICE.md](NOTICE.md). In particular, verify Font Awesome Free or Pro licensing for the assets included by each deployment.

## CDN and caching

DigitalOcean App Platform serves the app through Cloudflare, so badges are cached at the edge.

Configure Cloudflare rate limits and managed WAF rules as documented in [docs/edge-security.md](docs/edge-security.md). App Platform's `.do/app.yaml` does not support these edge rules directly.

- `/b/*` (static badges): `max-age` 1 day, `s-maxage` 7 days, stale-while-revalidate and stale-if-error.
- `/s/*` (live data): `max-age` 5 min, `s-maxage` 1 hour.
- Every response has an `ETag`, and `If-None-Match` returns `304`, so README proxies such as GitHub's camo revalidate cheaply.
- Verify with `curl -sI https://badge.daywalker.dev/b/pill/a/b.svg` and look for `cf-cache-status: HIT`.

See `ROADMAP.md` for planned reliability and feature work.

## Icons

`i=<slug>` takes a Font Awesome icon: the full `fa-<family>-<name>` form (`fa-solid-rocket`, `fa-duotone-house`, `fa-sharp-light-bolt`, `fa-brands-github`), `fa-<name>`, or just the name (`rocket`, `github`), which picks the first family that has it (solid, then brands, regular, light, thin, duotone). Older [simple-icons](https://simpleicons.org) slugs still work as a fallback, so existing badge URLs keep rendering. Pick one visually with **Browse** in the editor or on `/icons`.

Font Awesome glyphs are packed at build time by `scripts/fa-pack.mjs` into `fa-data/` (gitignored). The packer uses Pro when it can and Free otherwise.

- **Local:** `FA_SRC=/path/to/node_modules/@fortawesome/fontawesome-pro pnpm fa:pack`
- **Deploy:** `FONTAWESOME_NPM_AUTH_TOKEN` is declared in `.do/app.yaml` as an encrypted **build time** secret; set its value in App Platform (never in git). A missing or rejected token falls back to Free, so the build never fails.
- Pro assets stay out of git. Keep the repository private and check Font Awesome's license terms for hosted use.
