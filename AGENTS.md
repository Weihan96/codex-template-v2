# AGENTS.md

## Purpose

- This file defines execution constraints for AI agents working in this repository.
- Scope is the repository root and all tracked project files.

## Stack contract

- Package manager and task runner: Bun.
  - IMPORTANT: Always use Bun commands. If any instruction mentions `npm`, `npx`, `yarn`, or `pnpm`, translate it to the Bun equivalent instead of running it directly.
- Baseline scaffold stack:
  - Framework: Next.js + TypeScript.
  - Styles: Tailwind CSS.
  - Components: shadcn/ui.
  - Data fetching: TanStack Query.
  - Database host: Neon Postgres.
- Decision gates that must be finalized before scaffold implementation continues:
  - ORM: Prisma or Drizzle.
  - Auth: Clerk, Better Auth, or Supabase Auth.
  - Upload/media: UploadThing only, Cloudinary only, or UploadThing + Cloudinary.
  - Redis/cache: include Upstash Redis now, or defer.
  - i18n: include Paraglide now, or defer.
- Record each gate decision in `docs/adr/` before proceeding.
- After decisions are recorded, keep one canonical stack path and remove unresolved either/or dependencies from `package.json`.
- Optional integrations (only if explicitly selected): Upstash Redis, UploadThing, Cloudinary, Sentry, Paraglide, Vercel deployment.

## Project structure decision gate

- Choose one canonical project map before scaffold implementation proceeds beyond bootstrap.
- Treat root-level `app/*` and `src/*` project maps as equal options.
- Canonical root-level map option:
  - `app`
  - `features`
  - `components/ui`
  - `lib`
  - `server`
  - `actions`
  - `config`
- Canonical `src/*` map option:
  - `src/app`
  - `src/features`
  - `src/components/ui`
  - `src/lib`
  - `src/server`
  - `src/actions`
  - `src/config`
- Once selected, document the decision in `docs/adr/` and apply it consistently.

## Delivery contract

- Keep `bun run lint` passing after every change when the script exists.
- Add or update executable tests and explicit acceptance criteria for user-visible behavior changes.
- Use the repository Playwright suite first for browser verification. Use Codex browser tooling only as supplemental verification.
- Iterate on failures until acceptance criteria pass or code output stops changing.
- Do not bypass failing checks by deleting test coverage unless the requirement itself changed.
- Do not continue scaffold implementation with unresolved stack or structure decision gates.
- Follow phase and acceptance criteria in `docs/scaffold-implementation-plan.md` for current scaffold verification expectations.

## Test ownership

- Repository Playwright tests are the source of truth for browser automation.
- Codex-provided Playwright or Chrome MCP capabilities are runtime tools, not project assets.
- A Codex browser check does not replace committed Playwright specs, config, or criteria updates.

## Skills

- Discoverable project skills live under `.agents/skills/`.
- Do not maintain discoverable skills outside `.agents/skills/`.
- Skill inventory is auto-injected by Codex at runtime. Do not maintain a static `Available skills` list in this file.
- Add or remove skills by changing files under `.agents/skills/`.

## Coding rules

- Keep modules small and composable.
- Prefer explicit typing over inference when it improves readability at boundaries.
- Avoid magic strings for navigation, status, and integration identifiers.
- Put reusable UI in `components`, shared logic in `lib`, and product-specific sections close to the route that uses them, unless the selected canonical map defines the `src/*` locations.
- For UI primitives and patterns, prefer official shadcn components from configured registries (for example `@shadcn`) before writing custom UI.
- When an equivalent registry item exists, do not keep or introduce hand-rolled "shadcn-style" look-alike components.
- Prefer composition and extension of registry components over reimplementing the same primitive behavior.
- If no official/registry component fits a requirement, document that constraint in the change summary before introducing custom UI.
- When adding reusable workflows, create or update a matching skill under `.agents/skills/`.

## Definition of done

- User-facing flow works on desktop and mobile.
- Acceptance criteria are documented.
- Lint, typecheck, and smoke tests are updated with the change.

## Maintenance rules

- Keep all paths and commands in this file valid.
- Remove or update references immediately when files, scripts, or directories are renamed or deleted.
- Put temporary artifacts (including test result files) under `.tmp/`.
- Keep `.tmp/` ignored by git.
