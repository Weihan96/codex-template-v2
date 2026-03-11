# ADR 0001: ORM Selection - Drizzle

- Date: 2026-03-10
- Status: Accepted
- Decision gate: ORM

## Context
The scaffold requires a single ORM path, with Neon Postgres as the database host and Bun as the package manager/runtime.

## Decision
Use **Drizzle ORM** as the canonical ORM.

## Consequences
- Include only Drizzle dependencies (`drizzle-orm`, `drizzle-kit`, `postgres`).
- Maintain schema and migrations with Drizzle config and SQL migrations.
- Do not include Prisma dependencies or Prisma config.
