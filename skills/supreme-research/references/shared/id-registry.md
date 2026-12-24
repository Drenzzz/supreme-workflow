# ID Registry

Single source of truth for stable IDs across the supreme-* chain. Assign in
first-seen logical order, never renumber a published ID. If an item is removed,
mark it Removed or Out of Scope instead of reusing its number. Append new IDs
for newly discovered items.

| Prefix | Owned by | Meaning |
|--------|----------|---------|
| SRC-001 | supreme-research, supreme-analysis, supreme-blueprint | Verified source |
| FACT-001 | supreme-research | Verified fact (observed, sourced) |
| OPT-001 | supreme-research | Compared option in a research report |
| REQ-001 | supreme-analysis | Requirement |
| CON-001 | supreme-analysis | Global constraint |
| ASM-001 | all skills | Assumption (inferred, not stated) |
| OQ-001 | all skills | Open question |
| RISK-001 | supreme-analysis, supreme-audit | Risk |
| CF-001 | supreme-analysis | Conflict between sources |
| GOAL-001 | supreme-blueprint | Goal in vision |
| FIND-001 | supreme-audit | Audit/review finding (handoff to planning as Audit Basis) |
| STEP-001 | supreme-blueprint, supreme-planning | Roadmap / execution step |
| TEST-001 | supreme-planning, supreme-execute | Verification item |
| ADR-001 | supreme-blueprint | Architecture decision |
| DS-001 | supreme-blueprint | Design-system decision (UI projects) |
| POST-001 | supreme-blueprint | Post-MVP backlog item (non-binding, doc 09 only) |
| REL-001 | supreme-blueprint | Release item |
| INS-001 | supreme-execute | Project-memory instinct (opt-in only) |

Domain-scoped requirement IDs (for example FR-AUTH-01, NFR-SEC-01) are allowed
in place of flat REQ-001 only when every requirement still carries the full
metadata set (ID, type, priority, source, confidence, acceptance criteria) and
IDs are assigned in first-seen order. Never mix both schemes in one project.
