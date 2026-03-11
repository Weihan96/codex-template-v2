# Scaffold Acceptance Criteria

## User-facing criteria

1. Home page (`/`) renders at least one official shadcn component and links to sign-in, sign-up, and Cloudinary smoke paths.
2. Anonymous users are redirected from `/dashboard` to `/sign-in`.
3. Authenticated users can load `/dashboard` and perform todo CRUD with client cache updates.
4. Cloudinary smoke page (`/cloudinary-smoke`) shows configuration state and attempts a sample image render when configured.

## Engineering criteria

1. Decision gates are documented in ADRs under `docs/adr/`.
2. Root-level canonical map is present and used: `app`, `features`, `components/ui`, `lib`, `server`, `actions`, `config`.
3. Bun command path exists for install, migration, seed, dev, lint, typecheck, build, and tests.
4. Playwright smoke tests exist under `tests/e2e/` and run via `bun run test`.
