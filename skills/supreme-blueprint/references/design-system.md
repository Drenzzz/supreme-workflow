# Design System Guidance

Use this reference when the project has a human-facing UI (web, mobile, desktop,
or multi-platform) and you are generating `08-design-system.md`. The goal is a
design system that is opinionated, consistent, accessible, and stack-neutral by
default. Concrete framework, CSS, or component-library syntax in examples is
illustrative only — do not adopt a specific stack unless the input, existing
code, organization standard, or an explicit assumption justifies it.

## 0. Design Read & Three Dials

Before writing anything else, read the brief and set three dials. The dials drive
every later decision and hold from the first screen to the last.

> Reading this as: `<page kind>` for `<audience>`, in a `<visual language>` style,
> dial ENERGY n / RHYTHM n / MOTION n.

| Dial | 1 | 2 | 3 | Question |
|------|---|---|---|----------|
| ENERGY | Calm, quiet (Linear, GOV.UK) | Balanced (Stripe, Vercel) | Bold (agency, Awwwards) | How hard does this design say hello? |
| RHYTHM | Uniform grid, predictable | Mostly consistent, a few breaks | Asymmetric, varied | How much do sections change from each other? |
| MOTION | Hover and focus only | Transitions, scroll-reveal | Choreography, parallax | How much motion, and why? |

Set the dials from the product type, audience, and brand — not from taste alone.
A public-service tool sets ENERGY 1 / RHYTHM 1 / MOTION 1. A designer portfolio
might set ENERGY 3 / RHYTHM 3 / MOTION 2. Record the values and the reason in
`08 §1`.

If there is no direction at all and the user cannot be asked, label the result
"draft without direction" and use the honest minimum: ENERGY 1 / RHYTHM 1 /
MOTION 1. Never silently fall back to a neutral default and present it as final.

## 1. Anti-Slop Principles

A weak UI is not "ugly" — it is generic. Default component kits, one neutral gray
ramp, a single safe accent, and uniform soft shadows converge to an anonymous
look. Counter this with a few specific, deliberate decisions, not more noise.

- **Have an opinion.** Choose an ownable accent and a real point of view for the
  domain instead of the safest default.
- **Specific beats generic.** Every product-defining surface (the data it shows,
  the states it has) deserves a designed treatment, not a placeholder.
- **Restraint is a feature.** A few strong, repeated ideas outperform many
  competing effects. Convergence to a template is a red flag.
- **Discipline over decoration.** Use elevation, motion, and color deliberately;
  overuse flattens hierarchy and signals slop.

Record the deliberate decisions as `DS-XXX` entries in `08 §1`.

### 1.1 Purpose Gate

Before adding any visual technique — gradient, glass, glow, texture, animation,
shadow — answer: **what does this serve?** If the only answer is "it looks
modern", "it looks safe", or "it looks AI", drop it or rework it. If the answer
names a hierarchy, identity, or readability goal, keep it and write the reason
down.

### 1.2 Anti-Slop Contract

These patterns are rejected by default. A written purpose can justify one; habit
cannot.

| Rejected by default | Why it reads as slop |
|---------------------|----------------------|
| Blue-purple / rainbow gradient as the primary color treatment | Signals no brand identity |
| Glow on many elements at once | Amplifies nothing; strongest "made by AI" tell |
| Glass/blur on most surfaces | Flattens hierarchy; nothing is foreground |
| One uniform pill radius on everything | Radius stops being a hierarchy tool |
| Large shadow on every card | When everything floats, elevation means nothing |
| Bento grid or uniform card mosaic with no content reason | Template layout, not a decision |
| Icon + number "how it works" forced to exactly 3 steps | Fits content to a template |
| "Trusted by" logos or metrics with no verifiable source | A claim without evidence |
| Emoji as interface iconography | Inconsistent with a designed icon set |
| Background grid or dot pattern as default "tech" texture | Texture without intent |

## 2. Design Tokens & Stack Neutrality

- Semantic tokens are the single source of truth. Components reference tokens,
  never hardcoded values (no raw color/spacing literals scattered in code).
- Name tokens by role (background, foreground, primary, muted, border, status-*),
  not by raw value, so themes can change without touching components.
- When both light and dark modes apply, treat them as co-equal: define and test
  both, do not bolt one on later.
- Derive spacing and radius scales from a small base rather than ad-hoc values.
- Do not default to a specific design library, CSS framework, color format, or
  component kit. If one is chosen, justify it (input, existing code, constraint)
  or mark it as an assumption (`ASM-XXX`). This mirrors the stack-neutrality rule
  for architecture.

## 3. Semantic & Domain Status Colors

If the product surfaces meaningful states (status, severity, category), give each
a distinct, learnable color and use it identically across every surface: badges,
tables, calendars, charts, indicators. Render through one component or helper so
the mapping lives in a single place. Users learn the color language once; keep it
consistent everywhere. Keep status hues distinct from the primary accent unless a
state intentionally equals the accent.

## 4. Elevation & Surface Tiers

- Default most surfaces to flat; separate with borders/background, not shadow.
- Reserve raised elevation for surfaces that genuinely stand out (primary cards,
  hero metrics).
- Reserve the strongest elevation and any blur/material effect for truly floating
  surfaces (dialogs, sheets, popovers, toasts, overlay navigation).
- Do not combine heavy shadow and heavy border on the same element; pick one
  source of separation. Avoid uniform shadows on everything.

## 5. Typography

- Establish a real weight and size hierarchy. Everything at one weight is a slop
  signal.
- For data-heavy products, treat numbers as instruments: use tabular (aligned)
  numerals for changing values (times, durations, counts, percentages). Verify
  the chosen typeface supports tabular figures; if not, use a monospaced face for
  numeric readouts. This is not optional for number-centric UIs.
- Apply text refinement (smoothing, balanced headings) where the platform allows,
  at no additional cost.

## 6. Layout, Navigation & Responsiveness

- One visual language, adapted per viewport or platform. Describe the navigation
  shell for each breakpoint/platform (e.g., sidebar on large screens, bottom
  navigation on small screens; platform-native patterns on mobile/desktop).
- Respect platform affordances: touch targets large enough on touch devices,
  keyboard and pointer support on desktop.
- Provide a route/screen map with access rules when the app has multiple areas.

## 7. Motion & Reduced-Motion Contract

- Animate only cheap properties (opacity and transform-equivalents). Avoid
  animating layout-affecting or expensive properties.
- Keep durations short and easing consistent; avoid gratuitous or long animations
  in everyday interactions.
- Honor the platform reduced-motion setting: when reduced, jump elements to their
  final state and never leave content stuck hidden. Treat reduced-motion as also
  serving low-power devices.
- Build order: static layout, tokens, and accessibility first; motion and effects
  last.

## 8. Signature Element

A strong identity often comes from repeating one memorable idea (a distinctive
data visualization, a recurring card treatment, a characteristic control). If you
define one:

- Implement it as a single reusable component and use it consistently.
- Do not add competing ornaments that dilute it.
- Keep it purposeful and accessible (decorative parts hidden from assistive tech).

## 9. Voice, Tone & Microcopy

- Replace generic empty/error states ("No data", "Something went wrong") with
  contextual, human copy that fits the product and audience.
- Use clear action verbs on controls instead of vague labels like "Submit".
- Keep copy in the user/project language, friendly but not overwrought, free of
  jargon aimed at non-technical users.
- Centralize repeated states (empty, error, loading) in shared components.

## 10. Accessibility (UI)

- Consistent focus-visible indicator on all focusable controls.
- Accessible names for icon-only controls.
- Text contrast at least WCAG AA; verify text over accent and status fills.
- Keyboard support for primary flows; dialogs trap focus and restore it on close.
- Reduced-motion honored in both CSS and scripts.
- Decorative visuals hidden from assistive technology.
- Color is never the only status indicator; pair it with text, icon, or pattern.

> Full WCAG conformance requires manual testing with assistive technologies and
> expert review. The design system establishes the foundation; it does not by
> itself constitute a conformance claim.

### 10.1 Contrast: compute, never guess

Do not assert that a color pairing passes AA. The eye overestimates contrast on
grey pairs, and a claimed pass is a common accessibility error.

- When a contrast checker is available — for example the `contrast-check.py`
  script shipped with the `antislop-human` skill — run it on every pairing you
  cannot verify by eye.
- Otherwise apply the WCAG relative-luminance formula and record the ratio.
- Minimums: 4.5:1 for normal text, 3:1 for large text (18px+) and for non-text UI
  boundaries, focus indicators, and status indicators.

Record the verified ratios in `08` so a reviewer can see the evidence.

## 11. Design-System Quality Checklist

Before finalizing `08-design-system.md`, verify:

- [ ] The design read and three dials are stated with a reason.
- [ ] The design states a clear opinion, not a generic default.
- [ ] Every visual technique passes the purpose gate and the reason is written.
- [ ] Tokens are semantic and the single source of truth; no scattered hardcoded values.
- [ ] Light and dark are co-equal when both apply.
- [ ] Status/domain colors are consistent across all surfaces via one source.
- [ ] Elevation is disciplined (mostly flat; float reserved for floating surfaces).
- [ ] Typography has a real hierarchy; numeric UIs use tabular/monospaced numerals.
- [ ] Navigation is defined per viewport/platform; responsive behavior is clear.
- [ ] Motion honors reduced-motion, matches the MOTION dial, and animates only cheap properties.
- [ ] Component architecture separates primitives from feature components.
- [ ] Accessibility contract covers focus, contrast, keyboard, icon labels, reduced-motion, and color-not-only status.
- [ ] Contrast pairings are computed and recorded, not assumed.
- [ ] The anti-slop contract is stated and no rejected pattern ships without a written purpose.
- [ ] Any concrete stack/library choice is justified or marked as an assumption.
