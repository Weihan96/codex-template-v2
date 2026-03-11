# codex-template-v2

Bun-first scaffold for:
- Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- TanStack Query + Next.js Server Actions
- Neon Postgres + Drizzle ORM
- Better Auth
- Cloudinary (selected media integration)

## Decision Gates

All required gate decisions are recorded in [`docs/adr/`](docs/adr):
- ORM: Drizzle
- Auth: Better Auth
- Media: Cloudinary only
- Redis/cache: deferred
- i18n: deferred
- Project map: root-level

## Quickstart (Bun-first)

1. Install dependencies:

```bash
bun install
```

2. Copy environment template and fill values:

```bash
cp .env.example .env
```

3. Generate and run DB migrations:

```bash
bun run db:generate
bun run db:migrate
```

4. (Optional) Seed sample data:

```bash
bun run db:seed
```

5. Start development server:

```bash
bun run dev
```

## Auth + CRUD Flow

- Public landing: `/`
- Sign in: `/sign-in`
- Sign up: `/sign-up`
- Protected dashboard (CRUD todos): `/dashboard`
- Cloudinary smoke path: `/cloudinary-smoke`

## Verification Commands

```bash
bun run lint
bun run typecheck
bun run build
bun run test
```

## Database Scripts

```bash
bun run db:generate
bun run db:migrate
bun run db:push
bun run db:seed
bun run auth:migrate
```

## CI

CI is defined in `.github/workflows/ci.yml` and runs lint, typecheck, build, and Playwright smoke tests.
