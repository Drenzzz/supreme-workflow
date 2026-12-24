# ADR — Architecture Decision Record

Use ADRs to document important technical, architectural, operational, or product
delivery decisions. ADRs must be stack-neutral by default and must not select a
specific technology unless the source context justifies it.

## ADR Format

```markdown
### ADR-001 — [Short decision title]

- **Status:** Proposed / Accepted / Superseded / Deprecated
- **Decision:** [what is decided]
- **Context:** [why the decision is needed: goals, constraints, requirements, risks]
- **Options Considered:**
  - Option A: [summary]
  - Option B: [summary]
  - Option C: [summary]
- **Reason:** [why the selected option best fits the context]
- **Consequences:** [trade-offs, operational burden, limitations, follow-up work]
- **Related:** [REQ-001, CON-001, RISK-001, STEP-001, source IDs]
```

An ADR is a record, not a draft. Once its status is `Accepted`, do not silently
rewrite it: supersede it with a new ADR and mark the old one `Superseded`. This
mirrors the document lifecycle rule in `SKILL.md`. Write consequences plainly —
no absolute claims, and name a technology only when the context justifies it.

## Example 1 — Architecture Pattern

```markdown
### ADR-001 — Use a modular application architecture

- **Status:** Proposed
- **Decision:** Structure the system as a modular application with clearly separated domain, interface, data, and operations concerns.
- **Context:** The project needs maintainable growth, clear ownership boundaries, and a deployment model that does not require distributed-system complexity at the initial scale.
- **Options Considered:**
  - Single unstructured application: simplest initially, but high coupling risk.
  - Modular application: clear boundaries with moderate operational simplicity.
  - Distributed services: stronger independent scaling, but higher operational and integration complexity.
- **Reason:** The modular approach provides separation of concerns without introducing premature distributed-system overhead.
- **Consequences:** Module boundaries must be documented and enforced. If scale or team ownership changes, some modules may later become separate services.
- **Related:** GOAL-001, REQ-001, RISK-001
```

## Example 2 — Data Storage Category

```markdown
### ADR-002 — Use a persistent transactional data store for core records

- **Status:** Proposed
- **Decision:** Use a transactional data store for core business records and document the selected implementation after storage constraints are confirmed.
- **Context:** The system needs durable records, validation rules, queryability, backup/restore, and clear ownership of critical data.
- **Options Considered:**
  - Relational data store: strong constraints and queryability.
  - Document data store: flexible shape and simpler nested data modeling.
  - External system as source of truth: less local ownership but dependency risk.
- **Reason:** A transactional store category is required, but the exact product should be selected only after deployment, team skill, compliance, and integration constraints are known.
- **Consequences:** A follow-up ADR is required for the concrete database/product choice. Data retention, migration, indexing, and backup strategy must be planned.
- **Related:** REQ-003, CON-001, OQ-001
```

## Example 3 — Interface Strategy

```markdown
### ADR-003 — Define explicit contracts for external interfaces

- **Status:** Proposed
- **Decision:** All external-facing interfaces must have documented input, output, error, versioning, and security contracts.
- **Context:** The project has multiple consumers/integrations and needs predictable change management.
- **Options Considered:**
  - Informal interface documentation: fast but fragile.
  - Explicit contracts: moderate upfront work with better compatibility.
  - Generated contracts from implementation only: useful but may hide product-level intent.
- **Reason:** Explicit contracts reduce integration risk and support testing, versioning, and release governance.
- **Consequences:** Contract changes need review. Tests should verify important compatibility guarantees.
- **Related:** REQ-004, RISK-002
```

## When To Create ADRs

Create ADRs for decisions that are:

1. **Hard to reverse:** architecture style, storage category, cloud/provider, language/runtime, auth model.
2. **Cross-cutting:** repository structure, deployment model, observability, identity, data ownership.
3. **Risk-bearing:** security, compliance, migration, availability, disaster recovery.
4. **Alternative-rich:** multiple reasonable options exist and trade-offs matter.
5. **Constraint-setting:** the decision limits future choices or imposes operational obligations.

Do not create ADRs for:

- Small implementation details.
- Naming preferences with no long-term effect.
- UI copy, colors, or minor layout choices unless they are governed by formal design policy.
- A technology choice that has not been requested, observed, constrained, or justified.

## Decision Categories

Common ADR topics:

| Category | Examples |
|----------|----------|
| Architecture Pattern | monolith, modular app, microservices, event-driven, serverless, embedded |
| Repository Strategy | single repo, monorepo, multi-repo, package boundaries |
| Runtime / Language | runtime choice, language constraints, package/build strategy |
| Data | storage category, consistency, retention, migration, backup/restore |
| Interfaces | API style, CLI contract, SDK design, events, webhooks, file exchange |
| Integration | third-party dependency, messaging, synchronization, fallback |
| Identity and Access | authn/authz model, tenant isolation, service identity |
| Security and Compliance | secrets, audit trail, encryption, policy evidence |
| Operations | hosting, deployment, observability, incident response, DR |
| Testing and Release | contract testing, migration validation, rollout strategy |
| Experience | UI/UX architecture, CLI UX, developer experience, workflow model |

## Technology Decision Checklist

Before selecting a concrete technology, framework, database, cloud provider,
library, runtime, or tool, answer:

| Question | Required Evidence |
|----------|-------------------|
| Was it explicitly requested? | User input, source document, existing standard |
| Is it already used in the codebase? | Existing repo inspection |
| Is it required by constraints? | Organization, hosting, compliance, procurement, licensing |
| Does the team have capability to operate it? | Team skill, hiring, support model |
| Does it fit scale and risk? | Traffic, data size, reliability, compliance, cost |
| Are alternatives viable? | At least one alternative for major decisions |
| What are the trade-offs? | Operational, security, migration, cost, maintainability |
| Is the decision confirmed or assumed? | Source ID or `ASM-XXX` |

If the answer is not supported by evidence, do not present the technology as a
confirmed decision. Put it under assumptions or open questions.

## Best Practices

1. One ADR = one decision.
2. Record the context enough for future readers to understand why.
3. Include alternatives for important decisions.
4. Be explicit about consequences and operational burden.
5. Link ADRs to requirements, constraints, risks, and sources.
6. Prefer category-level decisions when concrete technology is not confirmed.
7. Treat accepted ADRs as stable records; supersede with a new ADR instead of silently rewriting history.
