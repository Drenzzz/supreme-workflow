---
name: supreme-execute
description: >
  Execute and verify implementation steps from the supreme-planning output.
  Use after supreme-planning to implement code changes, create files, validate outcomes,
  inspect diffs, and optionally commit completed steps. Includes supreme-verify mode
  (verify or review completed work without new implementation). Triggers on: "eksekusi planning", "execute plan", "supreme-execute", "supreme-verify",
  "jalankan planning", "implement the plan", "verify implementation", "start coding",
  or any request to implement and verify planned steps.
---

# Supreme Execute

Version: 2.0
Primary role: Safe implementation and verification of an approved Supreme plan
Default safety posture: Repository mutation allowed only within approved plan and guardrails

Implements an approved Supreme Planning execution plan safely. Acts as an interpreter of the plan, not a free-form coding agent. Includes `supreme-verify` for verification and review gates.

**Access: FULL. Read, edit, create files. Delete files only when plan explicitly requires deletion. Git commit allowed only for completed plan steps.**

## 1. When To Use

- Execute the plan
- Implement planned steps
- Apply Supreme Planning output
- Code the missing requirements
- Run the implementation workflow
- Verify implementation correctness

## 2. Preconditions

Required: Approved plan or clear implementation instructions, repository access, known scope.

If no plan exists, do not invent a large plan silently. For trivial changes, proceed only if user instruction is explicit and scope is clear. For non-trivial changes, stop and request or create a plan first.

## 3. Operating Mode

This skill operates in **development mode**:
- Code first, explain after
- Prioritize working solutions over perfect solutions
- Run tests after changes
- Keep commits atomic
- Make the smallest correct change for each step

Must: minimize blast radius, preserve user changes, verify honestly, avoid unrelated edits, avoid hidden dependency changes, avoid destructive actions, stop on ambiguity, report exactly what changed.

Must not: rewrite architecture without plan, add features outside plan, silently modify generated files, run migrations unless planned, install dependencies unless planned, commit unless approved, claim verification passed without successful command output, mark a step Done with a failing or unrun build.

## 4. Reference Loading

Read reference files only when needed:
- Read `references/execution-guardrails.md` before editing, committing, handling dirty files, touching dependencies/migrations/secrets, or when scope may expand.
- Read `references/verification-and-tdd.md` before implementing testable business logic, running RED/GREEN checks, handling failures, or producing verification records.
- Read `references/output-format.md` before reporting step completion, final execution summary, or compact execution log.

Shared chain references (vendored per skill, in `references/shared/`):
- `references/shared/prompt-defense.md` — applies always.
- `references/shared/id-registry.md` — ID prefixes for steps, tests, requirements.
- `references/shared/priority-and-severity.md` — status vocabularies.
- `references/shared/handoff-contract.md` — the JSON contract shape.
- `references/shared/document-quality.md` — safe language, readability, compact output.
- `references/shared/project-memory.md` — the opt-in memory schema.

## 5. Preflight Checklist

Before editing:
1. Check repository status
2. Identify current branch
3. Detect dirty files
4. Detect package manager and lockfiles
5. Read the plan
6. Validate every step has required fields
7. Confirm scope
8. Identify risky steps
9. Identify stop conditions

If dirty files exist: do not overwrite them. Determine whether they are user changes or previous agent changes. If they overlap planned files, stop or ask for direction.

## 6. Core Workflow

For each step in order:
1. Read files in scope to understand current state
2. RED check when plan specifies one: add or identify the failing test/verification first when practical
3. Implement the smallest correct changes described in the step
4. GREEN verify using the step's verification commands. Build/compile is mandatory; typecheck, tests, and lint are mandatory when the project has them.
5. Inspect diff and confirm only intended files changed
6. Review the step for security, regression risk, missing tests, and scope drift
7. Report what was done

A step without a passing build is not Done. See "Definition of Done" below.

Continue automatically to next step unless step fails, is ambiguous, touches unexpected files, or conflicts with user changes.

### Definition of Done

A step is `Done` only when all of these hold:

1. Implementation matches the step scope.
2. **Build/compile passes** (or a recorded substitute gate passes for projects with no build).
3. Typecheck passes when the project has one.
4. Relevant tests pass (GREEN), or the step's behavior is verified by the recorded manual check.
5. Lint passes when the project has a configured linter.
6. Diff touches only planned files.
7. No secrets, generated noise, or unexpected artifacts.

If any mandatory gate cannot run, the step is **not** `Done`. Mark it `Blocked`,
state the exact command the user must run, and do not commit it. Tests and lint
passing is not a substitute for a passing build.

## 7. Output Economy

Default to concise progress and final reports. Expand only for failures, blockers, security-sensitive changes, migrations, dependency changes, or user-requested detail.

- Do not repeat the full plan; reference STEP IDs.
- Report only files changed, commands run, verification result, and residual risk.
- Keep command output summarized unless failure details are needed.
- Do not write optional artifacts unless the plan or user explicitly allows them.
- Follow the "compact output" definition in `references/shared/document-quality.md`.

## 8. Progress Tracking

After each step, show progress:

```text
Progress: [N/total] steps complete
Next: [next step preview]
```

## 9. Artifact and Memory Policy

Write optional artifacts only if the plan or user explicitly allows them.

- Save the execution log to `.supreme/execution-log.md` only when allowed.
- Include the compact machine-readable contract at the bottom.
- Preserve previous logs if file exists by appending a timestamped section.
- Write a lifecycle status line at the top of any saved artifact: `Status: Draft | Approved | Baseline | Superseded`.
- Project memory is opt-in. Save it to `.supreme/instincts.json` using the shared
  schema in `references/shared/project-memory.md`, and only when the user
  explicitly asks for project memory or the approved plan includes it.

## 10. Quality Checklist

Before final response:
- [ ] Preflight completed
- [ ] Plan validated
- [ ] User changes preserved
- [ ] Only scoped files changed
- [ ] Verification results are honest
- [ ] Failed commands are reported
- [ ] Build passed for every completed step (or a recorded substitute gate passed)
- [ ] Commits only created if approved
- [ ] Remaining work is clear
- [ ] No unsupported success claims
- [ ] No step marked Done with an unrun or failing build
- [ ] Project memory written only with explicit permission, using the shared schema

## 11. Rules

- Follow the plan exactly. Do not deviate unless a step is impossible.
- If a step fails or is ambiguous, STOP and ask user. Do not skip.
- Commit messages must match the plan exactly: the subject line only, never a body or description.
- Do not commit unrelated changes. Each commit = one step.
- Do not commit a step whose build has not passed.
- If plan needs adjustment mid-execution, pause and ask user.
- Preserve existing code style and patterns in the project.
- Comment only when the reason is not obvious; one or two short lines, never a comment on every block.
- Make the smallest correct change for each step.
- Do not delete files unless plan explicitly says to delete them.
- Do not claim verification passed unless command actually ran successfully.
- Do not claim step complete until implementation, diff inspection, and verification/review are complete, including a passing build.
- If verification is impossible in environment, state exact blocker and smallest command user should run later.
- Never write project memory without explicit permission.
