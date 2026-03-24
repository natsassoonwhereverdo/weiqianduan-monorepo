# honglanqishi Frontend Monorepo

High-standard frontend monorepo focused on modern tooling, performance, scalability, and maintainability.

## Included Apps

- apps/jcj-mgr (from honglanqishi/JCJ-mgr, Vue 3 + Vite)
- apps/naotu-frontend (from honglanqishi/naotu/frontend, Next.js)
- apps/gendan-client (from honglanqishi/gendan/client, React + Vite)

## Tech Stack

- Workspace management: pnpm workspaces
- Task orchestration and cache: Turbo
- Lint/format baseline: Biome
- Versioning and changelogs: Changesets
- CI quality gates: GitHub Actions

## Workspace Structure

- apps/: production applications
- packages/: shared packages and configs
- services/: optional service layer
- docs/: architecture and contributor docs

## Quick Start

```bash
pnpm install
pnpm dev
```

Run specific app:

```bash
pnpm dev:jcj
pnpm dev:naotu
pnpm dev:gendan
```

## Quality and Build

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm check
```

Full gate for all apps (including incubating apps):

```bash
pnpm check:full
```

## Release Workflow

```bash
pnpm changeset
pnpm version-packages
pnpm release
```

## Engineering Rules

- Every app should expose: dev, build, lint, typecheck, clean.
- New shared code should be extracted into packages/.
- Keep CI green: stable gate (lint + stable typecheck + stable build) is mandatory.

## Documentation

- docs/architecture.md
- docs/contributing.md
