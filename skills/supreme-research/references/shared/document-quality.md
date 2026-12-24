# Document Quality: Language, Readability, and Relevant Topics

Use this reference before finalizing any planning document set. It keeps the
output safe to read, easy to understand, and focused on topics that actually
apply to the project.

## 1. Safe Language

Planning documents are read by people who will act on them. Write so nothing can
be misread as a promise that was never made.

| Rule | Do | Avoid |
|------|----|-------|
| No absolute claims | "rejects invalid input at the interface boundary" | "always secure", "never fails", "100% safe" |
| No unverifiable claims | "meets WCAG AA for the listed pairings" | "fully accessible", "world-class UX" |
| No unnamed authority | name the source, or omit the claim | "experts agree", "industry standard" |
| No fabricated metrics | state the metric or mark it an open question | "fast", "scales well", "optimized" |
| No unconfirmed vendors | mark as ASM-XXX or open question | naming a framework/cloud as a decision |
| Conditional over absolute | "when a session is active, ..." | "the system is always authenticated" |

Every factual claim ties to a source (SRC-XXX) or is marked as an assumption
(ASM-XXX). If neither is possible, it is an open question (OQ-XXX).

## 2. Readability

- Short sentences. One idea per sentence. Split anything that needs a second
  clause to stay true.
- Active voice. Say who does what.
- One term per concept. Define it in the glossary (00-vision.md).
- Tables for comparison and status; prose for reasoning and context.
- Front-load the point: decision or outcome in the first line.
- No filler openers ("It is important to note that", "In order to").
- Consistent field order in every requirement row, ADR, and roadmap step.

## 3. Relevant Topics Only

Do not fill a section because the template has it. A thin, honest document beats
a complete-looking one with invented content.

| Situation | Write |
|-----------|-------|
| Section does not apply | Not applicable — <short reason> |
| Topic is unknown | an open question, not a guess |
| Topic is out of scope | state it in Out of Scope with rationale |
| Data is missing | an assumption, clearly marked |

## 4. AI-Slop Vocabulary to Avoid

unlock, elevate, empower, seamless, robust, comprehensive, cutting-edge,
revolutionary, game-changer, next-level, delve, showcase, testament, landscape
(abstract), journey (abstract), leverage (as verb for "use").

Replace with the plain action or concrete outcome. Also avoid chatbot closers
("I hope this helps"), significance inflation ("marks a pivotal moment"),
fake-candid openers ("Honestly?"), and ALL-CAPS emphasis inside a sentence.

## 5. Language of the Document

- Match the user's or project's language.
- Keep technical terms in their common form when no settled translation exists.
- Keep code identifiers, file paths, and API names exactly as they are.
- Use one language for headings and one for body; do not mix mid-sentence.

## 6. Compact Output

Compact output is the default for every supreme-* skill. Expand to the full
structure only when the document is large, ambiguous, high-risk, or the user
asks for full detail. "Compact" means: tables and short bullet lines over
prose, no restating the full report inside the handoff contract, and no section
filled with content that does not apply (write Not applicable with a reason).

## 7. Final Readability Pass

Before delivering:

- [ ] Every claim is sourced (SRC-XXX) or marked (ASM-XXX).
- [ ] No absolute or unverifiable claim remains.
- [ ] No unconfirmed vendor or library is stated as a decision.
- [ ] Each concept has one term, defined in the glossary.
- [ ] Sections that do not apply say Not applicable with a reason.
- [ ] No slop vocabulary from section 4 remains.
- [ ] The document is in the user's or project's language.
