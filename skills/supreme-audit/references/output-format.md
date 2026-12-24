# Output Format

Use compact output by default. Expand into this full structure only when useful.

````markdown
## Supreme Audit Report

### Project Overview
- project type, tech stack, structure summary

### Repository Discovery
| Area | Evidence | Notes |
|------|----------|-------|

### Requirements Status
| ID | Requirement | Impl. Status | Verification | Overall | Evidence | Notes |
|----|-------------|-------------|-------------|---------|----------|-------|
| REQ-001 | ... | Implemented | Missing Tests | Partial | `src/file.ts:42` | ... |

### Evidence Matrix
| ID | Implementation Evidence | Test Evidence | Evidence Strength | Verification Gap |
|----|-------------------------|---------------|-------------------|------------------|

### Review Findings
| ID | Severity | Finding | Evidence | Failure Mode | Recommendation |
|----|----------|---------|----------|--------------|----------------|
| FIND-001 | ... | ... | `path:line` | ... | ... |

`FIND-XXX` is the stable finding ID consumed by `supreme-planning` as `Audit Basis`.
Assign in first-seen order and never renumber.

### Highest Risk Gaps
- [gap 1]

### Risk Register
| Risk ID | Requirement | Risk | Severity | Evidence | Recommendation |
|---------|-------------|------|----------|----------|----------------|
| RISK-001 | REQ-001 | ... | ... | ... | ... |

### Conflicts Carried From Analysis
[Requirements the analysis marked `CF-XXX` and that the codebase does not resolve. Do not silently drop them.]
| Conflict ID | Affected Requirements | Audit Observation | Still Unresolved? |
|-------------|-----------------------|-------------------|-------------------|

### Recommendations
- [recommendation 1]

### Machine-Readable Contract
```json
{
  "skill": "supreme-audit",
  "project": "<name>",
  "status_counts": {
    "done": 0,
    "partial": 0,
    "missing": 0,
    "blocked": 0,
    "not_applicable": 0
  },
  "requirement_ids": [],
  "finding_ids": [],
  "blocked_ids": [],
  "recommended_next_skill": "supreme-planning"
}
```
````
Keep the contract compact. It is a handoff index for planning, not a duplicate of the evidence matrix.
