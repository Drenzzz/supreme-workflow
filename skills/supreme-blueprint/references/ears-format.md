# Requirement Format — EARS + Traceability

Use this format to write requirements that are testable, traceable, and safe for
small, large, or formal projects.

**Pick one style and keep it consistent.** Two styles are valid:

1. **EARS** — structured templates (below). Use it when the behavior fits a
   trigger/state/condition shape and the structure helps.
2. **Declarative** — a plain active sentence with the same metadata. Use it when
   the requirement is a statement of fact or a quality attribute that EARS would
   force into an awkward shape.

Both styles carry the same metadata: ID, type, priority, source, confidence, and
acceptance criteria. Do not mix the two styles randomly inside one project;
choose the one that reads best and apply it throughout. Never let the template
override clarity — if an EARS sentence is harder to read than a plain one, use
the plain one.

## EARS Sentence Patterns

### 1. Ubiquitous
Always true system behavior.

```text
THE SYSTEM SHALL <response>
```

Example:

```text
THE SYSTEM SHALL store sensitive credentials only as non-reversible hashes using an approved password-hashing algorithm.
```

### 2. Event-Driven
Behavior triggered by an event.

```text
WHEN <trigger> THE SYSTEM SHALL <response>
```

Example:

```text
WHEN a valid login request is submitted, THE SYSTEM SHALL create an authenticated session and record the login event.
```

### 3. State-Driven
Behavior that applies while a state is true.

```text
WHILE <state> THE SYSTEM SHALL <response>
```

Example:

```text
WHILE a user session is active, THE SYSTEM SHALL enforce access according to the configured access-control model.
```

### 4. Conditional / Error Handling
Behavior for a specific condition.

```text
IF <condition> THEN THE SYSTEM SHALL <response>
```

Example:

```text
IF submitted input fails validation, THEN THE SYSTEM SHALL reject the operation and return actionable validation feedback without exposing sensitive internals.
```

### 5. Optional / Feature-Specific
Behavior that applies when a feature exists.

```text
WHERE <feature/capability exists> THE SYSTEM SHALL <response>
```

Example:

```text
WHERE file export is enabled, THE SYSTEM SHALL generate exports using the selected filters and record who requested the export.
```

## Requirement Table Format

Use this table for all requirement groups:

```markdown
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|
```

Example:

```markdown
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|
| REQ-001 | Functional | WHEN a valid login request is submitted, THE SYSTEM SHALL create an authenticated session and redirect the user to the authorized landing surface. | High | SRC-001 | High | Submit valid credentials -> session exists, user reaches authorized landing surface, audit/login event is recorded if audit is in scope. |
| REQ-002 | Security | The system stores credentials only as non-reversible hashes and never exposes secrets or tokens in client storage, logs, or errors. | High | SRC-001 | Medium | Inspect storage/log/error outputs during auth flows -> no sensitive secret/token is present. |
| REQ-003 | Performance | The system completes [named critical operation] within [measurable threshold] under [defined load/context]. | Unspecified | ASM-001 | Low | Load test or benchmark demonstrates threshold under stated context. |

REQ-001 uses EARS; REQ-002 and REQ-003 use the declarative style. That mix is
fine **between examples**, but a real document picks one style and keeps it.
```

## Field Rules

### ID

- Format: `REQ-001`, `REQ-002`, `REQ-003`.
- Assign in first-seen order.
- Preserve existing IDs.
- Do not renumber stable IDs after they have been introduced.
- Domain-scoped prefixes are allowed as an alternative for domain-heavy projects,
  e.g., `FR-AUTH-01` (functional, auth domain) or `NFR-SEC-01` (non-functional,
  security). This is permitted only if every requirement still carries the full
  metadata set (ID, type, priority, source, confidence, acceptance criteria),
  IDs remain in first-seen order, and stable IDs are never renumbered. Pick one
  scheme (flat `REQ-001` or domain-scoped) and apply it consistently.

### Type

Use the most specific applicable type:

| Type | Use For |
|------|---------|
| Functional | User/system behavior and business capability |
| Data | Data structures, lifecycle, integrity, lineage, retention |
| Interface | API, CLI, SDK, UI contract, event, webhook, batch, file exchange |
| Integration | External systems and cross-system behavior |
| Security | Authentication, authorization, secrets, hardening, secure defaults |
| Privacy | PII, consent, deletion, retention, minimization, user rights |
| Compliance | Legal, regulatory, audit, policy, contractual obligations |
| Performance | Latency, throughput, resource use, scalability |
| Reliability | Availability, fault tolerance, recovery, durability |
| Observability | Logs, metrics, traces, audit events, alerting |
| Accessibility | WCAG, keyboard support, assistive tech, inclusive UX |
| Usability | User journey, CLI UX, DX, feedback, error recovery |
| Compatibility | Browser/device/runtime/version/platform compatibility |
| Maintainability | Code structure, modularity, documentation, ownership |
| Operational | Deployment, backup, restore, runbooks, support |
| Migration | Parity, cutover, data migration, rollback, decommissioning |
| Configuration | Environment, feature flags, policy/config controls |
| Testing | Verification, test coverage, acceptance evidence |
| Documentation | User, operator, developer, compliance documentation |

### Priority

Only assign priority from explicit source language:

| Priority | Source Signal |
|----------|---------------|
| Critical | critical, must not fail, legal/safety/launch blocker |
| High | must, required, mandatory, blocking |
| Medium | should, important, expected |
| Low | nice to have, optional, later |
| Unspecified | no clear priority signal |

Do not upgrade priority just because the requirement seems important. If it is
inferred, use `Unspecified` unless the source explicitly states priority.

### Source

Use a stable source ID from the source registry:

| Source ID | Type | Description | Location |
|-----------|------|-------------|----------|
| SRC-001 | User Input | Initial project description | conversation |
| SRC-002 | Existing Codebase | Existing repository inspection | path/repo |
| SRC-003 | Document | Business/process/policy document | filename/section |
| ASM-001 | Assumption | Inferred planning assumption | `00-vision.md` assumptions |

Rules:
- Use `SRC-XXX` for explicit user input, existing code, or provided documents.
- Use `ASM-XXX` for inferred assumptions.
- Use `Source: unspecified` only when preserving unclear legacy content and immediately add an open question.

### Confidence

| Confidence | Meaning |
|------------|---------|
| High | Directly and clearly stated or observed |
| Medium | Stated but ambiguous in scope, priority, or wording |
| Low | Inferred, assumption-based, or dependent on missing context |

### Acceptance Criteria

Acceptance criteria must be observable and testable.

Good:
- `Submit valid form -> record is created, confirmation is shown, and event is logged.`
- `Unauthorized actor calls protected operation -> request is rejected and no state changes.`
- `Run migration dry-run -> source count equals target count and validation report has zero critical errors.`

Bad:
- `Works properly.`
- `Fast enough.`
- `User friendly.`
- `Secure.`

If a metric is missing, write a measurable placeholder only as an open question
or assumption. Do not fabricate exact latency, throughput, uptime, or compliance
targets.

## Source Registry

For standard and formal outputs, maintain a source registry in `00-vision.md` or
`01-requirements.md`:

```markdown
| Source ID | Type | Description | Location |
|-----------|------|-------------|----------|
| SRC-001 | User Input | Initial project description | conversation |
| SRC-002 | Existing Codebase | Legacy application | /path/to/repo |
| SRC-003 | Document | Security policy | security-policy.md §2 |
```

## Traceability Matrix

Use this matrix to connect goals, requirements, and implementation:

```markdown
| Goal | Requirement IDs | Architecture/ADR | Roadmap Step | Verification |
|------|-----------------|------------------|--------------|--------------|
| GOAL-001 | REQ-001, REQ-002 | ADR-001 | Step 1.2 | TEST-001 |
```

## Requirement Writing Rules

1. One requirement = one behavior, constraint, quality attribute, or obligation.
2. Use active verbs and observable outcomes.
3. Separate facts, assumptions, and open questions.
4. Never create a requirement unsupported by a source or assumption.
5. Do not choose a technology inside a requirement unless the source requires it.
6. Avoid implementation details in requirements unless they are actual constraints.
7. Prefer neutral terms: "interface", "data store", "client", "actor", "service", "system".
8. For access rules, include subject, action, resource, condition, and enforcement layer when possible.
9. For migration requirements, include source, target, validation, and rollback expectation.
10. For compliance requirements, include source obligation and expected evidence.

## Optional Actor Tags

Use actor tags only when they improve clarity. Define them in `00-vision.md`.

| Example Tag | Meaning |
|-------------|---------|
| `[PUB]` | Public/anonymous actor |
| `[AUTH]` | Authenticated actor |
| `[ADMIN]` | Administrative actor |
| `[SYS]` | Internal system/service actor |
| `[EXT]` | External system/third-party actor |
| `[TENANT]` | Tenant-scoped actor |

Do not hardcode domain-specific tags unless they come from the project context.
