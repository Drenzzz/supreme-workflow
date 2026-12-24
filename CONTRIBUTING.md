# Contributing

Thanks for improving supreme-workflow. Changes stay small, evidence-backed,
and in the style of the file they touch.

## Before you open a PR

1. Run the repo guardrails and the installer smoke test:

```bash
node scripts/check-repo.mjs
cd cli && npm ci && npm test
```

2. If you touched `skills/`, re-run `node cli/scripts/sync-skills.mjs` so
   `cli/skills/` staging matches; do not hand-edit generated files.
3. Keep every skill self-contained: shared rules belong in
   `references/shared/` (vendored per skill), never in a parent folder.
4. Do not add `supreme-*` names that are modes rather than folder skills.
5. Match the language rules in `references/shared/document-quality.md`: no
   absolute claims, no invented metrics, one term per concept.

## Pull requests

- One concern per PR; say what changed and how you verified it.
- Bump the version in `package.json`, `cli/package.json`, and every plugin
  manifest together (the guardrails script checks they match).
- Do not rename published skill folders or IDs without a migration note.
