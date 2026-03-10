# Scaffold Implementation Plan

This plan uses the stacks listed in [stacks.md](./stacks.md) and turns them into an execution sequence for a production-ready scaffold.

## 1) Scope and Target Architecture

Primary baseline:
- Runtime/package manager: Bun
- App framework/UI: Next.js (App Router) + TypeScript + shadcn/ui
- Data fetching model: TanStack Query + Next.js Server Actions
- Database host: Neon Postgres

Selectable tracks (choose one per category before coding):
- ORM track: Prisma **or** Drizzle
- Auth track: Clerk **or** Better Auth (Supabase Auth is a valid alternative if desired)

Optional integrations:
- Redis/cache: Upstash Redis
- File upload: UploadThing
- Media delivery: Cloudinary (via `next-cloudinary`)
- Observability: Sentry
- i18n: Paraglide

## 2) Decision Gates (Must Be Finalized First)

1. ORM: Prisma vs Drizzle
2. Auth: Clerk vs Better Auth vs Supabase Auth
3. Upload stack: UploadThing only vs Cloudinary only vs UploadThing + Cloudinary
4. Redis/cache: include Upstash Redis now or defer
5. i18n: include Paraglide now or defer

Output:
- A short architecture decision record (ADR) for each choice in `docs/adr/`.

Acceptance criteria:
- No unresolved “either/or” dependency in `package.json`.
- One canonical stack path documented for contributors.

## 3) Phase-by-Phase Implementation

## Phase 0: Project Bootstrap

Tasks:
- Initialize project via shadcn + Next.js template path.
- Configure Bun as package manager/runtime.
- Enable strict TypeScript and baseline linting/formatting.
- Create scaffold folders:
  - `app`
  - `features`
  - `components/ui`
  - `lib`
  - `server`
  - `actions`
  - `config`

Deliverables:
- Running Next.js app with shadcn/ui installed.
- Shared config (`eslint`, `prettier`, TypeScript, environment template).

Acceptance criteria:
- `bun run dev` starts successfully.
- One shadcn component renders in `/`.

## Phase 1: Data Layer Foundation

Tasks:
- Provision Neon project and collect connection URLs.
- Add ORM dependencies (Prisma or Drizzle track).
- Implement schema baseline: `User`, `Session`, and one sample domain model (e.g., `Post`).
- Add migration and seed workflow.

Track A (Prisma):
- `prisma init`
- Define `schema.prisma`
- `prisma migrate dev`
- `prisma generate`

Track B (Drizzle):
- Add `drizzle-orm`, `drizzle-kit`, `pg`
- Create `drizzle.config.ts` and schema files
- Generate/apply SQL migrations

Deliverables:
- Working DB client in `server/db`.
- Initial migration + seed script.

Acceptance criteria:
- Local command can create schema and seed without manual SQL edits.
- One API/server action round-trip can read/write sample data.

## Phase 2: Auth and Session Model

Tasks:
- Integrate chosen auth provider.
- Wire auth middleware + protected route group.
- Map auth identity to DB user record.
- Add sign-in/up, sign-out, and route guard examples.

Deliverables:
- Auth provider configured with required env vars.
- `lib/auth` with provider adapter and helpers.

Acceptance criteria:
- Anonymous user is blocked from protected route.
- Authenticated user can access protected route and DB-linked profile.

## Phase 3: App Data Architecture

Tasks:
- Configure TanStack Query provider and hydration boundaries.
- Define query keys and mutation patterns.
- Use Server Actions for writes and critical server-side invariants.
- Add one feature slice end-to-end:
  - list query
  - create/update/delete mutation
  - optimistic update (if suitable)
  - error handling boundaries

Deliverables:
- `lib/query-client.ts`
- Example feature module in `features/*`

Acceptance criteria:
- Feature works with client query cache + server action writes.
- No duplicate data access logic spread across pages/components.

## Phase 4: Optional Platform Integrations

Tasks by integration:
- Upstash: cache helper + one cached read path.
- UploadThing: upload endpoint + component.
- Cloudinary: asset transformation/display pipeline.
- Sentry: initialize SDK + verify error capture.
- Paraglide: one translated route/namespace.

Deliverables:
- Each selected integration has:
  - setup module in `lib/*`
  - env keys in `.env.example`
  - one working example in app UI

Acceptance criteria:
- Each enabled integration passes a smoke test path.
- Disabled integrations are cleanly optional (no hard runtime crash).

## Phase 5: Quality, Security, and CI

Tasks:
- Add unit/integration tests for server actions and data layer.
- Add end-to-end smoke tests for auth + CRUD happy path.
- Add CI pipeline:
  - typecheck
  - lint
  - test
  - build
- Add security baseline:
  - env validation
  - safe headers
  - auth checks for mutations

Deliverables:
- CI workflow config.
- Test suite with minimum smoke coverage.

Acceptance criteria:
- Clean CI on pull request.
- Failing checks block merge.

## Phase 6: Deployment Scaffold

Tasks:
- Configure Vercel project/environment variables.
- Ensure Neon + auth callback URLs are set for preview and production.
- Validate production build + runtime configuration.

Deliverables:
- Successful preview deployment.
- Production-ready environment variable checklist.

Acceptance criteria:
- Preview URL boots with working auth and DB connectivity.
- Error monitoring receives test event in deployed environment.

## 4) Suggested Initial Command Sequence

1. Scaffold app:
   - `bunx shadcn@latest create`
2. Install core data stack:
   - `bun add @tanstack/react-query`
   - `bun add <orm packages based on choice>`
3. Add auth package:
   - `bun add @clerk/nextjs` **or** `bun add better-auth`
4. Add optional integrations as selected:
   - Upstash, UploadThing, Cloudinary, Sentry, Paraglide

## 5) Definition of Done

The scaffold is complete when:
- A new developer can clone, configure `.env`, run migrations, and start the app with one command path.
- Auth-protected CRUD flow works end-to-end against Neon.
- CI validates typecheck/lint/test/build.
- Optional integrations are documented and independently toggleable.

## 6) Recommended Execution Order

1. Phase 0 + Decision Gates
2. Phase 1 (DB/ORM)
3. Phase 2 (Auth)
4. Phase 3 (TanStack Query + Server Actions feature slice)
5. Phase 4 (selected integrations only)
6. Phase 5 and Phase 6
