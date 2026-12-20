# Badgesmith: instructions for any session

1. Read `PLAN.md` (design, types, layout), then `PROGRESS.md`.
2. Continue from the "Next action" line. Do one task at a time.
3. After each task: tick its box in `PROGRESS.md`, update "Next action", and `git commit`.
4. No tests (user decision). Prefer Server Components, Suspense for independent slow widgets, edge route handlers for SVG.
5. Keep all user text XML-escaped in the renderer. Never interpolate raw input into SVG.

6. This is Next 16: read node_modules/next/dist/docs before using Next APIs (see AGENTS.md). Edge runtime is deprecated, use Node route handlers.
7. Keep session context under ~200k tokens; subagents (same model, 200k max) are allowed for bulk, self-contained work.

## Repo rules (apply to every session)

8. No AI contributors. The only contributor is Shelby Brayton (plus `dependabot[bot]`). Never add `Co-authored-by` trailers, "Generated with" lines, or author names for any AI tool (Claude, Junie, Cursor, Gemini, Copilot, etc.) to commits, PRs, or files.
9. Never commit or push directly to `main`. Work on a branch and open a PR. The owner may bypass the approval requirement only.
10. Dependency updates: one PR for minor and patch updates, a separate PR for major updates. See `CONTRIBUTING.md`.
