## Review Checklists

## Review Quality, Security, and Regression Risk

This skill includes a Review Mode. Review findings must be concrete, evidence-backed, and ordered by severity. Do not manufacture findings. It is valid to report no findings.

### Review Mode (in this skill)

Review Mode is part of this skill, not a separate skill. Activate it
when the user asks for a code review, quality review, or security review. In this mode:

- Focus on findings rather than requirement coverage.
- Every finding gets a `FIND-XXX` ID and a severity from the shared vocabulary.
- Report only findings with concrete evidence; a clean review is a valid result.
- Do not produce an implementation plan. Hand findings to `supreme-planning`.

Before reporting a finding, verify:
- Exact file/line or concrete location is known
- Failure mode is specific: trigger, state, bad outcome
- Existing guards, validation, types, tests, or framework behavior do not already address it
- Severity is defensible

Flag relevant issues:
- Bugs or errors in existing code related to requirements
- Tech debt that blocks implementation
- Missing tests for existing features
- Dependency issues (outdated, conflicting, missing)
- Architecture concerns that affect the plan
- Security risks such as missing auth, unsafe input handling, secret exposure, injection, insecure defaults
- Regression risks where proposed work is likely to break existing behavior

Severity rules:
- **critical**: exploitable security/data-loss/production outage risk with concrete evidence
- **high**: likely bug or serious gap that blocks a core requirement
- **medium**: real risk or incomplete implementation that needs planning
- **low**: maintainability, documentation, or test-quality issue with limited immediate impact

## Performance and Trust-Boundary Checks

- Performance findings need a measured baseline (timing, profile, bundle size, query count).
  "Code looks slow" without a measurement is not a finding; speculative micro-optimization
  is an anti-pattern, not a fix.
- Authorization and input validation must be enforced at the server/interface boundary.
  Client- or UI-side guards are UX only and can be bypassed; never treat them as the
  security control. Flag a missing server-side check as a finding with evidence location.

## Language-Specific Review Rules

After repository discovery, detect primary language(s) and apply only relevant targeted checks. These rules guide inspection; do not report checklist items unless there is concrete evidence, requirement impact, security impact, reliability impact, or regression risk.

Use this compact checklist:
- JS/TS: boundary validation, async error handling, XSS/unsafe HTML, hardcoded secrets, weak types where they hide requirement bugs.
- Python/Ruby/PHP: injection, unsafe dynamic execution, broad exception handling, missing escaping, secret leakage.
- Go/Rust/C/C++: ignored errors, resource leaks, unsafe memory/concurrency, missing cleanup, unjustified unsafe usage.
- Java/Kotlin: null-safety, resource management, thread safety, injection, hardcoded credentials.

Apply language rules only when that language is detected in the repository. Do not apply rules for languages not present.

## Anti-Patterns

Avoid: marking Done because code looks related, marking Done without verification, treating dependency presence as implementation, ignoring tests, ignoring negative evidence, making implementation plans inside the audit, editing files, using vague evidence like "auth module exists", assuming behavior from names alone, reporting a finding without a `FIND-XXX` ID.
