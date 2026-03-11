# ADR 0006: Canonical Project Map - Root Level

- Date: 2026-03-10
- Status: Accepted
- Decision gate: Project map

## Context
The scaffold requires one canonical project structure path.

## Decision
Use the **root-level map**:
- `app`
- `features`
- `components/ui`
- `lib`
- `server`
- `actions`
- `config`

## Consequences
- All new modules follow the root-level map.
- Avoid parallel `src/*` map to prevent split architecture.
