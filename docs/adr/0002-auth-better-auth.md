# ADR 0002: Auth Selection - Better Auth

- Date: 2026-03-10
- Status: Accepted
- Decision gate: Auth

## Context
The scaffold requires one auth provider decision among Clerk, Better Auth, or Supabase Auth.

## Decision
Use **Better Auth** as the canonical authentication provider.

## Consequences
- Include only Better Auth packages and local integration modules.
- Implement middleware and protected routes using Better Auth session checks.
- Do not include Clerk or Supabase Auth dependencies.
