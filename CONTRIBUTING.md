# Contributing

## Contributors

- The only human contributor to this repository is Shelby Brayton.
- No AI tool, agent or assistant may be listed as a contributor or author. That includes Claude, Junie, Cursor, Gemini, Copilot, ChatGPT, Codex, Aider and similar tools.
- Commits must not contain `Co-authored-by:` trailers or "Generated with" lines naming an AI tool. The repository ruleset rejects pushes that do.
- Dependabot (`dependabot[bot]`) is the only bot allowed as a contributor.

## Branches and merges

- `main` is protected. Nobody commits or pushes directly to it, including the owner.
- Every change lands through a pull request from a branch.
- Force pushes and deleting `main` are blocked.
- A pull request needs one approving review. The repository owner may bypass that requirement to merge their own pull requests. The bypass covers pull request approval only; it never allows direct pushes to `main`.
- Dependency updates are grouped: one pull request for minor and patch updates, and a separate pull request for major updates.

## Before opening a pull request

- `pnpm install`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`

See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.
