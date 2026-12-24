# Output Format

Use compact output by default. Expand into this full structure only when useful.

````markdown
## Supreme Implementation Plan

### Planning Summary
- Requirements addressed: [N]
- Steps: [N]
- Highest risk area: [...]
- Commits allowed: [yes/no/requires approval]
- Dependencies/migrations involved: [yes/no]

### Requirements In Scope
| Requirement | Audit Status | Planned Steps |
|-------------|-------------|---------------|
| REQ-001     | Partial     | STEP-001      |

### Findings In Scope
| Finding | Severity | Covered By | Deferred? |
|---------|----------|------------|-----------|
| FIND-001 | high | STEP-001 | no |

### Requirements Out of Scope
- [Done/Not Applicable/excluded requirements]

### Conflicts Carried Forward
[Conflicts from analysis (`CF-XXX`) that remain unresolved. Do not plan code that depends on an unresolved conflict without marking it a decision step.]
| Conflict | Affected Requirements | Decision Needed | Decision Step |
|----------|-----------------------|-----------------|---------------|

### Assumptions
- [assumption 1]

### Plan Quality Gate
- [ ] All partial/missing requirements covered or deferred
- [ ] Every step's Audit Basis references a real FIND-XXX, or states why none applies
- [ ] Review findings covered or accepted as known risk
- [ ] Each step is atomic and independently reviewable
- [ ] Each step has verification, including the build/compile command or a substitute gate
- [ ] Destructive/migration steps explicitly justified

### Steps
[STEP-001, STEP-002, ...]

### Commit Sequence
Step 1: feat(scope): add database schema
Step 2: feat(scope): implement API endpoints
...

### Risk Register
| Risk ID | Step | Risk | Severity | Mitigation |
|---------|------|------|----------|------------|

### Refinement Notes
- [what was split, merged, reordered, deferred, or de-risked]

### Machine-Readable Contract
```json
{
  "skill": "supreme-planning",
  "project": "<name>",
  "commit_policy": "requires_explicit_approval",
  "step_ids": [],
  "requirement_ids": [],
  "finding_ids": [],
  "test_ids": [],
  "risk_ids": [],
  "high_risk_step_ids": [],
  "stop_condition_ids": [],
  "recommended_next_skill": "supreme-execute"
}
```
````
Keep the contract compact. It is a handoff index for execution, not a duplicate of the step details.
