# Output Format

Use compact output by default. Expand into this full structure only when the document is large, ambiguous, high-risk, or the user asks for full detail.

````markdown
## Supreme Analysis Report

### Executive Summary
- what the project/feature is, primary users, main capabilities, notable constraints, major ambiguities

### Source Inventory
| Source ID | Source | Notes |
|-----------|--------|-------|
| SRC-001   | ...    | ...   |

### Requirement Matrix
| ID | Type | Requirement | Priority | Source | Confidence | Acceptance Criteria |
|----|------|-------------|----------|--------|------------|---------------------|
| REQ-001 | Functional | ... | Unspecified | SRC-001 | High | ... |

### Requirement Details
For each requirement: ID, title, type, priority, source, confidence, description, acceptance criteria, dependencies, notes.

### Global Constraints
#### CON-001
Type: ... | Source: ... | Description: ...

### Assumptions
#### ASM-001
Source basis: ... | Assumption: ... | Risk if wrong: ...

### Open Questions
#### OQ-001
Question: ... | Why it matters: ... | Affected requirements: ...

### Risk Register
| Risk ID | Risk | Type | Severity | Evidence | Mitigation |
|---------|------|------|----------|----------|------------|
| RISK-001 | ... | ... | ... | ... | ... |

### Out of Scope
Features explicitly excluded by the source.

### Machine-Readable Contract
```json
{
  "skill": "supreme-analysis",
  "project": "<name>",
  "mode": "greenfield | baseline",
  "requirement_ids": [],
  "constraint_ids": [],
  "assumption_ids": [],
  "open_question_ids": [],
  "risk_ids": [],
  "conflict_ids": [],
  "priority_counts": { "critical": 0, "high": 0, "medium": 0, "low": 0, "unspecified": 0 },
  "recommended_next_skill": "supreme-audit"
}
```
````
Keep the contract compact. It is a handoff index, not a duplicate of the report.

Use the shared contract shape and ID registry at `../references/shared/`.
