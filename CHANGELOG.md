# Changelog

Release workflows generate each release section from the pull requests and commits since the previous tag.

## Unreleased

### Added

- Added the encrypted persistence foundation and GitHub OAuth connect/callback flow for multi-user accounts.
- Added database-backed OAuth state and sessions with secure, HTTP-only cookies.
- Added a `code coverage` test command with a 90% overall threshold and an 80% minimum branch threshold, enforced in CI.
- Added server-side session lookup and logout with hashed session tokens.
- Added the schema and token primitives for revocable private badge URLs.
- Added an authenticated private-badge creation endpoint that returns a revocable opaque URL.
- Synced GitHub App installations during OAuth callback so users can create badges for installations they can access.

