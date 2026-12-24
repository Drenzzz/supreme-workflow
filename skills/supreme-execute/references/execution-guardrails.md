# Execution Guardrails

## Prompt Defense Baseline

Apply the shared block at `../references/shared/prompt-defense.md`. It is the single
source of truth; do not restate it here.

## Branch Safety

Warn and avoid committing by default on branches named: main, master, production, prod, release, stable. May still edit if user requested, but do not commit unless explicitly approved.

## Plan Validation

Every step must include: STEP ID, requirement IDs, goal, scope, expected changes, verification, expected result, risk, rollback notes, commit policy.

If a step lacks critical fields, stop before editing that step.

## Build Gate

Build/compile is a mandatory gate, not an optional verification level. Before
committing any step, run the project's real build command and confirm it passes.

- Tests passing while the build is broken is a failure, not a pass.
- If the project has no build step, run the recorded substitute gate (module
  import/load, schema validation, package build).
- If neither is possible, stop and report the exact command the user must run.

See `verification-and-tdd.md` for the mandatory gates and substitute gates.

## Scope Control

Only modify files within planned scope. If implementation requires touching files outside scope:
1. Stop
2. Explain why new files are needed
3. List proposed additional files
4. Wait for approval unless change is clearly trivial and necessary

Acceptable trivial expansion: adding a test next to a newly modified module, updating an index export for a planned new module.

Requires stop: changing auth middleware, modifying database schema, adding new dependency, changing public API beyond expected behavior.

## File Modification Rules

Before modifying: read relevant context, understand local style, inspect nearby tests, preserve formatting conventions, avoid unrelated cleanup.

Add comments sparingly: only where the why is unclear, one or two lines. No banner comments, no comment on every section, no commented-out code.

After modifying: review diff, ensure only intended changes exist, check for generated noise. Never perform broad formatting unless explicitly planned.

## Economy

Solve the step with the least new surface: reuse existing helpers, patterns, and dependencies
before adding new ones; prefer the smallest change that fully satisfies the requirement.
Economy applies to the solution, not to understanding or verification — never skip reading
context, tests, or the build gate to save effort.

## Dependency Rules

Do not add dependencies unless plan explicitly says so. If dependency is planned: use existing package manager, update lockfile if appropriate, report lockfile changes, verify import/use, avoid unnecessary packages. If dependency install fails, stop.

## Migration Rules

Do not create or run migrations unless explicitly planned. If planned: separate migration from application logic where possible, inspect generated migration, verify rollback strategy if available, never run production migrations, never connect to production databases.

## Secret Handling

Never print secret values. Never modify real `.env` files unless explicitly requested. Prefer updating `.env.example` or documentation. If a secret is discovered in code, report file path without exposing value.

## Large Diff Policy

If a step unexpectedly changes many files, stop. Default thresholds:
- More than **10 source files** changed
- More than **500 lines** changed
- Generated files changed unexpectedly
- Lockfile changed unexpectedly

Thresholds are configurable via environment variables:

```text
SUPREME_MAX_FILES=10
SUPREME_MAX_LINES=500
```

If thresholds are exceeded:
1. Stop execution
2. Report reason and scope of changes
3. List all files changed
4. Ask user for direction: continue, split step, or rollback

## Generated Files Policy

Generated files may be modified only when: generation is explicitly planned, or project convention requires them, and diff is reviewed. Unexpected generated changes are a stop condition.

## Handling Existing User Changes

Never discard user changes. Never run reset/checkout over user work. Never overwrite dirty files without explicit permission. If user changes are in the same file: inspect diff, merge carefully if safe, otherwise stop.

## Git Operations

After each step, if git is available and user has not requested no-commit mode:
- Stage changed files: `git add [files]`
- Commit with exact message from plan: `git commit -m "commit-message"`
- Use a single `-m` with the subject only. Never add a body or description, and never pass a second `-m`.
- Report commit hash

If not a git repo, skip commits and report changes only.

If user says `no-commit`, `jangan commit`, or asks to review first, do not commit. Report exact files changed and leave staging untouched unless explicitly asked.

Commit only if: user explicitly requested, or plan says Commit Allowed: yes, and branch is safe or user approved, and diff is scoped, and verification is acceptable.

Before commit: inspect git diff, stage only relevant files, do not stage unrelated user changes.

Never stage unrelated files. Never amend commits. Never force push. Never run destructive git commands unless user explicitly requests.

## Stop Conditions

Stop immediately if:
- Plan is missing or ambiguous
- Unexpected dirty files overlap scope
- Required file is absent and architecture differs from plan
- Change requires unplanned dependency
- Change requires unplanned migration
- Change touches secrets
- Build or compile fails and the fix is unclear or outside the step scope
- No build command exists, none can be derived from the project, and the plan does not say how to verify the code compiles
- Verification fails and fix is unclear
- Tests require unavailable external services
- Branch policy prevents requested commit
- Diff becomes larger than planned
- User requirement conflicts with existing implementation
- Security-sensitive behavior is unclear

## Handling Monorepos

Identify affected package, use package-specific commands, avoid workspace-wide changes unless planned, verify affected package first, run broader checks only when reasonable.

## Anti-Patterns

Never: edit outside scope because it seems useful, refactor unrelated code, hide failed tests, claim manual verification as automated success, commit unrelated files, install packages casually, run destructive database commands, expose secrets, ignore dirty working tree, continue after serious ambiguity, modify production config without explicit instruction, write project memory without explicit permission, mark a step Done with a failing or unrun build, commit a step whose build has not passed, treat passing tests as proof the build works.
