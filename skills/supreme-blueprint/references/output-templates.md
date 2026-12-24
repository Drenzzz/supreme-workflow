# Output File Templates

Compact templates for universal, stack-neutral planning documents. Generate only
sections that apply. For formal projects, enrich the same 00-08 files instead of
creating many extra documents.

**Lifecycle header.** Every generated file starts with the same status line.
Use one status from the lifecycle table in `SKILL.md`: `Draft`, `In Review`,
`Approved`, `Baseline`, or `Superseded`. When a document replaces an older set,
add a `Supersedes` line and keep the archive reference in `00-vision.md`.

---

## 00-vision.md

````markdown
# 00 — Vision & Scope

> **Status:** Draft · **Owner:** [team/name] · **Planning Depth:** [lightweight/standard/formal]
> **Supersedes:** [prior document set or none] · **Superseded by:** [replacement or none]

## 1. Executive Summary
[What this project/system is, why it exists, and what outcome it should produce.]

## 2. Project Classification
| Dimension | Classification | Notes |
|-----------|----------------|-------|
| Lifecycle | [new/rebuild/migration/extension/modernization/audit] | |
| Product/System Type | [web/mobile/backend/data/AI/CLI/library/etc.] | |
| Architecture Scope | [single app/monorepo/distributed/enterprise/etc.] | |
| Data Needs | [none/relational/document/events/files/etc.] | |
| Interface Types | [UI/API/CLI/SDK/events/batch/files/etc.] | |
| Access Model | [none/auth/RBAC/ABAC/ownership/tenant/etc.] | |
| Risk/Compliance | [none/privacy/enterprise/regulatory/etc.] | |
| Scale | [prototype/internal/public/enterprise/high-scale] | |

## 3. Problem Statement
| Problem | Impact | Evidence/Source |
|---------|--------|-----------------|

## 4. Goals
| ID | Goal | Success Metric | Source |
|----|------|----------------|--------|
| GOAL-001 | [goal] | [measurable outcome] | SRC-001 |

## 5. Scope
### In Scope
- [included capability/responsibility]

### Out of Scope / Non-Goals
| Non-Goal | Rationale | Future Phase? |
|----------|-----------|---------------|
| [explicitly excluded feature, behavior, platform, or responsibility] | [why it is excluded now] | [Yes/No — is it a candidate for a later phase?] |

## 6. Stakeholders, Users, and Actors
| Actor/Stakeholder | Type | Needs | Responsibilities | Approval Needed? |
|-------------------|------|-------|------------------|------------------|

## 7. Constraints
| ID | Constraint | Type | Source | Impact |
|----|------------|------|--------|--------|
| CON-001 | [constraint] | technical/business/compliance/operational | SRC-001 | [impact] |

## 8. Source Registry
| Source ID | Type | Description | Location |
|-----------|------|-------------|----------|
| SRC-001 | User Input | Initial project description | conversation |

## 9. Assumptions
| ID | Assumption | Basis | Risk If Wrong | Validation |
|----|------------|-------|---------------|------------|
| ASM-001 | [assumption] | [source/context] | [risk] | [how to confirm] |

## 10. Open Questions
| ID | Question | Why It Matters | Affected Docs/Requirements |
|----|----------|----------------|----------------------------|
| OQ-001 | [question] | [impact] | [REQ/ADR/doc] |

## 11. Generated / Skipped Documents
| Document | Status | Lifecycle | Reason |
|----------|--------|-----------|--------|
| 03-data-model.md | Generated/Skipped | Draft | [why] |
| 08-design-system.md | Generated/Skipped | Draft | [Generated if the project has a UI; skipped for API/CLI/library/infra-only] |
| 09-post-mvp-plan.md | Generated/Skipped | Proposal (non-binding) | [Generated when post-MVP ideas or a backlog exist] |

## 12. Document Lifecycle Summary
| Document | Lifecycle Status | Owner | Supersedes | Superseded by |
|----------|------------------|-------|------------|---------------|
| 00-vision.md | Draft | | — | — |

Rules: a `Baseline` file is locked; route changes through a proposal or ADR. When
this set replaces an older one, mark the old set `Superseded` and record its
archive location here.

## 13. Governance Summary
[For formal projects]
| Area | Rule / Owner |
|------|--------------|
| Approval bodies | |
| Required sign-offs | |
| Change control | |
| Audit evidence | |

## 14. Glossary
| Term | Definition |
|------|------------|

## 15. Traceability Overview
- Goals -> requirements: `01-requirements.md`
- Requirements -> architecture: `02-architecture.md`
- Data/interface/access/operations details: `03-06` as applicable
- Requirements -> execution/testing/release: `07-roadmap.md`
- Post-MVP ideas (non-binding): `09-post-mvp-plan.md`
````

---

## 01-requirements.md

````markdown
# 01 — Requirements

> **Status:** Draft · **Owner:** [team/name] · Depends on `00-vision.md`

## 1. Requirement Rules
- Style: EARS where it fits, or declarative sentences. Pick one style and keep it consistent across the document.
- One requirement = one observable behavior or constraint.
- Every requirement must include ID, type, priority, source, confidence, and acceptance criteria.
- Assumptions are not confirmed requirements until validated.

## 2. Functional Requirements

### [Domain / Capability]
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|
| REQ-001 | Functional | [requirement in the chosen style] | Unspecified | SRC-001 | High | [testable observable outcome] |

## 3. Non-Functional Requirements

Organize NFRs by group, or use one table with a `Type` column when the groups
would be thin. Every NFR keeps the full metadata set either way.

### Security, Privacy, and Compliance
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|

### Performance, Scalability, and Reliability
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|

### Maintainability, Operability, and Observability
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|

### Accessibility, Usability, and Compatibility
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|

### Data, Interface, Integration, and Migration
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|

## 4. Constraints
| ID | Constraint | Source | Impact | Related Requirements |
|----|------------|--------|--------|----------------------|

## 5. Feature Inventory / Parity Matrix
[For rebuild/migration/modernization]
| Feature/Behavior | Current State | Target State | Keep/Change/Drop | Source | Related REQ |
|------------------|---------------|--------------|------------------|--------|-------------|

## 6. Traceability Matrix
| Goal | Requirement IDs | Architecture/ADR | Verification / Roadmap Step |
|------|-----------------|------------------|-----------------------------|

## 7. Open Questions
| ID | Question | Why It Matters | Affected Requirements |
|----|----------|----------------|-----------------------|
````

---

## 02-architecture.md

````markdown
# 02 — Architecture

> **Status:** Draft · **Owner:** [team/name] · Depends on `00-vision.md`, `01-requirements.md`

## 1. Architecture Summary
[Describe the selected architecture conceptually. Avoid unconfirmed stack choices.]

## 2. Architecture Decision Records

### ADR-001 — [Decision title]
- **Status:** Proposed / Accepted
- **Decision:** [what was decided]
- **Context:** [why this decision is needed]
- **Options Considered:** [option A, option B, option C]
- **Reason:** [why selected option fits]
- **Consequences:** [trade-offs, obligations, risks]
- **Related:** [REQ/CON/RISK/SRC]

## 3. System Context
[ASCII diagram or table showing users, external systems, data flow, trust boundaries]

Optional Mermaid:
```mermaid
flowchart LR
  Actor[Actor] --> Interface[Interface]
  Interface --> System[System Boundary]
  System --> DataStore[(Data Store)]
  System --> External[External System]
```

Fallback: keep the component table below complete enough to understand the architecture without rendering the diagram.

## 4. Logical Architecture
| Component | Responsibility | Interfaces | Data Owned | Notes |
|-----------|----------------|------------|------------|-------|

## 5. Physical / Deployment Architecture
| Runtime/Node/Service | Purpose | Deployment Target | Scaling/HA Notes |
|----------------------|---------|-------------------|------------------|

## 6. Repository / Module Structure
[Directory/module/package structure with annotations. Use actual stack only if known.]

## 7. Technology Decisions
| Layer/Concern | Selected Option | Source/ADR | Alternatives | Notes |
|---------------|-----------------|------------|--------------|-------|

## 8. Configuration and Environment
| Config | Example/Allowed Values | Secret? | Owner | Notes |
|--------|------------------------|---------|-------|-------|

## 9. Risks and Trade-offs
| Risk/Trade-off | Impact | Mitigation | Related ADR/REQ |
|----------------|--------|------------|-----------------|

## 10. Old-to-New Mapping
[For rebuild/migration/modernization]
| Existing System/Component | Target System/Component | Mapping Type | Adaptation Notes |
|---------------------------|-------------------------|--------------|------------------|
````

---

## 03-data-model.md

````markdown
# 03 — Data Model

> **Status:** Draft · **Owner:** [team/name] · Generate only if data, state, files, events, analytics, or persistence exist

## 1. Data Principles
- [ownership, consistency, retention, privacy, lineage, audit, recovery principles]

## 2. Data Stores
| Store | Type | Purpose | Owner | Retention | Sensitivity |
|-------|------|---------|-------|-----------|-------------|

## 3. Data Entities / Objects / Events
| Name | Kind | Store | Description | Owner | Related REQ |
|------|------|-------|-------------|-------|-------------|

## 4. Data Structures
| Structure | Applies To | Shape / Fields / Schema | Constraints | Indexes / Keys | Notes |
|-----------|------------|-------------------------|-------------|----------------|-------|

## 5. Relationships and Flow
[ERD, data-flow diagram, lineage table, event flow, or text description]

Optional Mermaid ERD:
```mermaid
erDiagram
  ENTITY_A ||--o{ ENTITY_B : relates_to
  ENTITY_A {
    string id PK
    string name
  }
  ENTITY_B {
    string id PK
    string entity_a_id FK
  }
```

Fallback: keep the entity and relationship tables above complete enough to understand the model without rendering the diagram.

## 6. Validation, Constraints, and Invariants
| Rule | Applies To | Enforcement Layer | Related REQ |
|------|------------|-------------------|-------------|

## 7. Index / Access-Path Strategy
[For projects with queryable stores. Name the columns/fields hit by frequent filters, joins, sorts, or lookups and justify each index. Skip for none/external-only data.]
| Store / Table | Index / Key | Access Pattern Served | Reason |
|---------------|-------------|-----------------------|--------|

## 8. Retention, Privacy, and Classification
| Data | Classification | Retention | Deletion/Anonymization | Legal/Policy Basis |
|------|----------------|-----------|------------------------|--------------------|

## 9. Migration / Seeding / Backfill
[For rebuild/migration/data-heavy projects. Add the `Defect Fixed` column only for rebuild/modernization to trace data-layer bugs from the old system to their fix.]
| Activity | Source | Target | Validation | Rollback | Defect Fixed |
|----------|--------|--------|------------|----------|--------------|
````

---

## 04-interface-contracts.md

````markdown
# 04 — Interface Contracts

> **Status:** Draft · **Owner:** [team/name] · Generate for UI flows, APIs, CLIs, SDKs, events, webhooks, batch jobs, files, integrations, or service boundaries

## 1. Interface Inventory
| Interface | Type | Consumer | Provider | Purpose | Related REQ |
|-----------|------|----------|----------|---------|-------------|

## 2. Contract Standards
- Versioning:
- Compatibility:
- Error handling:
- Validation:
- Authentication/authorization:
- Idempotency/retry rule:
- Rate/throughput constraints:

## 3. Uniform Error Taxonomy
[Define one shared error model reused across all interfaces so consumers handle failures predictably. Map each logical error code to how it surfaces on each transport and to a consistent client-facing shape. Keep messages safe (no sensitive internals). Use the transport column that matches the project: HTTP status, Wails error return, CLI exit code, event payload, gRPC status, and so on.]
| Error Code | Transport / Surface | Meaning | Client-Facing Shape / Fields |
|------------|---------------------|---------|------------------------------|
| VALIDATION | HTTP 400/422 · CLI exit 2 · error return | Input failed validation | `{ code, message, fields? }` |
| UNAUTHENTICATED | HTTP 401 · error return | Not authenticated / invalid session | `{ code, message }` |
| FORBIDDEN | HTTP 403 · error return | Authenticated but not permitted | `{ code, message }` |
| NOT_FOUND | HTTP 404 · CLI exit 1 · error return | Resource does not exist | `{ code, message }` |
| CONFLICT | HTTP 409 · error return | State conflict (e.g., duplicate) | `{ code, message }` |
| RATE_LIMITED | HTTP 429 · event payload | Too many requests | `{ code, message }` |
| INTERNAL | HTTP 500 · CLI exit 1 · error return | Unexpected server error | `{ code, message }` |

Rules: authentication failures use generic messages (no field-level disclosure). Technical detail goes to server logs only. Adjust the codes and surfaces to the project's actual transport (HTTP, Wails binding, CLI exit codes, event payloads, gRPC status, etc.).

## 4. Contract Details

### [Interface Name]
- **Type:** REST / GraphQL / gRPC / WebSocket / CLI / SDK / Event / Webhook / Batch / File / UI Flow / Other
- **Consumer:** [who uses it]
- **Provider:** [who owns it]
- **Input:** [schema, arguments, message, file, form, command]
- **Output:** [response, result, event, file, state change]
- **Errors:** [failure modes and codes/messages]
- **Security:** [auth, permission, signature, tenant, ownership]
- **Versioning:** [compatibility policy]
- **Acceptance:** [observable contract test]

Optional Mermaid sequence:
```mermaid
sequenceDiagram
  participant Consumer
  participant Provider
  Consumer->>Provider: Request / Command / Event
  Provider-->>Consumer: Response / Result / Ack
```

Fallback: keep input, output, errors, and failure tables complete enough to understand the contract without rendering the diagram.

## 5. Integration Map
[If external systems exist]
| System | Direction | Interface | Data | Owner | Criticality |
|--------|-----------|-----------|------|-------|-------------|

## 6. Failure and Fallback Behavior
| Interface / Integration | Failure Mode | User/System Impact | Retry/Fallback | Owner |
|-------------------------|--------------|--------------------|----------------|-------|

## 7. Data Exchange and Mapping
| Source Field/Event | Target Field/Event | Transform | Validation |
|--------------------|--------------------|-----------|------------|
````

---

## 05-access-control-and-security.md

````markdown
# 05 — Access Control, Security, Risk & Compliance

> **Status:** Draft · **Owner:** [team/name] · Generate if auth, permissions, ownership, tenants, privacy, compliance, risk, or security exists

## 1. Access Model Summary
| Model | Applies? | Notes |
|-------|----------|-------|
| Authentication | Yes/No | Human or machine identity |
| RBAC | Yes/No | Role-based permissions |
| ABAC | Yes/No | Attribute/context-based rules |
| ACL | Yes/No | Resource-specific grants |
| Ownership | Yes/No | User/team owns resource |
| Tenant Isolation | Yes/No | Multi-tenant boundary |
| Service Identity | Yes/No | Machine-to-machine access |

## 2. Subjects, Resources, and Actions
| Subject/Role | Resource | Actions | Conditions | Related REQ |
|--------------|----------|---------|------------|-------------|

## 3. Permission Matrix
| Subject/Role | Action | Resource | Condition | Enforcement Layer |
|--------------|--------|----------|-----------|-------------------|

## 4. Capability Model
[Optional but recommended when access rules are non-trivial. Reduce roles to explicit capabilities instead of scattering role checks. Group by scope, e.g., managerial vs self/ownership. Then map each capability to the interfaces/endpoints that require it, and to the UI/client surfaces that show or hide based on it.]

### 4.1 Capabilities
| Capability | Scope | Granted To | Description |
|------------|-------|------------|-------------|
| [domain:action] | managerial/self/service | [role(s)] | [what it allows] |

### 4.2 Capability → Interface Mapping
| Interface / Endpoint | Required Capability | Ownership Check? |
|----------------------|---------------------|------------------|

### 4.3 UI / Client ↔ Capability
[UI uses the same capability checks only to show/hide controls. This is UX, not security — enforcement still happens server-side.]
| Surface / Control | Capability | Visible When |
|-------------------|------------|--------------|

## 5. Enforcement Layers
[Mark the trust level of each layer. Client-side layers are UX only and must never be relied on for security.]
| Layer | Trust Level | Responsibility | Failure Mode |
|-------|-------------|----------------|--------------|
| Client/UI/CLI | UX-only (not a security boundary) | Show/hide controls, guide navigation | Can be bypassed; never trust for access control |
| Interface Boundary | Security boundary | Authn/authz validation, input validation | Reject unauthorized/invalid access |
| Domain/Service | Security boundary | Ownership and business rules | Prevent privilege bypass |
| Data Layer | Security boundary | Isolation/constraints where applicable | Prevent cross-tenant/data leaks |

## 6. Security Controls
| Control Area | Requirement/Decision | Verification |
|--------------|----------------------|--------------|
| Authentication | [if applicable] | |
| Authorization | [if applicable] | |
| Input Validation | [if applicable] | |
| Secrets | [if applicable] | |
| Supply Chain | [if applicable] | |
| Infrastructure | [if applicable] | |

## 7. Secret Management
[If the system uses secrets, credentials, tokens, or keys.]
- **Source of truth:** secrets provided via environment/secret store only; no hardcoded secrets in code or repo.
- **Example file:** provide a secret-example manifest listing every key with no real values.
- **Client exposure:** never place secrets in client-public/bundled config; only non-sensitive values may ship to clients.
- **Fail-fast:** validate required secrets at startup and refuse to boot if missing/malformed.
- **No leakage:** never log secrets; error responses to clients must not include secret values or internal detail.
- **Rotation:** document the rotation procedure and its side effects (e.g., session invalidation) for incident response.

| Secret | Purpose | Storage | Rotation Rule | Client-Exposed? |
|--------|---------|---------|---------------|-----------------|

## 8. Defect / Vulnerability → Fix Traceability
[For rebuild/migration/audit. Trace each known security defect or vulnerability in the existing system to its fix and requirement. Do not invent defects the source did not report.]
| Legacy Vulnerability / Defect | Location (old) | Fix in New System | Related REQ |
|-------------------------------|----------------|-------------------|-------------|

## 9. Risk Register
| ID | Risk | Probability | Impact | Mitigation | Owner | Related REQ/ADR |
|----|------|-------------|--------|------------|-------|-----------------|
| RISK-001 | [risk] | Low/Medium/High | Low/Medium/High | [mitigation] | [owner] | REQ-001 |

## 10. Threat Model
| Asset | Threat | Actor | Impact | Mitigation |
|-------|--------|-------|--------|------------|

## 11. Privacy, Compliance, and Audit
[For privacy-sensitive, regulated, enterprise, or formal projects]
| Obligation / Data | Source | Requirement/Control | Evidence | Retention |
|-------------------|--------|---------------------|----------|-----------|

## 12. Pre-Release Security Checklist
- [ ] [security/risk/compliance release check]
````

---

## 06-experience-and-operations.md

````markdown
# 06 — Experience & Operations

> **Status:** Draft · **Owner:** [team/name] · Generate if UI/UX/DX, workflows, deployment, monitoring, observability, support, or runbooks matter

## 1. Experience Principles
- [principle with rationale]

## 2. User / Actor Journeys
| Journey | Actor | Start | End | Success Criteria |
|---------|-------|-------|-----|------------------|

Optional Mermaid workflow:
```mermaid
flowchart TD
  Start([Start]) --> Step1[Actor action]
  Step1 --> Decision{Decision}
  Decision -->|Yes| Success([Success])
  Decision -->|No| Recovery[Recovery path]
```

Fallback: keep the journey and interaction tables complete enough to understand the workflow without rendering the diagram.

## 3. Interaction Model
| Surface | Pattern | Notes |
|---------|---------|-------|
| UI | navigation/forms/tables/etc. | |
| CLI | command syntax/help/errors | |
| SDK/API | developer ergonomics | |
| Workflow | human/system handoff | |

## 4. Accessibility, Content, and Error States
| Concern / State | Rule / Message / Behavior | Verification / Recovery |
|-----------------|---------------------------|-------------------------|

## 5. Runtime and Deployment Model
[For deployed, installed, or operated systems. Use the rows that match the product: server runtime, desktop install, mobile app store, CLI distribution.]
| Component | Runtime | Hosting/Platform | Scaling | Owner |
|-----------|---------|------------------|---------|-------|

## 6. Deployment and Configuration
| Stage / Config | Source of Truth | Verification | Rollback / Change Rule |
|----------------|-----------------|--------------|------------------------|

## 7. Packaging, Distribution, and CI
[For desktop, mobile, CLI, or library products; skip for a service that deploys continuously.]
| Concern | Approach | Notes |
|---------|----------|-------|
| Build pipeline | [CI jobs, triggers] | |
| Packaging / artifacts | [installer, app bundle, binary, package] | |
| Versioning | [scheme and where it is recorded] | |
| Signing / notarization | [if applicable] | |
| Release channel | [stable/beta, staged rollout] | |

## 8. Observability
[For operated systems; for a local desktop/CLI product, describe local logs and diagnostics instead.]
| Component / Capability | Logs | Metrics | Traces | Audit Events | Alerts |
|------------------------|------|---------|--------|--------------|--------|

## 9. SLIs / SLOs
[Only for continuously operated services with measurable availability or latency targets. Mark `Not applicable` for a local desktop, mobile, or CLI product.]
| Service/Capability | SLI | SLO | Alert |
|--------------------|-----|-----|-------|

## 10. Runbooks and Support
| Scenario | Detection | Response | Escalation |
|----------|-----------|----------|------------|

## 11. Backup, Restore, and Disaster Recovery
[If data/state is operationally critical. For a local product, describe user data location, export, and recovery instead.]
| Asset | Backup | Restore Objective | Verification |
|-------|--------|-------------------|--------------|
````

---

## 07-roadmap.md

````markdown
# 07 — Roadmap, Verification & Release

> **Status:** Draft · **Owner:** [team/name] · Depends on all applicable planning documents

## 1. Execution Conventions
- Commit message: [convention, e.g. conventional commits]
- Verification per step: [lint/typecheck/test/contract/e2e/security/etc.]
- Execution: sequential by dependency unless stated otherwise
- Definition of done: [project-specific quality bar]

### 1.1 Phase vs Step
A **phase** is a gate: a group of related work with entry and exit criteria. A
**step** is the atomic execution unit inside a phase. Both exist; do not merge
them.

| Level | Purpose | Identifier | Granularity |
|-------|---------|------------|-------------|
| Phase | Milestone gate with exit criteria | `Phase N` | Weeks or a delivery slice |
| Step | One reviewable change with verification | `STEP-001` | One commit or one small change |

Every step carries a `STEP-XXX` ID, the requirement it serves, its verification
command, and a commit message, so the plan can be handed to an execution workflow
without re-deriving scope.

## 2. Phases

### Phase 0 — [Phase Name]
**Goal:** [what this phase achieves]
**Exit Criteria:** [observable completion criteria]

#### STEP-001
- **Area:** [component/domain]
- **Action:** [what to do]
- **Target Files/Artifacts:** [files/modules/docs/config]
- **Dependencies:** [previous steps/requirements]
- **Verification:** [specific command/test/review]
- **Commit:** `type(scope): description`
- **Related Requirements:** REQ-001

## 3. Phase Summary
[One-line-per-phase overview. Effort estimate may be commit count, story points, or time — use whatever the project tracks; leave blank if unknown rather than fabricating.]
| Phase | Focus | Effort Estimate | Key Requirements |
|-------|-------|-----------------|------------------|
| 0 | [focus] | [e.g., ~N commits / N pts / N days] | [REQ ids] |

## 4. Dependency Map
| Step | Depends On | Reason |
|------|------------|--------|

Optional Mermaid dependency flow:
```mermaid
flowchart LR
  STEP001[STEP-001] --> STEP002[STEP-002]
  STEP002 --> STEP003[STEP-003]
```

Optional Mermaid timeline when dates are known:
```mermaid
gantt
  title Project Roadmap
  dateFormat  YYYY-MM-DD
  section Phase 0
  STEP-001 :a1, 2026-01-01, 3d
  STEP-002 :after a1, 4d
```

Fallback: keep the phases, dependency map, and requirement coverage tables complete enough to understand execution without rendering diagrams.

## 5. Requirement Coverage
| Requirement | Roadmap Step | Verification |
|-------------|--------------|--------------|

## 6. Testing Strategy
[For standard/formal projects, complex behavior, integrations, or safety/security risk]
| Test Type | Scope | Tool/Method | Owner | Required Evidence |
|-----------|-------|-------------|-------|-------------------|

## 7. Acceptance and Sign-off
[For formal projects]
| Approver | Scope | Evidence Required | Sign-off Criteria |
|----------|-------|-------------------|-------------------|

## 8. Migration / Cutover Plan
[For rebuild/migration/modernization]
| Step | Current State | Target State | Action | Validation | Rollback |
|------|---------------|--------------|--------|------------|----------|

## 9. Release Plan
[For staged rollout, versioning, public launch, migration rollout, or enterprise release]
| Stage | Audience/Scope | Entry Criteria | Exit Criteria | Rollback |
|-------|----------------|----------------|---------------|----------|

## 10. Communication Plan
[For formal/public/enterprise releases]
| Audience | Message | Channel | Owner |
|----------|---------|---------|-------|

## 11. Risk-Based Sequencing
| Risk | Mitigation Step | When |
|------|-----------------|------|

## 12. Resource Estimate
[For rebuild/migration/formal/large projects]
| Area | Estimate | Basis | Risk |
|------|----------|-------|------|
````

---

## 08-design-system.md

Generate only when the project has a human-facing UI (web, mobile, desktop, multi-platform). Read `references/design-system.md` first. Keep tokens and patterns stack-neutral: describe categories and intent, and mark any concrete framework/CSS/component-library syntax as illustrative — do not adopt a specific design library, CSS framework, or token format unless the input, existing code, or an explicit assumption justifies it.

````markdown
# 08 — Design System

> **Status:** Draft · **Owner:** [team/name] · Generate if the project has a UI (web/mobile/desktop). Source of truth for visual identity, tokens, layout, motion, and UI accessibility.

## 1. Design Direction & Opinion
[State the design's point of view. A good UI is specific, not a generic template. Start with a one-line design read, then list 3-8 deliberate decisions that make this product feel designed for its domain rather than defaulted.]

> Reading this as: `<page kind>` for `<audience>`, in a `<visual language>` style, dial ENERGY n / RHYTHM n / MOTION n.

### 1.1 Three Dials
[Set all three explicitly. They hold from the first screen to the last.]
| Dial | Value (1-3) | Why this value |
|------|-------------|----------------|
| ENERGY | [1 calm · 2 balanced · 3 bold] | [product/audience reason] |
| RHYTHM | [1 uniform · 2 mostly consistent · 3 varied/asymmetric] | [content reason] |
| MOTION | [1 hover only · 2 transitions · 3 choreography] | [purpose reason] |

### 1.2 Design Decisions
| # | Principle / Opinion | Rationale |
|---|---------------------|-----------|
| DS-001 | [e.g., an ownable accent color, not a generic default] | [why it fits this product/domain] |

## 2. Design Source Adaptation
[Only when adapting an existing brand, design file, or prior design system. Decide what to keep, rework, or reject, with reasons.]
| Aspect | Decision (Take / Rebuild / Reject) | Reason |
|--------|------------------------------------|--------|

## 3. Design Tokens
[Semantic tokens are the single source of truth. Avoid hardcoded values in components. When both light and dark modes apply, treat them as co-equal. Token names and syntax below are illustrative.]

### 3.0 Purpose Gate
[Before adding any visual technique (gradient, glass, glow, texture, animation), write what it serves. If the only reason is "it looks modern" or "it looks AI", drop it or rework it.]
| Technique | Where | What it serves |
|-----------|-------|----------------|
| [e.g., subtle border] | [surface] | [hierarchy / separation reason] |

### 3.1 Color
| Token | Role | Light | Dark |
|-------|------|-------|------|
| color-background | App background | | |
| color-foreground | Primary text | | |
| color-primary | Primary action / active / focus | | |
| color-primary-foreground | Text/icon on primary | | |
| color-muted | Subtle fill | | |
| color-border | Hairline separator | | |

### 3.2 Typography Tokens
| Token | Role |
|-------|------|
| font-sans | Primary UI typeface |
| font-mono | Numeric/code readouts (if data-heavy) |

### 3.3 Spacing, Radius, Elevation, Motion Tokens
| Category | Tokens / Scale | Notes |
|----------|----------------|-------|
| Spacing | [scale derived from a base] | |
| Radius | [scale derived from a base radius] | |
| Elevation/Shadow | [tiers] | Used deliberately, not on every surface |
| Motion | [durations, easing] | Honor reduced-motion |

## 4. Semantic & Domain Status Colors
[If the product has meaningful states (status, categories, severity), give each a distinct, learnable color used consistently across every surface (badges, tables, charts, indicators). One source of truth; render via a single component/helper.]
| State / Category | Token | Meaning | Used In |
|------------------|-------|---------|---------|

## 5. Elevation / Surface Tiers
[Discipline over decoration: most surfaces should be flat; reserve elevation for surfaces that genuinely float. Avoid uniform shadows everywhere.]
| Tier | Examples | Background | Shadow | Notes |
|------|----------|------------|--------|-------|
| Flat | app bg, tables, lists, content panels | solid | none | separator via border |
| Raised | primary cards, hero stats | card surface + subtle border | subtle | lift on hover |
| Floating | dialog, sheet, popover, toast, nav overlay | material/overlay | strongest | reserve blur for this tier |

## 6. Typography Scale
| Level | Guidance |
|-------|----------|
| Display / hero metric | [largest, strongest weight] |
| Page title | |
| Section heading | |
| Body | |
| Label / eyebrow | |
| Metadata / numeric | [tabular numerals if data-heavy] |

[For data-heavy products, use tabular/monospaced numerals for changing numbers (times, durations, counts) and verify the chosen typeface supports them; fall back to a monospaced face if not. Establish a real weight/size hierarchy — do not make everything the same weight.]

## 7. Layout & Navigation Shell
[One visual language, adapted per viewport or platform. Describe navigation for each breakpoint/platform.]
| Viewport / Platform | Navigation Pattern | Content Rules |
|---------------------|--------------------|---------------|
| Desktop / large | [e.g., persistent sidebar] | |
| Mobile / small | [e.g., bottom navigation] | |

Route/screen map (if applicable):
| Route / Screen | Access | Purpose |
|----------------|--------|---------|

## 8. Motion & Reduced-Motion Contract
- Animate cheap properties only (opacity/transform-equivalents); avoid animating layout/expensive properties.
- Restraint: short durations, consistent easing, no gratuitous effects.
- Reduced-motion: honor the platform "reduce motion" setting; jump to final state with no content stuck hidden.
| Effect | Location | Duration / Easing | Reduced-Motion Behavior |
|--------|----------|-------------------|-------------------------|

## 9. Component Architecture
[Separate primitives (swappable, no feature logic) from feature/domain components. One component per repeated pattern; do not reinvent per screen.]
| Layer | Location / Naming | Responsibility |
|-------|-------------------|----------------|
| Primitives | [ui layer] | Style + behavior, no feature logic |
| Layout | [layout layer] | Shell, navigation |
| Feature/Domain | [domain layer] | Compose primitives + data |
| Common | [common layer] | Cross-cutting UI (status badge, empty state, etc.) |

## 10. Signature Element
[Optional but powerful: one strong, repeated visual idea that gives the product identity. Define it once and reuse consistently; do not add competing ornaments.]
| Element | Where Used | Rules |
|---------|-----------|-------|

## 11. Empty States & Microcopy
[Voice and tone. Replace generic "No data" with characterful, contextual copy. Use clear action verbs on buttons.]
| Context | Avoid | Use |
|---------|-------|-----|

## 12. Accessibility (UI)
- Focus-visible indicator consistent across all focusable controls.
- Icon-only controls have accessible names.
- Text contrast meets at least WCAG AA; verify text over accent and status fills.
- Keyboard support for primary flows; dialogs trap focus.
- Reduced-motion honored in both CSS and JS.
- Decorative elements marked hidden from assistive tech.
- Color is never the only status indicator; pair it with text, icon, or pattern.

> Full WCAG conformance requires manual testing with assistive technologies and expert review; this document establishes the foundation, not a conformance claim.

> Contrast must be computed, not eyeballed. Do not assert that a pairing passes
> AA. When a contrast checker is available (for example `antislop-human`'s
> `contrast-check.py`), use it; otherwise apply the WCAG relative-luminance
> formula and record the ratio.

## 13. Anti-Slop Contract
[List the AI-tell patterns this product will not ship. Keep it short and specific to the product; these are defaults to reject unless a written purpose justifies one.]
| Rejected by default | Why |
|---------------------|-----|
| Blue-purple or rainbow gradient as the primary color treatment | Generic; signals no brand identity |
| Glow on many elements at once | Amplifies nothing; fastest "made by AI" tell |
| Glass/blur on most surfaces | Flattens hierarchy; nothing is foreground |
| One uniform pill radius on everything | Radius becomes decoration, not hierarchy |
| Large shadow on every card | When everything floats, elevation means nothing |
| Bento grid or uniform card mosaic with no content reason | Template layout, not a decision |
| Icon + number "how it works" in exactly 3 steps when the real process differs | Fits content to a template |
| Trust logos or metrics with no verifiable source | A claim without evidence |
| Emoji as interface iconography | Inconsistent with a designed icon set |

## 14. Design Do's & Don'ts
**Do**
- [project-specific do]

**Don't**
- [project-specific don't]
````

---

## 09-post-mvp-plan.md

Generate only when the project has post-MVP ideas or a feature backlog. This
document is **non-binding**: it catalogs ideas and never changes requirements,
architecture, data model, security rules, or release gates. Read
`references/post-mvp-plan.md` first.

````markdown
# 09 — Post-MVP Plan

> **Status:** Proposal catalog; non-binding · **Owner:** [team/name] · Depends on `00`-`08`
> **Does not change:** requirements, architecture, data model, security rules, or release gates

## 1. Purpose and Status
[This document collects possible work after the current baseline. Nothing here
grants a phase or authorizes implementation. An item becomes real work only
after a promotion record approves its scope, owner, dependencies, and evidence.]

The implementation roadmap remains in `07-roadmap.md`.

## 2. How to Read This Plan
Each item has a short identifier for discussion. The identifier is not a
requirement ID, implies no priority, and does not authorize implementation.

| Status | Meaning |
|--------|---------|
| Candidate | Useful idea with no approved scope |
| Explore | Needs upstream, platform, or product research |
| Planned | Scope accepted for a future release, no phase assigned here |
| Deferred | Postponed until a dependency or decision changes |
| Rejected | Not part of the product direction unless reconsidered |

## 3. Feature Backlog
[One entry per feature. Keep purpose, scope, boundaries, and the questions that
must be answered before approval.]

### POST-001 — [Feature name]
**Status:** Candidate
**Purpose:** [user-facing outcome]
**Possible scope:**
- [capability]

**Boundaries:**
- [what it must not break: security, data, platform, existing flows]

**Needs before approval:** [verification, upstream contract, platform support]

## 4. Surface Map
[Optional. Which surface or module each item would touch.]
| Item | Surface / Module | Notes |
|------|------------------|-------|

## 5. Shared Constraints
[Constraints that apply to every item here, e.g. no new secrets in plaintext,
no platform outside the supported set.]

## 6. Questions Before Promotion
| ID | Question | Why It Matters | Affects |
|----|----------|----------------|---------|
| OQ-001 | [question] | [impact] | POST-001 |

## 7. Promotion Record
When an item is selected, create a separate planning or issue record containing:
- Approved identifier and user-facing outcome.
- Explicit in-scope and out-of-scope behavior.
- Data, security, platform, and upstream decisions.
- Affected baseline requirements and documents.
- Test fixtures, manual evidence, and release gates.
- Ownership for review.
- Rollback or migration behavior.

Until that record exists, entries here remain ideas and must not be treated as
implementation instructions.
````

---

## README.md (document-set index)

Generate when the set spans more than three files. Keep it to a handful of lines.

````markdown
# [Project] — Planning Baseline

This set documents the planning baseline for **[project]**.

**Active stack:** [stack or "not yet decided"]
**Baseline document:** `00-vision.md` (+ `01`-`08` as applicable)

**Superseded sets:**
- [path] — [what it covered], archived [date]

**Notes:**
- [ID ranges or scope notes, e.g. "REQ-001-041 define the v1.0 baseline"]
- [Any document that is non-binding, e.g. `09-post-mvp-plan.md`]
````
