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
| No unconfirmed vendors | mark as `ASM-XXX` or open question | naming a framework/cloud as a decision |
| Conditional over absolute | "when a session is active, ..." | "the system is always authenticated" |

Every factual claim ties to a source (`SRC-XXX`) or is marked as an assumption
(`ASM-XXX`). If neither is possible, it is an open question (`OQ-XXX`).

## 2. Readability

- **Short sentences.** Aim for one idea per sentence. Split anything that needs a
  second comma-clause to stay true.
- **Active voice.** Say who does what. "The service validates the token", not
  "the token is validated".
- **One term per concept.** Pick one word for a thing and keep it. Define it in
  the glossary (`00-vision.md`).
- **Tables for comparison.** Use tables for status, matrices, and options. Use
  prose for reasoning and context.
- **Front-load the point.** Put the decision or outcome in the first line of a
  section, then the detail.
- **No filler.** Remove openers that announce instead of inform ("It is important
  to note that", "In order to", "At its core").
- **Consistent structure.** Every requirement row, ADR, and roadmap step uses the
  same field order.

## 3. Relevant Topics Only

Do not fill a section because the template has it. A thin, honest document beats
a complete-looking one with invented content.

| Situation | Write |
|-----------|-------|
| Section does not apply | `Not applicable — <short reason>` |
| Topic is unknown | an open question, not a guess |
| Topic is out of scope | state it in Out of Scope with a rationale |
| Data is missing | an assumption, clearly marked |

Examples:
- A CLI tool with no UI: `08-design-system.md` is skipped and the reason is
  recorded in `00-vision.md`.
- A local desktop app with no service SLOs: `06` marks SLI/SLO `Not applicable`
  and describes local logs instead.
- A project with no external consumers: the integration map in `04` is
  `Not applicable`.

## 4. AI-Slop Vocabulary to Avoid

These words appear far more in generated text than in real planning. They add
tone, not information.

> unlock, elevate, empower, seamless, robust, comprehensive, cutting-edge,
> revolutionary, game-changer, next-level, delve, showcase, testament, landscape
> (abstract), journey (abstract), leverage (as a verb for "use")

Replace with the plain action or the concrete outcome.

| Slop | Plain |
|------|-------|
| "seamless integration" | "one HTTP call, no manual step" |
| "robust error handling" | "retries three times, then surfaces the error" |
| "comprehensive coverage" | "covers the listed cases" |
| "leverage the cache" | "read from the cache" |

Also avoid:
- Chatbot closers ("I hope this helps", "Let me know if you need more").
- Significance inflation ("marks a pivotal moment", "a new era of").
- Fake-candid openers ("Honestly?", "Here's the thing").
- ALL-CAPS emphasis inside a sentence.

## 5. Language of the Document

- Match the user's or project's language. If the user writes in Indonesian,
  write the document in Indonesian.
- Keep technical terms in their common form when there is no settled translation
  (for example "deployment", "token", "runtime"). Do not invent translations that
  readers will not recognize.
- Keep code identifiers, file paths, and API names exactly as they are.
- Use one language for headings and one for body; do not mix mid-sentence.

## 6. Final Readability Pass

Before delivering the set:

- [ ] Every claim is sourced (`SRC-XXX`) or marked (`ASM-XXX`).
- [ ] No absolute or unverifiable claim remains.
- [ ] No unconfirmed vendor or library is stated as a decision.
- [ ] Each concept has one term, defined in the glossary.
- [ ] Sections that do not apply say `Not applicable` with a reason.
- [ ] No slop vocabulary from §4 remains.
- [ ] The document is in the user's or project's language.
- [ ] A reader new to the project can follow `00` -> `07` without outside notes.
