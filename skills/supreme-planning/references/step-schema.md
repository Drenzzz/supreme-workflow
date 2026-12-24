# Step Schema and Refinement

## Prompt Defense Baseline

Apply the shared block at `../references/shared/prompt-defense.md`. It is the single
source of truth; do not restate it here.

## Step Atomicity

A good step changes one behavior or one infrastructure capability.

Good: "Add password reset token model", "Add login endpoint validation tests", "Implement session expiry enforcement."

Bad: "Build all auth", "Refactor backend and add login", "Fix everything."

## Ordering Rules

Order steps by dependency:
1. Tests or characterization if existing behavior is risky
2. Data model/config prerequisites
3. Core domain logic
4. API/interface layer
5. UI layer
6. Integration glue
7. Verification hardening
8. Documentation if required

Do not put large refactors before behavior unless required.

## Refine and De-Risk the Plan

This skill includes `supreme-refine`. Before presenting the final plan, refine using these gates:

- **Coverage gate**: every `partial`/`missing` requirement and relevant review finding is covered by at least one step, or explicitly deferred.
- **Atomicity gate**: split steps that mix unrelated concerns; merge steps too small to verify independently.
- **Dependency gate**: schema/config/foundation work comes before API/UI/integration work; tests placed where they provide useful RED/GREEN evidence.
- **Verification gate**: every step has a concrete verification command; it must name the build/compile command or a substitute gate, not only a test or manual check.
- **Risk gate**: high-risk changes include rollback notes, migration notes, or a smaller staged path.
- **Scope gate**: include an explicit out-of-scope list to prevent implementation drift.
- **Basis gate**: every step's `Audit Basis` references a real `FIND-XXX` from the audit, or states why no finding applies.

`supreme-refine` is the refinement mode of this skill, not a separate skill.
Activate it when the user asks to refine, improve, or re-review an existing plan.
Preserve valid steps, fix weak steps, reorder dependencies, add missing
verification, and mark what changed. Do not restart from scratch.

## Step Schema

Each execution-ready step must use this schema:

```markdown
### STEP-001: Short action title

- **Requirement IDs**: [REQ-001, REQ-002]
- **Goal**: One sentence.
- **Audit Basis**: [FIND-001, FIND-002 — or the audit status reference]
- **Conflicts**: [CF-001 or none]
- **Scope**: [files or modules likely affected]
- **Expected Changes**: [specific changes to make]
- **Out of Scope**: [explicitly excluded changes]
- **Dependencies**: [previous steps or external assumptions]
- **RED Check**: [test expected to fail first / not applicable + reason]
- **GREEN Verification**: [command(s) — must include the build/compile command]
- **Build Command**: [exact build/compile command, or the substitute gate]
- **Test IDs**: [TEST-001 or none]
- **Expected Result**: [what proves the step is complete]
- **Risk**: [low/medium/high + why]
- **Rollback/Recovery**: [how to undo if step fails]
- **Commit Message**: [conventional commit style]
- **Commit Allowed**: [yes / no / requires user approval]
```

`Audit Basis` must reference a real `FIND-XXX` produced by `supreme-audit`. Do not
invent finding IDs. Use the shared ID registry at
`../references/shared/id-registry.md`.

## Verification Hierarchy

1. Build / compile (mandatory gate — see `supreme-execute`)
2. Unit tests
3. Integration tests
4. End-to-end tests
5. Typecheck
6. Lint
7. Manual checks

Manual verification must not be the only verification for critical business logic unless automated testing is impossible. A passing test suite does not replace a passing build.

## Commit Policy

Planning may recommend commit messages, but execution must not commit unless:
- User explicitly requested commits, or
- Plan explicitly sets Commit Allowed: yes, and
- Preflight confirms safe branch and clean scope

For risky work, set Commit Allowed: requires user approval. Risky work includes: database migrations, auth/security changes, payment logic, destructive data behavior, large refactors, dependency additions, generated files.

## Anti-Patterns

Avoid: planning broad rewrites, mixing refactor and feature behavior, creating vague steps, omitting verification, assuming dependency installation is allowed, hiding migrations, planning work for Done requirements, creating steps without requirement IDs, saying "update relevant files" without naming likely scope.
