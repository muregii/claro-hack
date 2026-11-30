# Claro component catalog · v0.4

This catalog is the implementation index for the [design system](./design-system.md), [tokens](./design-tokens.css), and [icons](./icons.md). **Core** means useful for the first patient/clinic prototype. **Reserved** means a reusable design slot for a later feature, not a product commitment. Add component pages or stories as each component is implemented.

## Shared component contract

For every interactive component specify: purpose, anatomy, variants, sizes, default/hover/focus/pressed/disabled/loading/error/success states as applicable, keyboard behavior, screen-reader name, mobile reflow, Standard/Large text behavior, Spanish expansion, and a real example. Prefer native HTML semantics on web. A component is ready to reuse only when the relevant states are implemented and checked.

## Foundations and layout

| Component | Priority | Starting rule |
| --- | --- | --- |
| Page shell | Core | Patient reading width ≤ 42 rem; clinic workspace expands to a 12-column grid. |
| Section | Core | Heading, optional description, content; 24–32 px vertical gap. |
| Stack / inline / grid | Core | Use token spacing and collapse to one column at narrow widths. |
| Divider | Core | One solid border, not overlapping translucent borders. |
| Card / inset panel | Core | 16 px radius, single border; contain one coherent task or group. |
| Scroll area | Reserved | Only when the containing surface must scroll; preserve visible focus and reachability. |
| Resizable pane | Reserved | Clinic desktop only; provide keyboard alternative and reset width. |

## Text, status, and media

| Component | Priority | Starting rule |
| --- | --- | --- |
| Heading / body / label / helper | Core | Semantic type roles from tokens; no text baked into images. |
| Icon | Core | Use the Claro starter sprite and visible labels for important actions. |
| Badge / status label | Core | Pair status color with text such as “Draft” or “Sent.” |
| Alert / banner / inline error | Core | Heading + cause + useful next action; persistent for consequential states. |
| Empty state | Core | State what is absent and offer one next action. |
| Skeleton / progress | Core | Preserve layout; progress text states the step, never a clinical score. |
| Toast | Reserved | Supplemental confirmation only; important outcomes remain visible in page content. |
| Audio player | Reserved | Explicit play/pause, transcript, elapsed time, unavailable state. |
| Image / illustration | Reserved | Alt text for meaning; decorative images hidden from assistive technology. |
| Chart / metric | Reserved | Clinic/coordinator only; accessible data summary and legend, no color-only series. |

## Actions and navigation

| Component | Priority | Starting rule |
| --- | --- | --- |
| Primary / secondary / text / destructive button | Core | One primary action per task region; patient target at least 44 × 44 px. |
| Text link / back link | Core | Underline in body copy; destination named plainly. |
| Patient header | Core | Claro/clinic identity plus language and text-size access. |
| Step indicator | Core | “Step 2 of 4” text and visual progression. |
| Tabs | Reserved | A few peer views; do not hide a required next step behind a tab. |
| Breadcrumbs | Reserved | Clinic hierarchy only; patient flow uses simple back/step controls. |
| Sidebar / navigation menu | Reserved | Clinic desktop; collapse to labeled menu on small screens. |
| Pagination / load more | Reserved | Clinic lists; preserve position and announce loaded results. |
| Search / filter / sort | Reserved | Clinic lists; visible active filters and reset action. |
| Dialog / drawer | Reserved | Focus managed, title and close action visible, no essential instruction trapped inside. |

## Forms and choice

| Component | Priority | Starting rule |
| --- | --- | --- |
| Field (label, input, help, error) | Core | Persistent label; error names the fix and is linked to field. |
| Textarea | Core | Supports long Spanish text and visible character limits only if needed. |
| Select / combobox | Core | Prefer select for short fixed choices; combobox only for a long searchable set. |
| Radio / checkbox / choice card | Core | Entire card can be selected; selected state is visible and announced. |
| Date / time input | Core | Show locale and timezone; allow typed entry as well as picker. |
| Switch | Reserved | Immediate reversible preferences, never final clinical approval. |
| File upload | Reserved | Explicit accepted type/size, progress, removal, and error state. |
| Confirmation dialog | Reserved | Use for irreversible send/delete; name what will happen. |

## Claro product patterns

| Pattern | Priority | Starting rule |
| --- | --- | --- |
| Instruction card | Core | What to do, when, care-team source; preserve clinical details. |
| Teach-back question and feedback | Core | One question per step; explanation and clarification path. |
| Clinic structured form + patient preview | Core | Source visible, preview in selected language and text size. |
| Review checklist + send receipt | Core | Review version; separate sent/pending/failed. |
| Reminder card and schedule | Reserved | Source-linked action/time; delivery and patient-completion states distinct. |
| Offline saved-copy notice | Reserved | Freshness, version, connection, and server-action state visible. |
| Translation review status | Reserved | Language and approval state visible before send. |
| Coordinator list / triage queue | Reserved | Status, age, owner, next action; avoid unsupported clinical prioritization. |
| Audit history | Reserved | Authorized clinic view with actor, action, version, and time. |
| Template library | Reserved | Preview and review of reusable content before use. |

The catalog is intentionally broad. Implement only components needed by a chosen feature, then add concrete examples and checks to the same system. This keeps future builds visually consistent without turning speculative features into requirements.
