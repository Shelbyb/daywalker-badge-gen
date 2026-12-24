# Contributing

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

## Releases

Merging a pull request into `main` runs the release workflow. It creates the next patch-style semantic version tag and a GitHub Release whose notes are generated from the pull requests and commits since the previous tag. DigitalOcean deployments are triggered only from those release tags.
