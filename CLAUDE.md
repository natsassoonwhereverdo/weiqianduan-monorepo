# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a frontend monorepo (`honglanqishi-frontend-monorepo`) with three applications using different frameworks, managed by pnpm workspaces and Turbo.

## Tech Stack

- **Workspace**: pnpm 10+ with workspaces
- **Task Orchestration**: Turbo (caches build outputs; dev/clean are uncached)
- **Linting/Formatting**: Biome (lineWidth: 100, space indent, 2 spaces)
- **Versioning**: Changesets with conventional commits
- **Pre-commit hooks**: Husky + lint-staged

## Apps

| App | Framework | Build Tool | Path |
|-----|-----------|------------|------|
| `@apps/jcj-mgr` | Vue 3 | Vite | apps/jcj-mgr |
| `@naotu/frontend` | Next.js 15 (React 19) | Next.js | apps/naotu-frontend |
| `@apps/gendan-client` | React 18 | Vite | apps/gendan-client |

## Shared Packages

- `@repo/shared-utils` at `packages/shared-utils` - shared cross-app utilities

## Common Commands

```bash
# Install dependencies
pnpm install

# Run all dev servers (Turbo parallel)
pnpm dev

# Run specific app dev server
pnpm dev:jcj      # Vue app
pnpm dev:naotu    # Next.js app
pnpm dev:gendan   # React app

# Quality checks (stable gate: jcj-mgr + gendan-client)
pnpm lint
pnpm typecheck
pnpm build
pnpm check        # lint + typecheck + build

# Full quality gate (all apps including naotu-frontend)
pnpm check:full

# Format code
pnpm format               # write changes
pnpm format:check        # check only

# Clean build artifacts
pnpm clean

# Release workflow
pnpm changeset            # create changeset
pnpm version-packages     # bump versions
pnpm release              # publish
```

## Architecture Notes

### Tiered Quality Gates
- **Stable gate** (`pnpm check`): Enforced in CI for `@apps/jcj-mgr` and `@apps/gendan-client`
- **Full gate** (`pnpm check:full`): All apps including incubating `@naotu/frontend`

### Turbo Pipeline
- Build tasks depend on `^build` (dependencies build first)
- Outputs cached: `dist/**`, `.next/**`, `build/**`
- Dev is persistent and uncached
- Clean is uncached

### App Script Contract
Each app must expose: `dev`, `build`, `lint`, `typecheck`, `clean`.

## Commit Conventions

Enforced by commitlint with `@commitlint/config-conventional`:

```
feat(<app>): add new feature
fix(<app>): correct bug
chore(<app>): maintenance
```

Examples:
- `feat(naotu): add desktop bridge suspense boundary`
- `fix(jcj): correct form validate callback typing`

## Adding New Apps

1. Place under `apps/<name>`
2. Include scripts: `dev`, `build`, `lint`, `typecheck`, `clean`
3. Use unique scoped package name (e.g., `@apps/my-app`)

## Adding Shared Logic

1. Create package under `packages/<name>`
2. Export stable API from `index` entry
3. Depend via `workspace:*` protocol (e.g., `@repo/shared-utils`: `workspace:*`)

## Code Style

Biome is the baseline linter/formatter:
- Line width: 100 characters
- Indent: 2 spaces
- Import organization enabled (`"assist.actions.source.organizeImports": "on"`)
