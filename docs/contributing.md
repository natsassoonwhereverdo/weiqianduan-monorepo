# Contributing Guide

## Prerequisites

- Node.js 20+
- pnpm 10+

## Setup

```bash
pnpm install
```

## Development

Run all dev servers managed by Turbo:

```bash
pnpm dev
```

Run one app:

```bash
pnpm dev:jcj
pnpm dev:naotu
pnpm dev:gendan
```

## Quality Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm check
```

Run full gate for all apps:

```bash
pnpm check:full
```

## Commit Workflow

This repo enforces commit quality gates:

- `pre-commit`: runs `lint-staged`.
- `commit-msg`: runs `commitlint` with conventional commits.

Examples:

- `feat(naotu): add desktop bridge suspense boundary`
- `fix(jcj): correct form validate callback typing`

## Release Workflow

Create a changeset for meaningful changes:

```bash
pnpm changeset
```

Version packages before release:

```bash
pnpm version-packages
```

## App Script Contract

Each workspace app should provide:

- dev
- build
- lint
- typecheck
- clean

This contract keeps Turbo pipelines and CI consistent.
