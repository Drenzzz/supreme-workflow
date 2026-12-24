# Priority, Confidence, and Severity Vocabularies

Single source of truth for the shared vocabularies. Assign a value only from
explicit source language; if unclear, use Unspecified rather than guessing.

## Priority

| Value | Use when the source says |
|-------|--------------------------|
| Critical | critical, must not fail, safety/legal blocker, launch blocker |
| High | must, required, blocking, mandatory |
| Medium | should, expected, important but not blocking |
| Low | nice to have, optional, later |
| Unspecified | not clear from source |

Older output may contain "Explicit High" and similar. Treat "Explicit <X>" as
identical to <X> and prefer the plain value in new output.

## Confidence

Measures how strongly an item is supported by source material.

| Value | Meaning |
|-------|---------|
| High | Directly and clearly stated or observed |
| Medium | Stated but ambiguous in scope, priority, or wording |
| Low | Inferred, assumption-based, or dependent on missing context |

## Severity (audit findings)

Supreme-audit findings use severity; keep it evidence-based and do not inflate
it without evidence.

| Value | Meaning |
|-------|---------|
| Critical | Exploitable or data-loss risk proven by concrete evidence |
| High | Likely failure or serious defect with concrete evidence |
| Medium | Real defect or gap with limited blast radius |
| Low | Minor issue or maintainability risk |
| Info | Observation only; no defect proven |

A finding that also carries risk gets its own RISK-XXX entry in the risk
register; the FIND-XXX stays the primary ID.
