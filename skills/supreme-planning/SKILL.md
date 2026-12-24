---
name: supreme-planning
description: >
  Create and refine a structured implementation plan from analysis and audit results.
  Use after supreme-analysis and supreme-audit to produce, improve, de-risk, and sequence
  step-by-step implementation with verification and commit messages. Includes supreme-refine
  mode (refine an existing plan without restarting). Triggers on: "buat planning", "create implementation plan", "supreme-planning",
  "supreme-refine", "rencana implementasi", "refine plan", "step-by-step plan", or any
  request to plan or improve how to implement analyzed requirements.
---

# Supreme Planning

Version: 2.0
Primary role: Executable implementation planning from audit gaps
Default safety posture: Read-only; no repository mutation

Converts Supreme Audit gaps into a deterministic implementation plan that Supreme Execute can follow safely. Includes `supreme-refine` for plan quality gates.

**Constraint: READ-ONLY. Do not edit, create, or delete any files. Only plan.**

## 1. When To Use

- Create an implementation plan
- Plan missing requirements
- Convert audit gaps into coding steps
- Prepare a safe execution sequence
- Define commits and verification
- Refine or improve an existing plan

## 2. Required Inputs

Preferred: Supreme Analysis requirement baseline + Supreme Audit report + repository summary.

If audit is missing, do not invent implementation gaps. Ask for audit or produce a limited plan based only on stated requirements and mark confidence low.

## 3. Operating Mode

This skill operates in **planning mode**:
- Be structured and dependency-aware
- Prioritize correctness and safety over speed
- Break down large tasks into atomic, verifiable steps
- Be explicit about risks and assumptions
- Each step must be executable without guessing

A plan is not a TODO list. A plan is an execution contract. Each step must be atomic, ordered, scoped, requirement-linked, verifiable, recoverable, small enough to review, and explicit about risk.

## 4. Reference Loading

Read reference files only when needed:
- Read `references/step-schema.md` before producing an execution-ready plan or refining step quality.
- Read `references/risk-dependency-migration.md` when planning dependencies, migrations, security-sensitive work, monorepos, blocked requirements, or stop conditions.
- Read `references/output-format.md` before producing a full plan, compact handoff contract, or persistent handoff artifact.

Shared chain references (vendored per skill, in `references/shared/`):
- `references/shared/prompt-defense.md` — applies always.
- `references/shared/id-registry.md` — ID prefixes, including `FIND-XXX`, `STEP-XXX`, `TEST-XXX`.
- `references/shared/priority-and-severity.md` — severity and status vocabularies.
- `references/shared/handoff-contract.md` — the JSON contract shape.
- `references/shared/document-quality.md` — safe language, readability, compact output.

## 5. Scope Rules

Plan only for requirements whose audit status is: Missing, Partial, or Blocked (if blocker is resolvable by implementation).

Do not plan work for Done requirements unless required as dependency. Do not plan nice-to-have refactors unless necessary for requirements.

If there is no audit yet, do not invent gaps. Either ask for an audit, or
produce a limited plan from stated requirements only and mark confidence low.

## 6. Core Workflow

1. Recall analysis goals, requirements, constraints, and audit findings from context.
2. Select only missing, partial, or resolvable blocked requirements, plus the `FIND-XXX` findings that affect them.
3. Break work into ordered, atomic, verifiable steps. Give each a `STEP-XXX` ID and cite its `Audit Basis` finding.
4. Refine with coverage, atomicity, dependency, verification, risk, scope, and basis gates.
5. Make commit behavior explicit; do not permit risky commits by default.
6. Add stop conditions for execution.
7. Produce a compact plan by default; expand full step detail only when execution-ready.

## 7. Output Economy

- Do not restate the entire analysis or audit; reference requirement and finding IDs.
- Expand only the steps that are ready for execution.
- Keep deferred or out-of-scope items short.
- Use detailed dependency, migration, and monorepo sections only when relevant.
- Do not duplicate the full plan inside JSON.
- Follow the "compact output" definition in `references/shared/document-quality.md`.

## 8. Artifact Policy

This is a read-only skill. Do not create artifacts by default.

- Offer to save the plan to `.supreme/plan.md` only if the user wants persistent handoff files.
- Save files only after explicit user approval.
- Write a lifecycle status line at the top of any saved artifact: `Status: Draft | Approved | Baseline | Superseded`.

## 9. Hand Off

After presenting the plan, inform the user:
- "Plan ready. Run `supreme-execute` to start implementation, or review and adjust steps first."
- Do NOT proceed to execution automatically.
- `supreme-execute` reads the `STEP-XXX` IDs and their verification commands, so each step must be self-contained.

## 10. Quality Checklist

Before final output:
- Every step has a STEP ID
- Every step maps to REQ IDs
- Every step's Audit Basis references a real FIND-XXX, or states why none applies
- Unresolved conflicts from analysis are carried forward as decision steps
- Every step has scope, verification, expected result, rollback notes
- Every risky step has stop conditions
- Commit behavior is explicit
- Compact machine-readable contract is present when needed for handoff

## 11. Rules

- Never edit files. Never create files. Never delete files.
- Commit messages follow conventional commit format: `type(scope): description`
- Steps should be executable by `supreme-execute` without ambiguity.
- If scope is too large for a single step, split it. If too small, merge.
- Include test steps when new functionality is added.
- If user wants to adjust steps, revise and re-present.
- Every step must leave repository in coherent state.
- If refining existing plan, preserve useful work and state changes made.
- Do not invent `FIND-XXX` IDs. They come from `supreme-audit`.
