# Verification and TDD

## TDD Enforcement

When the plan specifies RED/GREEN verification, or when adding testable business logic, follow TDD where practical. Do not force TDD for tiny config/docs changes, mechanical renames, or projects without a usable test setup; document the reason instead.

**RED Phase:**
1. Write or identify the failing test FIRST
2. Run the test and confirm it FAILS with the expected error
3. If test passes without implementation, test is wrong; fix the test
4. Record RED evidence: test name, expected failure, actual output

**GREEN Phase:**
1. Write the MINIMUM implementation to make the test pass
2. No extra features, no premature optimization
3. Run the test and confirm it PASSES
4. Record GREEN evidence: test name, pass output

**REFACTOR Phase (optional per step):**
1. Clean up code while keeping tests green
2. Run the relevant test suite to verify no regressions
3. Do not add new functionality during refactor

**Coverage Gate:**
- Each step with new functionality must include tests
- Use project coverage tooling if it already exists; do not introduce coverage tooling solely for this gate
- Edge cases and error scenarios must be tested
- If step cannot be tested, document why in residual risk

**Test Isolation:**
- Tests must not depend on external services (use mocks)
- Tests must not depend on execution order
- Tests must clean up after themselves
- Tests must not modify production data

## Debugging a Failure (before fixing)

When a test, build, or run fails and the cause is not obvious, do not patch code on a guess:
1. Reproduce the failure first (same command, same input) and record the exact output.
2. Isolate the smallest case that shows it; state the suspected cause separately from what was observed.
3. Fix the identified cause, re-run the reproduction, then the targeted test and build gate.
If the failure cannot be reproduced, say so and report evidence instead of applying a speculative fix.

## Verification and Review Gate

This skill includes a Verify Mode. Verification is not just running commands; it proves planned behavior and guards against regressions.

### Verify Mode (in this skill)

Verify Mode is part of this skill, not a separate skill.
Activate it when the user asks to verify, review, or check completed work. In this
mode:

- Do not implement new changes unless a verification failure requires a fix
  inside the current step's scope.
- Produce a verification record for each checked step.
- Report honestly: `passed`, `failed`, `not run` with a reason. Never claim a pass
  that did not run.
- Stop and report if verification fails for reasons outside the current step.

### Mandatory Gates vs Verification Depth

Two different things. Do not confuse them.

**Mandatory gates — every step must pass all of these that apply.** A step that
fails any gate is not Done.

| Gate | Required when | Notes |
|------|---------------|-------|
| **Build / compile** | Always | The strongest proof the code is coherent. Tests passing while the build is broken is a failure, not a pass. |
| **Typecheck** | Project has a type checker | Part of the build for typed languages. |
| **Targeted tests** | Step adds or changes behavior | The step's own RED/GREEN test. |
| **Lint** | Project has a configured linter | Run it; do not fix unrelated lint noise. |

**Verification depth — choose the level that fits the step.** Wider checks do not
replace the gates above.

1. Targeted unit tests
2. Targeted integration tests
3. Full test suite when reasonable
4. End-to-end tests
5. Manual verification notes

Build is not a "depth" option. It is the floor. Never report a step as Done with
`Build: not run` unless the project genuinely has no build step and a substitute
gate is recorded (see below).

### Build Is Mandatory

Build/compile is the most important gate because it catches what tests and lint
cannot: missing imports, broken types, unresolved references, and integration
mistakes that only appear when everything is linked together.

- Run the project's real build command, not a shortcut.
- If tests pass but the build fails, the step **fails**. Fix it or stop.
- Never commit a step whose build has not passed.

If the project has no build step, record the substitute gate explicitly:

| Project type | Substitute gate |
|--------------|-----------------|
| Interpreted (Python/JS/Go run) | Import or load every changed module, then run the entrypoint |
| Documentation / config only | Parse and validate the changed files (schema, YAML/JSON lint) |
| Library | Build the package and check the consumer |
| No gate possible | Report `Build: not run` with the reason, and mark the step `Blocked` or record it as residual risk |

"If no verification command exists, report `not run`" is not permission to skip
build. It applies only to a gate the project truly cannot run, and the reason must
be concrete.

If a mandatory gate fails, attempt to fix failures caused by the current step. If
failures are unrelated or the fix is unclear, stop and report evidence.

For every completed step, produce a verification record:

```markdown
### Verification Record - STEP-001
- **Requirement IDs**: [REQ-001, REQ-002]
- **Build**: [passed / failed / not run + reason]
- **Typecheck**: [passed / failed / not run + reason]
- **Tests**: [passed / failed / not run + reason]
- **Lint**: [passed / failed / not run + reason]
- **Commands run**: [`command` / none]
- **Result**: passed / failed / not run
- **Evidence**: [build output summary, test output summary, file path, behavior observed]
- **Residual risk**: [none / missing test / manual-only / blocked]
```

Post-step review checklist:
- [ ] Build passed (or a recorded substitute gate passed)
- [ ] Typecheck passed when the project has one
- [ ] Requirement behavior implemented as planned
- [ ] Tests or manual verification cover the changed behavior
- [ ] No unrelated files changed
- [ ] No secrets, credentials, or unsafe debug output added
- [ ] No destructive operation performed unless explicitly planned
- [ ] Existing user changes were not overwritten or committed
