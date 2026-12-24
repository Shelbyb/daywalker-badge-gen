## Summary

<!-- What changed and why? Link related issues or discussions. -->

## Release impact

Select exactly one release label on this MR:

- `major` — breaking changes or major product milestones
- `minor` — backwards-compatible features
- `patch` — fixes, documentation, maintenance, or dependency updates

<!-- The CI workflow rejects MRs without exactly one of these labels. -->

## Changelog

<!-- Describe the user-facing change. The release workflow includes this MR description in the generated changelog. -->

## Verification

- [ ] Lint passed (`pnpm lint`)
- [ ] Tests passed (`pnpm test`)
- [ ] Typecheck passed (`pnpm typecheck`)
- [ ] Coverage passed (`pnpm test:coverage`)
- [ ] Production build passed (`pnpm build`)
- [ ] Dependency audit reviewed

## Security and operations

- [ ] No secrets, credentials, or private deployment configuration were committed
- [ ] Security, authentication, authorization, rate limiting, or data-handling changes are documented
- [ ] Environment variables and deployment changes are documented
- [ ] Database migrations or rollback steps are included, if applicable

## Reviewer checklist

- [ ] The MR title and description clearly explain the change
- [ ] The correct `major`, `minor`, or `patch` label is applied
- [ ] Tests cover new behavior and regressions
