# Scaffold Implementation Plan

This plan is the execution contract for building the repository scaffold. It is intentionally fail-fast and blocks implementation when decision gates are unresolved.

## 1) Preconditions (Must Pass Before Any Scaffold Work)

Required baseline:
- Runtime/package manager: Bun
- App framework/UI: Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Data fetching model: TanStack Query + Next.js Server Actions
- Database host: Neon Postgres

Mandatory decision gates (choose one per gate):
1. ORM: Prisma or Drizzle
2. Auth: Clerk, Better Auth, or Supabase Auth
3. Upload/media: UploadThing only, Cloudinary only, or UploadThing + Cloudinary
4. Redis/cache: include Upstash Redis now, or defer
5. i18n: include Paraglide now, or defer
6. Project map: root-level (`app/*`) or `src/*`

Required artifacts before bootstrap:
- Create `docs/adr/` if missing.
- Record one ADR per gate decision in `docs/adr/`.
- Record one canonical stack path and one canonical project map path.

Hard stop conditions:
- If any gate is unresolved, stop implementation.
- If any required ADR is missing, stop implementation.
- If `package.json` contains unresolved either/or dependencies, stop implementation.

## 2) Locked Bootstrap Sequence

Use this exact bootstrap path:
1. `bunx --bun shadcn@latest init -t next`
2. Configure Bun + strict TypeScript + baseline linting.
3. Add only dependencies required by chosen decisions.

Explicitly disallowed bootstrap path:
- Do not start with `bun create next-app@latest` and then retrofit shadcn.

Acceptance criteria:
- `bun run dev` starts successfully.
- One official shadcn component renders at `/`.
- Chosen project map directories exist and are used consistently.

## 3) Implementation Phases (After Gates + Bootstrap)

### Phase 1: Data Layer Foundation

Tasks:
- Provision Neon and collect connection URLs.
- Add chosen ORM track only.
- Implement baseline schema (`User`, `Session`, one sample domain model).
- Add migration + seed workflow.

Acceptance criteria:
- Local command can create schema and seed without manual SQL edits.
- One server action/API round-trip reads and writes sample data.

### Phase 2: Auth and Session Model

Tasks:
- Integrate chosen auth provider.
- Wire middleware + protected route group.
- Map auth identity to DB user record.

Acceptance criteria:
- Anonymous user is blocked from a protected route.
- Authenticated user can access protected route and profile data.

### Phase 3: App Data Architecture

Tasks:
- Configure TanStack Query provider and hydration boundaries.
- Standardize query keys/mutations.
- Use Server Actions for writes.
- Deliver one feature slice end-to-end (list + CRUD).

Acceptance criteria:
- Feature works with client cache and server writes.
- No duplicated cross-layer data access logic.

### Phase 4: Optional Integrations (Only If Selected)

Candidates:
- Upstash Redis
- UploadThing
- Cloudinary
- Sentry
- Paraglide

Acceptance criteria:
- Every enabled integration has setup module, env keys, and one smoke path.
- Disabled integrations do not cause runtime crashes.

### Phase 5: Quality + CI + Deployment Readiness

Tasks:
- Add/update tests for data layer, server actions, auth path, and CRUD smoke flow.
- Ensure CI runs typecheck, lint, test, and build.
- Validate preview deployment runtime config.

Acceptance criteria:
- CI is green on pull request.
- Preview environment boots with working auth and DB connectivity.

## 4) Verification Checklist (Run on Every Scaffold Iteration)

- `bun run lint`
- `bun run typecheck` (if present)
- `bun run test` (if present)
- `bun run build`
- Playwright smoke path for core user flow

Do not bypass failing checks by removing tests or coverage unless requirements changed.

## 5) Definition of Done

The scaffold is complete when:
- A new developer can clone, configure `.env`, run migrations, and start the app through one documented Bun-first command path.
- Auth-protected CRUD flow works end-to-end against Neon.
- Decision gates are fully documented as ADRs.
- The chosen stack/project map are canonical and consistently applied.
