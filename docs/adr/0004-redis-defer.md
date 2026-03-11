# ADR 0004: Redis/Cache Selection - Defer Upstash Redis

- Date: 2026-03-10
- Status: Accepted
- Decision gate: Redis/cache

## Context
Upstash Redis can be included now or deferred.

## Decision
**Defer Upstash Redis** for initial scaffold.

## Consequences
- No Upstash Redis dependencies in canonical scaffold.
- Add explicit extension point for future cache integration.
