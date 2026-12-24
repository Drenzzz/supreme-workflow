# Output Format

## Step Report

````markdown
STEP-001: [commit-message]
Status: Done / Partial / Blocked / Failed / Skipped
Requirements: REQ-001
Files changed: [list]
Build: [passed / failed / not run + reason]
Typecheck: [passed / failed / not run + reason]
RED Check: [failed as expected / not applicable / not run + reason]
GREEN Verification: [passed / failed / not run + reason]
Step Review: [security / regression / test / scope notes]
Commit: [hash or not committed]
```

A step may only report `Status: Done` when `Build` is `passed`, or a recorded
substitute gate passed. Otherwise the status is `Blocked`.`

## Completion Report

````markdown
## Supreme Execute - Complete

### Summary
- Steps completed: [N/N]
- Files changed: [list]
- Commits: [list of hashes and messages]
- Build: [all passed / some failed / not run]
- Verification: [all passed / partial / failed / not run]

### What was implemented
- [summary of changes]

### Verification Summary
| Step | Requirement IDs | Build | Tests | Verification | Residual Risk |
|------|-----------------|-------|-------|--------------|---------------|
| STEP-001 | REQ-001 | passed | passed | passed | none |

### Warnings / Blockers
- [any issues encountered]

### Remaining Work
- [what still needs to be done]

### Machine-Readable Execution Log
```json
{
  "skill": "supreme-execute",
  "project": "<name>",
  "completed_step_ids": [],
  "failed_step_ids": [],
  "test_ids": [],
  "remaining_work": [],
  "blocked_items": [],
  "verification_summary": "passed|partial|failed|not_run",
  "build_summary": "passed|partial|failed|not_run"
}
```
````

Keep the execution log compact. It is a handoff summary, not a duplicate of every step report.

## Optional Project Memory

Project memory is opt-in. Follow the shared schema at
`../references/shared/project-memory.md`; save to `.supreme/instincts.json` and only
when the user explicitly asks for project memory or the approved plan includes it.

Record only compact, project-scoped patterns from successful steps: useful
verification commands, recurring blockers, naming/testing/error-handling
conventions, and confidence. Never store secrets. Do not let learning artifacts
expand implementation scope or commits unexpectedly.
