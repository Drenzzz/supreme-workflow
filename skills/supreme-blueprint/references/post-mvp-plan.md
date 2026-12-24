# Post-MVP Plan Guidance

Use this reference when the project has post-MVP ideas or a feature backlog and
you are generating `09-post-mvp-plan.md`. The goal is a place to collect useful
ideas without letting them quietly become requirements.

## 1. What This Document Is

`09-post-mvp-plan.md` is a **proposal catalog**. It records ideas for work after
the current baseline. It is deliberately non-binding.

It does **not**:
- change requirements (`01`),
- change architecture or ADRs (`02`),
- change the data model (`03`),
- weaken security or privacy rules (`05`),
- change release gates (`07`).

The implementation roadmap stays in `07-roadmap.md`. This document grants no
phase to any entry.

## 2. Why Keep It Separate

- **Protects the baseline.** Locked decisions stay locked. New ideas land here
  instead of leaking into a requirement table.
- **One home per idea.** Each feature gets one description, one status, and one
  set of dependencies, so the same idea is not described in three places.
- **Makes promotion explicit.** An idea becomes work only through a recorded
  decision, not by drifting into the plan.

## 3. Identifier Rules

- Use `POST-XXX` (`POST-001`, `POST-002`, ...).
- `POST-XXX` is **not** a requirement ID. It implies no priority and authorizes
  no implementation.
- Assign IDs in first-seen order. Do not renumber existing IDs.
- Never reuse a `POST` ID for a different idea.
- Do not mix `POST-XXX` with the requirement scheme (`REQ-XXX` or `FR-XXX`).

## 4. Status Vocabulary

Use one status per entry, from this fixed set:

| Status | Meaning |
|--------|---------|
| Candidate | Useful idea with no approved implementation scope |
| Explore | Needs upstream, platform, or product research |
| Planned | Scope is accepted for a future release, but no phase is assigned here |
| Deferred | Explicitly postponed until a dependency or product decision changes |
| Rejected | Not part of the product direction unless reconsidered |

Do not invent extra statuses. If an entry is unclear, use `Explore` and add an
open question.

## 5. Entry Shape

Each entry answers four questions:

1. **Purpose** — the user-facing outcome.
2. **Possible scope** — what the work would include.
3. **Boundaries** — what it must not break (security, data, platform, existing
   flows).
4. **Needs before approval** — the verification or research required first.

Keep entries short. This is a catalog, not a design document.

## 6. Promotion Record

An entry becomes real work only after a promotion record exists. The record is a
separate planning or issue artifact, not an edit to this catalog, and it must
state:

- Approved identifier and user-facing outcome.
- Explicit in-scope and out-of-scope behavior.
- Data, security, platform, and upstream decisions.
- Affected baseline requirements and documents.
- Test fixtures, manual evidence, and release gates.
- Ownership for review.
- Rollback or migration behavior.

After promotion, the new requirement is written into `01-requirements.md` with a
normal `REQ-XXX` ID and the full metadata set. The `POST` entry is then marked
`Planned` (or `Rejected`), and the promotion record is referenced.

## 7. Interaction With Other Skills

- `supreme-planning` plans only for requirements whose audit status is Missing,
  Partial, or Blocked. A `POST-XXX` item is not a requirement, so it is out of
  scope until promoted.
- `supreme-audit` audits the codebase against requirements. `POST` entries are
  not audited; only promoted requirements are.
- If the user wants to act on a `POST` entry now, promote it first, then plan it.

## 8. Quality Checklist

Before finalizing `09-post-mvp-plan.md`, verify:

- [ ] The header marks the document non-binding.
- [ ] Every entry has a `POST-XXX` ID, a status from the fixed set, and the four
      parts (purpose, scope, boundaries, needs before approval).
- [ ] No entry changes or contradicts a requirement, ADR, gate, or security rule.
- [ ] The promotion record requirements are stated.
- [ ] `07-roadmap.md` remains the only place with phases.
- [ ] Open questions are explicit when an entry is unclear.
