# Output Format

Use compact output by default. Expand into this full structure only when the
topic is large, contested, high-risk, or the user asks for full detail.

````markdown
## Supreme Research Report

### Research Question
- question, decision it feeds, scope boundaries

### Source Inventory
| Source ID | Type | Source | Location | Notes |
|-----------|------|--------|----------|-------|
| SRC-001 | Codebase | ... | `path:line` or doc section | ... |

### Verified Facts
| ID | Fact | Source | Confidence |
|----|------|--------|------------|
| FACT-001 | ... | SRC-001 | High |

### Options Comparison (when a choice is researched)
| Option | Evidence | Fit | Trade-offs | Unknowns |
|--------|----------|-----|------------|----------|

### Assumptions
#### ASM-001
Source basis: ... | Assumption: ... | Risk if wrong: ...

### Open Questions
#### OQ-001
Question: ... | Why it matters: ... | What would resolve it: ...

### Negative Evidence
- Searched: ... | Not found: ... | Expected location: ...

### Machine-Readable Contract
```json
{
  "skill": "supreme-research",
  "project": "<name>",
  "mode": "evidence-gathering",
  "source_ids": [],
  "fact_ids": [],
  "option_ids": [],
  "assumption_ids": [],
  "open_question_ids": [],
  "risk_ids": [],
  "recommended_next_skill": "supreme-blueprint"
}
```
````

Keep the contract compact. It is a handoff index, not a duplicate of the report.

Use the shared contract shape and ID registry at `references/shared/`.
