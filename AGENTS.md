# Agent instructions

## Working rules

- Keep changes within the requested scope and review the final diff for
  unrelated edits.
- Read the relevant guide in `doc/` before substantial backend, frontend, or
  architecture changes.
- Preserve existing HTTP contracts, authorization, and data-processing
  invariants unless a task explicitly changes them.
- Update tests and documentation when behavior or architecture changes.

Before backend changes, consult `doc/backend.md`. Before frontend changes,
consult `doc/frontend.md`. For cross-cutting changes, consult the relevant
architecture documentation in `doc/`.

## Backend rules

- Keep domain, application, and infrastructure responsibilities consistent
  with the existing structure; use `bootstrap.rs` to compose implementations.
- HTTP handlers should validate/translate transport data and delegate
  application workflows to `application/`.
- Treat uploads and parser metadata as untrusted. Enforce size limits before
  allocation/materialisation and validate dimensions and indexes.
- Use checked or saturating arithmetic for sizes derived from input. Reject
  overflow and values beyond application or file-format limits.
- Avoid `unsafe`, raw-pointer copies, and manual C-string construction. If
  `unsafe` is necessary, isolate it and document its safety invariants.
- Keep external integrations testable without live credentials or network
  access.
- Run the backend formatting, test, and lint checks documented in
  `doc/backend.md` after relevant changes.

## Frontend rules

- Follow the existing component, route, and API-service structure.
- Keep secrets and provider credentials out of browser code and client-side
  configuration.
- Run the frontend typecheck and lint after frontend changes.

These are project working rules, not permission for unrelated rewrites.
