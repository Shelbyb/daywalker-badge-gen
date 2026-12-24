# Progress

**Next action:** CI/release pnpm setup and clean typecheck fixed. Optional follow-ups: deploy config (vercel), richer OG image, tests, rename project.

Update this file after every task. Commit after every task.

## Maintenance
- [x] Fix conflicting pnpm versions in CI and release workflows
- [x] Generate Next.js route types before typechecking

## Phase 0: Scaffold
- [x] create-next-app (TS, Tailwind v4, App Router, pnpm)
- [x] strict tsconfig, Tailwind theme tokens, base layout
- [x] git init + first commit

## Phase 1: Render core
- [x] lib/render/types.ts, escape.ts, colors.ts
- [x] lib/render/metrics.ts (char width table)
- [x] flatplus style + render/index.ts dispatcher
- [x] app/b/[style]/[label]/[value]/route.ts (edge, cache headers)
- [x] curl check

## Phase 2: Remaining styles
- [x] gradient
- [x] outline
- [x] pill
- [x] glossy
- [x] neon
- [x] retro
- [x] minimal
- [x] ribbon
- [x] terminal

## Phase 3: Themes, icons, stacks
- [x] light/dark/auto
- [x] simple-icons icon-first badges
- [x] N-segment stacks

## Phase 4: Animation and sparkline
- [x] pulse / shimmer / blink
- [x] sparkline segment

## Phase 5: Sources
- [x] Source interface + static
- [x] github
- [x] npm
- [x] json-path evaluator + source
- [x] series source
- [x] app/s/[source]/[...args]/route.ts with revalidate

## Phase 6: Editor UI
- [x] recipe.ts codec (URL <-> BadgeSpec)
- [x] editor client island + live preview
- [x] snippets.ts + copy tabs (md / html / url / react)

## Phase 7: Catalogue and boards
- [x] streamed catalogue with Suspense skeletons
- [x] catalogue detail pages (generateStaticParams)
- [x] boards (localStorage + JSON export)

## Phase 8: Polish
- [x] landing page showing all styles
- [x] OG image, robots, sitemap
- [x] a11y pass on SVG output
- [x] README + deploy config

## Decisions log
- Name: Badgesmith (working title).
- No tests for now (user decision).
- Styles prototype: docs/badge-styles-prototype.html
- Scaffold is Next 16.4 with Cache Components (`cacheComponents: true`) and Turbopack. Edge runtime is DEPRECATED in this version: route handlers use the Node runtime (pure-string renderer is still cheap) with Cache-Control headers. Use `use cache` + `cacheLife` for source fetches. Read node_modules/next/dist/docs before using Next APIs (AGENTS.md).
- Work is on branch feat/badgesmith-build.
- recipe.ts (URL<->spec codec), icons.ts and themes.ts were built in Phase 1 (needed by the route). Icons (Phase 3 task) and sparkline rendering are already in kit.ts.
- Route is /b/[style]/[...parts] ; query: c colours, i icons, s series, t theme, a animation, l link.
- Git: local commit.gpgsign=false set (SSH signing key missing on this machine).
- Phase 3 features (themes, icons, N-segment stacks) landed in Phases 1-2 via kit.ts/themes.ts. Home page currently is a style gallery using <img> tags.
- Sources route: /s/[source]/[metric]/[[...args]] with ?style= plus the usual c/i/s/t/a options. json source blocks non-public URLs (https only, no IPs/localhost, no redirects); DNS-rebinding not handled, fine for a hosted service behind a platform firewall, note for README.
- Animations are CSS (not SMIL) so prefers-reduced-motion is honoured.
- After adding new route files, restart `next dev` (HMR missed a new export once).
- Phase 7-8 done. `pnpm build` passes (PPR on /editor, /catalogue, /catalogue/[slug]); prod smoke-tested.
- Visual polish pass done: pill/outline value text now theme-aware via StyleOut.css + themes.themed().
- Deploy: Docker standalone image on DO App Platform (.do/app.yaml, Dockerfile, /healthz), site https://badge.daywalker.dev.
- Added: GitHub Actions status, PyPI, crates.io, Codecov sources; lc/ic/ts/tc options (label colour, icon colour, colour-by-value scales); editor UI for them. Remaining gaps live in UNSUPPORTED.local.md (gitignored).
