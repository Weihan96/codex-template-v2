# ADR 0007: Canonical Stack Path

- Date: 2026-03-10
- Status: Accepted

## Decision
Adopt this canonical stack path for scaffold implementation:
- Runtime/package manager: Bun
- Framework/UI: Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Data architecture: TanStack Query + Next.js Server Actions
- Database host: Neon Postgres
- ORM: Drizzle
- Auth: Better Auth
- Media: Cloudinary only
- Redis/cache: Deferred
- i18n: Deferred
- Project map: root-level (`app/*` and root feature directories)

## Consequences
- Remove unresolved either/or dependencies from `package.json`.
- Scaffold implementation proceeds only on this path.
