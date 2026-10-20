# Badgesmith: Build Plan

Working name: **Badgesmith** (rename freely; it appears only in `package.json`, `app/layout.tsx` metadata and the README).
No tests for now, code only. Prototype of the 10 styles lives in `docs/badge-styles-prototype.html`.

## 1. What makes it yours (differs from MichaelCurrin/badge-generator)

| Original | Badgesmith |
|---|---|
| Vue form that builds shields.io URLs | **Self-hosted SVG renderer**: `/b/<style>/<label>/<value>.svg`. No third-party dependency |
| 6 fixed badge types in a wizard | **Source plugins** (static, GitHub, npm, JSON path, sparkline series) behind one `Source` interface |
| shields.io styles only | **10 own styles + light/dark variants + animation + multi-value stacks + icon-first** |
| Copy Markdown | Copy Markdown / HTML / URL / React snippet, **shareable editor state in the URL**, "boards" (saved badge sets, localStorage) |
| Vue / Vue CLI / Yarn | Next.js App Router / Tailwind v4 / pnpm |

## 2. Stack and Next.js optimisations

- Next.js 16 (App Router, Cache Components), React 19, TypeScript strict, Tailwind CSS v4 (CSS-first `@theme` tokens), pnpm.
- **Badge endpoint = Route Handler (Node runtime; edge is deprecated in Next 16)** returning `image/svg+xml` with `Cache-Control: public, s-maxage=…, stale-while-revalidate=…`. Pure string-building renderer, no DOM, so it runs on the edge and is cheap.
- **Live data sources** use `fetch(..., { next: { revalidate } })` so upstream APIs (GitHub, npm) are cached and rate limits protected.
- **Streaming**: the editor page shell is static (PPR / `experimental.ppr` incremental). Slow parts (catalogue grid, live-data previews) are server components wrapped in `<Suspense>` with skeleton fallbacks. Use **route-level `loading.tsx`** only for whole-route waits and **in-component Suspense** for independent widgets. Never wrap the interactive editor in Suspense.
- **Server vs client split**: renderer, catalogue and sources are server only. The editor is one small client island (`"use client"`) that talks to the renderer via URL only, no JSON API needed for preview.
- Editor state lives in the URL (`useSearchParams` / `nuqs`), so every state is shareable and the preview is just an `<img src>`.
- Misc: `next/font` for UI font, `optimizePackageImports`, icons from `simple-icons` imported per-icon on the server only, `generateStaticParams` for catalogue pages, `opengraph-image` generated with the renderer, `robots`/`sitemap` metadata routes.
- Text width: precomputed per-character width table (Verdana-like) in `lib/render/metrics.ts`. No font parsing at runtime.
- Security: strict XML-escaping of all user text, max lengths, colour validation (hex / named allowlist), no user-controlled URLs in SVG `href`.

## 3. Project layout

```
app/
  layout.tsx, page.tsx            # landing + editor shell
  editor/page.tsx                 # editor (client island inside static shell)
  catalogue/page.tsx              # streamed grid
  b/[style]/[label]/[value]/route.ts   # SVG endpoint (edge)
  s/[source]/[...args]/route.ts        # live-source badge endpoint (edge)
  boards/page.tsx
lib/
  render/{index,escape,metrics,colors,types}.ts
  render/styles/{flatplus,gradient,outline,pill,glossy,neon,retro,minimal,ribbon,terminal}.ts
  render/themes.ts                # light/dark variants
  render/animate.ts               # SMIL / CSS animation helpers
  render/stack.ts                 # multi-value badges
  sources/{index,static,github,npm,json,series}.ts
  icons.ts                        # simple-icons lookup
  recipe.ts                       # URL <-> BadgeSpec codec
  snippets.ts                     # markdown / html / url / react output
components/
  editor/*, catalogue/*, ui/*
docs/badge-styles-prototype.html
PLAN.md  PROGRESS.md  CLAUDE.md
```

## 4. Core types (define first, everything depends on them)

```ts
type StyleId = "flatplus"|"gradient"|"outline"|"pill"|"glossy"|"neon"|"retro"|"minimal"|"ribbon"|"terminal";
interface Segment { text: string; color?: string; icon?: string }
interface BadgeSpec {
  style: StyleId;
  segments: Segment[];          // 2 = label/value, 3+ = stacked multi-value
  theme: "light"|"dark"|"auto";
  animate?: "none"|"pulse"|"shimmer"|"blink";
  series?: number[];            // optional sparkline
  link?: string;                // used only by snippet output
}
type Renderer = (spec: BadgeSpec) => string;   // returns SVG
```

## 5. Phases

Each phase is self-contained, ends with a working app and a git commit `phase N: …`. Tick boxes in `PROGRESS.md`.

**Phase 0: Scaffold.** `create-next-app` (TS, Tailwind, App Router, pnpm), strict tsconfig, Tailwind tokens, base layout, `.gitignore`, git init.

**Phase 1: Render core.** types, `escape`, `metrics`, `colors`, `index.ts` dispatcher. Implement `flatplus` end to end. Route handler `/b/...` with cache headers. Verify with curl.

**Phase 2: Remaining 9 styles.** Port from prototype one file each: gradient, outline, pill, glossy, neon, retro, minimal, ribbon, terminal. Registry in `render/index.ts`.

**Phase 3: Themes, icons, stacks.** light/dark/auto (CSS `prefers-color-scheme` inside the SVG), `simple-icons` icon-first badges, N-segment stacked badges.

**Phase 4: Animation and sparkline.** pulse / shimmer / blink via SMIL (works in `<img>`), inline sparkline segment from `series`.

**Phase 5: Sources.** `Source` interface + static, GitHub (stars, forks, release, license, issues), npm (version, downloads), JSON-path (`$.a.b`, own tiny evaluator, no dependency), series. `/s/...` route with `revalidate`.

**Phase 6: Editor UI.** Client island: style picker, segment editor, colour pickers, theme/animation toggles, live preview `<img>`, URL-synced state via recipe codec, snippet tabs with copy.

**Phase 7: Catalogue and boards.** Streamed catalogue (languages/tools from simple-icons) with Suspense skeletons and `generateStaticParams` detail pages. Boards: save/load/export badge sets (localStorage, JSON export).

**Phase 8: Polish and ship.** Landing page showing every style, OG image, metadata routes, a11y pass (`<title>`/`aria-label` in SVG), README, Vercel deploy config.

## 6. Usage-limit safety

- `PROGRESS.md` is the single source of truth: checkbox per task, "Next action" line, decisions log. Update it **after every task**.
- `CLAUDE.md` tells any new session: read `PLAN.md`, then `PROGRESS.md`, continue from "Next action".
- Commit after each task (small commits), so a cut-off never loses more than one task.
- Phases are ordered so the app is shippable after Phase 2 and feature-complete after Phase 7.
- No work depends on conversation memory: types (§4) and layout (§3) are specified here.
