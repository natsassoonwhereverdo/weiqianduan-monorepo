# Monorepo Architecture

## Goals

- Modern frontend monorepo foundation with fast local feedback.
- Strong consistency for build, lint, typecheck, and release workflows.
- Scalable structure for future shared packages and services.

## Directory Layout

- apps/: deployable frontend applications.
- packages/: shared libraries, configs, and SDKs (future growth area).
- services/: optional non-frontend support services.
- docs/: architecture and contributor documentation.

## Build System

- Workspace manager: pnpm workspaces.
- Task orchestrator: Turbo.
- Caching strategy:
  - Build artifacts are cached.
  - Dev and clean tasks are intentionally uncached.

## Quality Gates

- Lint: Biome checks all JS/TS/CSS/JSON/Markdown-like assets.
- Typecheck: each app has its own typecheck command.
- Build: each app has its own build command.
- Tiered policy:
  - Stable gate (`pnpm check`): enforced in CI for `@apps/jcj-mgr` and `@apps/gendan-client`.
  - Full gate (`pnpm check:full`): runs all apps including incubating projects.
- CI runs lint + stable typecheck + stable build on every PR/push to main.

## Versioning and Release

- Changesets provides explicit release notes and version bumps.
- Internal dependency updates are patch-based by default.

## Scaling Pattern

When adding a new app:
1. Place it under apps/<name>.
2. Ensure scripts include dev/build/lint/typecheck/clean.
3. Keep package name unique and scoped.

When extracting shared logic:
1. Create package under packages/<name>.
2. Export stable public API from index entry.
3. Depend via workspace protocol for local linking.

Current extracted shared package:

- `@repo/shared-utils` in `packages/shared-utils`
  - Shared helpers for cross-app utility usage.
  - First integration completed in `@naotu/frontend`.
