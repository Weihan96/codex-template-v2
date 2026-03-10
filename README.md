# codex-template-v2

Template workspace for building a Bun-first Next.js scaffold with TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, and Neon Postgres.

This repository is currently focused on planning and decision gates before full scaffold implementation.

## Set Codex Project Trust (Manual Config Helper)

If your Codex app does not provide a trust UI action, run the helper script to add/update:

- `[projects."<absolute-project-path>"]`
- `trust_level = "trusted"`

in `~/.codex/config.toml`.

## Critical Step: Restart Codex

**You must restart Codex Desktop after changing trust settings in `~/.codex/config.toml`.**

If you skip restart, the current app session may continue using stale trust state and scaffolding actions can fail or run with unexpected permission options.

### Usage

From this repository root:

```bash
bash scripts/codex-trust.sh
```

For a specific project path:

```bash
bash scripts/codex-trust.sh --project-path /absolute/project/path
```

For a custom Codex config path:

```bash
bash scripts/codex-trust.sh --config /path/to/config.toml
```

To untrust (remove this project's trust section):

```bash
bash scripts/codex-trust.sh --unset
```

### Verify

```bash
PROJECT_PATH="$(pwd -P)"
grep -nF "[projects.\"$PROJECT_PATH\"]" ~/.codex/config.toml
```
