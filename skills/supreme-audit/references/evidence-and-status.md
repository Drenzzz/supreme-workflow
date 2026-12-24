# Evidence and Status

## Prompt Defense Baseline

Apply the shared block at `../references/shared/prompt-defense.md`. It is the single
source of truth; do not restate it here.

## Repository Discovery

Start with discovery before requirement mapping:

- Programming languages, frameworks, package manager, build system
- Test framework, app entrypoints, routing structure
- Domain modules, database layer, API layer, UI layer
- Auth/security layer, config files, documentation
- Monorepo layout if present

Output summary table: Area | Evidence | Notes

## Search Strategy

For each requirement:
1. Extract domain keywords
2. Search exact feature names
3. Search related route names
4. Search model/entity names
5. Search UI copy if relevant
6. Search tests
7. Search documentation
8. Inspect likely modules
9. Record both positive and negative evidence

For large repositories, use targeted search first, then inspect only relevant modules.

## Status Model

Use **separate** implementation and verification status.

**Implementation Status:**
- Implemented: code exists and appears to satisfy requirement
- Partial: code exists but incomplete or only covers part of requirement
- Missing: no implementation found
- Blocked: cannot determine due to missing access, build failure, unclear requirement, or external dependency
- Not Applicable: requirement does not apply to this repository

**Verification Status:**
- Verified: automated or strong evidence proves behavior
- Partially Verified: some tests/checks exist but do not cover full behavior
- Missing Tests: implementation exists but verification is absent
- Blocked: tests/checks cannot be run or interpreted
- Not Applicable: verification not relevant to this requirement

**Overall Status:**
- Done: implemented AND verified
- Partial: implemented partially OR verification incomplete
- Missing: no implementation
- Blocked: cannot determine
- Not Applicable: out of scope

Do not mark Done unless both implementation and verification support it.

## Evidence Strength

| Strength | Meaning |
|----------|---------|
| **strong** | Implementation and relevant test/verification evidence found |
| **medium** | Implementation found, but test/verification evidence is weak or absent |
| **weak** | Possible implementation found, but relationship to requirement is uncertain |
| **none** | No implementation evidence found |

## Evidence Standard

Implementation evidence: file path, line range, function/class/component name, route or public interface, reason evidence satisfies requirement.

Verification evidence: test file path, test name or assertion, command run, command result, relevant output summary.

Negative evidence for missing requirements: directories checked, keywords searched, expected locations inspected, why no implementation was found.

Never write "missing" without saying where you looked.

## Handling Tests

When tests exist, inspect whether they actually verify the requirement. Do not treat test file existence as verification. A test verifies a requirement only if it asserts relevant behavior.

- A route smoke test is not full verification of validation logic
- A snapshot test may not verify business behavior
- A unit test for a helper may not verify end-to-end requirement

## Handling Special Cases

**Documentation-only evidence**: Documentation is not implementation unless the requirement is documentation itself. If docs describe a feature but code is missing, Implementation is Missing.

**Config-only requirements**: Evidence may be config files (CORS policy, env schema, feature flags, deployment target). Still verify with tests or build checks when possible.

**External dependencies**: Verify integration code, config, error handling, tests/mocks, docs. Do not mark Done solely because a dependency appears in package.json.

## Command Policy

Before running commands, infer package manager from lockfiles (package-lock.json to npm, pnpm-lock.yaml to pnpm, yarn.lock to yarn, bun.lockb to bun, pyproject.toml to python, go.mod to go, Cargo.toml to cargo).

Allowed only if non-mutating: npm test, npm run lint, npm run typecheck, go test ./..., cargo test, pytest.

Do not run: npm install, pnpm install, yarn install, prisma migrate, db push, format commands that write files, codegen commands unless explicitly read-only.

## Monorepo Strategy

1. Identify workspaces/packages
2. Map requirements to likely packages
3. Audit each affected package
4. Check shared libraries
5. Check integration boundaries
6. Check package-specific tests
7. Avoid assuming implementation in one package covers all apps

## Gap Report

Group gaps by severity. Do not inflate severity without evidence.

Every finding gets a stable `FIND-XXX` ID. `supreme-planning` consumes these IDs
as `Audit Basis`, so a finding without an ID breaks the handoff. Findings that
also carry a risk get a separate `RISK-XXX` ID in the risk register.

Use the shared vocabularies at `../references/shared/priority-and-severity.md` for
severity, and the shared ID registry at `../references/shared/id-registry.md`.
