# Project Memory (opt-in)

Single source of truth for the optional project-memory schema used by
supreme-execute. It is off by default: enable it only when the user explicitly
asks for persistent memory across runs. Without an explicit request, keep all
output in the current report and do not write any memory files.

## Schema

Save as JSON at .supreme/instincts.json (relative to the target project).

~~~json
{
  "project": "<name>",
  "version": 1,
  "updated_at": "<ISO-8601>",
  "instincts": [
    {
      "id": "INS-001",
      "observation": "What was learned from a completed step",
      "evidence": "commit hash, test result, or file reference",
      "confidence": "high | medium | low"
    }
  ]
}
~~~

## Rules

- Write only after a step is verified. Never record unverified guesses as
  instincts.
- Keep each entry to one observation with one piece of evidence.
- Append rather than rewrite; renumbering is not allowed.
- If the user has not opted in, this file must not be created.
