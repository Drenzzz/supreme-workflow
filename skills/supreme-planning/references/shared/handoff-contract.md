# Handoff Contract

Single source of truth for the compact machine-readable block each skill ends
with, so downstream skills can pick up the work without re-reading everything.
Keep it an index, not a duplicate of the report. Each skill fills only the
fields it owns; unknown fields are omitted, not invented.

~~~json
{
  "skill": "<skill-name>",
  "project": "<name>",
  "mode": "<skill mode>",
  "source_ids": [],
  "fact_ids": [],
  "option_ids": [],
  "requirement_ids": [],
  "constraint_ids": [],
  "assumption_ids": [],
  "open_question_ids": [],
  "risk_ids": [],
  "conflict_ids": [],
  "finding_ids": [],
  "blocked_ids": [],
  "status_counts": { "done": 0, "partial": 0, "missing": 0, "blocked": 0, "not_applicable": 0 },
  "priority_counts": { "critical": 0, "high": 0, "medium": 0, "low": 0, "unspecified": 0 },
  "recommended_next_skill": "<next-skill>"
}
~~~

Chain order: supreme-research -> supreme-blueprint -> supreme-analysis -> supreme-audit ->
supreme-planning -> supreme-execute.

- supreme-research hands off verified SRC/FACT evidence to supreme-blueprint (authoring) or supreme-analysis (baseline).
- supreme-blueprint hands off planning documents (00-09) to supreme-analysis.
- supreme-analysis hands off the requirement baseline to supreme-audit.
- supreme-audit hands off FIND-XXX findings to supreme-planning (Audit Basis).
- supreme-planning hands off STEP-XXX steps to supreme-execute.
- supreme-execute hands off verification results back for re-audit.

Each skill's own references/output-format.md defines its concrete JSON shape;
this file defines only the shared fields and key names.
