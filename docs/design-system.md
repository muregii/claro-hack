# Claro design system · v0.7

**Status:** proposed foundation for prototype testing, updated 9 November 2026. This is a design direction, not a validated patient preference or a clinical content standard. The founder's light, warm orange/beige preference guides the app palette; the [pitch-deck brand reference](./brand-reference.md) records source colors and typography. The [visual reference](./design-system-preview.html) shows the system in use. The [CSS tokens](./design-tokens.css), [icon set](./icons.md), and [component catalog](./component-catalog.md) give future builds a shared starting point.

## 1. Product character

**Promise:** A calm, clear handoff from care team to patient. Claro should feel as dependable as a good clinic document and as easy to use as a short message from a person who knows what matters.

| Attribute | Expression | Avoid |
| --- | --- | --- |
| Clear | One main action per view; short, literal labels | Clever language, dense dashboards |
| Reassuring | Light cream, warm beige, charcoal text, measured orange | Childish illustrations, excessive cheerfulness |
| Professional | DM Sans, precise alignment, restrained surfaces | Generic hospital blue gradients, glossy effects |
| Human | Plain English and Spanish, respectful explanations | Talking down to patients, unexplained jargon |
| Trustworthy | Visible care-team source, review state, dates | AI-sounding certainty or unverified instructions |

**Visual signature:** The supplied [Claro wordmark](./assets/claro-logo.png), with a lightbulb forming the last letter, anchors a light cream, orange, and beige product palette. Follow the [logo usage rules](./brand-reference.md#logo-asset-and-usage). Use precise alignment, fine dividers, generous whitespace, and quiet surfaces. Reserve the darker orange for actions and selective emphasis; the brighter logo orange is an accent. The [reference site](./design-system-preview.html) follows Geist's documentation layout; patient and clinic specimens use the product palette and DM Sans.

## 2. Audiences and surfaces

The patient experience is mobile-first and usable in a browser without requiring an install. The clinic experience can use a wider web layout. Both share tokens and accessible primitives, but their information density differs.

| Surface | Primary job | Layout contract |
| --- | --- | --- |
| Patient summary | Understand the care team's next steps | Single column, ordered sections, one primary action |
| Teach-back | Check understanding and ask for clarification | One question per screen; answer, feedback, next |
| Reminder | See what and when; confirm or request help | Human-readable time, action, and source |
| Clinic composer | Enter and review the discharge summary | Structured fields, preview beside form on wide screens |
| Clinic review/send | Confirm accuracy and delivery | Explicit review and send states; no ambiguous autosend |
| Audio instruction | Listen to the same reviewed content | Explicit play/pause; transcript in the same order |
| Offline access | Read a saved copy and know its freshness | Clear saved/online state and last-updated time |
| Coordinator tools | Later hypothesis | More compact density only when researched with users |

Patient content must distinguish **care-team instructions**, **patient responses**, and **Claro reminders**. The interface must never imply that a generated summary or teach-back response is new medical advice. Sample content in the preview is fictional and for design discussion only.

## 3. Foundations

### Color

Semantic tokens are in `design-tokens.css`. The product uses light cream and warm beige surfaces, charcoal text, a legible dark orange for actions, and the supplied yellow-orange wordmark. The pitch deck remains a [source reference](./brand-reference.md); its coral-red is not the product action color. These are starting values; test every actual text/background and state combination before shipping.

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Page | `--claro-canvas` | `#FFFDF9` | App background |
| Surface | `--claro-surface` | `#FFFFFF` | Cards, inputs, dialogs |
| Beige surface | `--claro-surface-soft` | `#F0E4D0` | Quiet cards and sections |
| Ink | `--claro-ink` | `#322F2F` | Headings and body |
| Muted ink | `--claro-ink-muted` | `#675B56` | Secondary copy only |
| Primary action | `--claro-action` | `#9F4E00` | Buttons, links, active states |
| Action tint | `--claro-action-soft` | `#FFF0DC` | Quiet emphasis |
| Brand sun | `--claro-brand-sun` | `#FDA80F` | Logo and large decoration |
| Beige border | `--claro-border` | `#D9C8B0` | Structure, not decoration |
| Caution | `--claro-caution` | `#8A4B18` | Needs attention, with text |
| Critical | `--claro-critical` | `#852923` | Errors or explicitly urgent states |
| Success | `--claro-success` | `#216447` | Confirmed completion or delivery, with words |
| Information | `--claro-info` | `#265D70` | Neutral system information, with words |

Calculated contrast ratios for planned pairs: ink/cream **13.1:1**, muted ink/cream **6.4:1**, action orange/cream **5.8:1**, white/action orange **5.9:1**, action orange/beige surface **4.7:1**, and dark ink/logo orange **6.8:1**. Logo orange/cream is only **1.9:1**, so the bright orange is not used for small text or an unlabeled control. These values do not certify all combinations or the entire UI. Status must always have words and, when useful, an icon; color alone cannot convey meaning. The reference site has a dark documentation theme; the initial patient product direction remains light. Respect the user's system contrast preference where the platform exposes it; design a patient dark theme after the light system is tested.

### Typography

Use **DM Sans** for patient and clinic UI, with Arial and `system-ui` fallbacks. The self-hosted variable font is in [`assets/DMSans-variable.ttf`](./assets/DMSans-variable.ttf) under the [SIL Open Font License](./assets/DM-Sans-OFL.txt). The pitch uses **Agrandir Bold** for major display headings; treat it as a candidate until Claro has a suitable web/app font license. Use DM Sans Bold for display roles in the meantime. **Geist Sans** remains only in the documentation shell. Use one UI family for English and Spanish to avoid a visual shift between languages. Use tabular numerals for time and dates. Avoid very light weights, all-caps paragraphs, and center-aligned body copy.

| Role | Normal | Large text | Line height | Use |
| --- | ---: | ---: | ---: | --- |
| Display | 40 px | 44 px | 1.12 | Marketing only |
| Page title | 32 px | 36 px | 1.2 | One per view |
| Section title | 22 px | 26 px | 1.3 | Content grouping |
| Body | 17 px | 21 px | 1.55 | Patient instructions |
| Supporting | 15 px | 19 px | 1.5 | Help and source text |
| Label/button | 16 px | 20 px | 1.35 | Controls |
| Compact data | 14 px | 18 px | 1.4 | Clinic-only metadata |

Large text is a **user-controlled preference**, labeled “Text size: Standard / Large” in patient settings and available from the patient header. It changes all text roles, controls, spacing, and wrapping together. Store it locally for an anonymous browser experience, then account-wide if accounts become part of the product. It must never suppress browser zoom, text resizing, or operating-system text scaling. Do not describe it as “elderly mode”; patients of any age may benefit. The preference should persist between visits, and the controls should remain discoverable in both sizes.

### Spacing, shape, elevation

- 4 px base spacing scale: `4, 8, 12, 16, 24, 32, 48, 64`. Patient sections usually use 24–32 px gaps; increase with large text.
- Patient reading measure: at most 42 rem on desktop, roughly 55–70 characters per line. Mobile uses 16–20 px side padding and one column.
- Clinic workspace: 12-column grid at wide sizes, with 24 px gutters; collapse to one column before controls become crowded.
- Radius: 8 px inputs, 12 px buttons, 16 px cards. Avoid pill-shaped controls for essential actions because wrapped labels become awkward.
- A 1 px border gives most separation. Use a soft shadow only for elevated dialogs and overlays. No gradients in task flows.
- Icons: simple outlined 20–24 px shapes, accompanied by labels for actions. Avoid an icon-only primary action.
- Motion: 120–200 ms ease for state changes. Never animate essential instructions or auto-advance teach-back. Honor `prefers-reduced-motion`.

### Icons and imagery

Use the [Claro icon set](./icons.md) for functional symbols. It defines a 24 px grid, stroke style, sizes, accessible labeling, and a [starter SVG sprite](./claro-icons.svg) with navigation, status, audio, offline, reminder, language, and clinic glyphs. Keep functional icons visually consistent across patient and clinic screens. The supplied logo is a separate brand asset. Use photography or illustration only when it helps explain a task or establishes trust; never put critical instructions inside an image.

## 4. Accessibility contract

Target **WCAG 2.2 AA** for the web experience. Key design checks: text can reach 200% via browser controls without loss of content; content reflows at a 320 CSS px viewport equivalent; normal text contrast reaches 4.5:1; interactive targets are at least 24 × 24 CSS px under WCAG 2.2 AA, while Claro's patient controls target **44 × 44 px or larger**. Buttons and fields in the patient experience should usually be 48–56 px tall. Test at 320 px width, 200% text size, and 400% browser zoom. [WCAG resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

- Semantic headings in order; a “Skip to main content” link; native buttons, links, and form inputs.
- Persistent labels above fields, not placeholders as labels. Associate errors with their fields and state the fix in words.
- A visible 3 px focus ring and sensible focus order. After a modal opens, move focus inside; return it to the trigger when closed.
- No timed reading screens or disappearing alerts for patient tasks. Announce asynchronous updates without moving focus unexpectedly.
- Never rely on a tooltip, hover, swipe, or drag for necessary information or actions.
- Use `lang="es"` for Spanish passages in an English page and set the document language to the chosen language. Support speech/audio with playback controls and an equivalent written transcript when that feature is built.
- Test with actual patients across age, vision, literacy, language, motor ability, and device quality. A large-text switch is one accommodation, not a substitute for that research.

## 5. Content and language

Write in plain, direct language. Keep the action first and the details nearby. Use the exact clinician-approved treatment plan and make provenance visible: “Reviewed by your care team” plus a date/time when available. Do not simplify away dose, timing, warnings, or uncertainty. If source content is unclear, the UI should route it to review rather than fill the gap.

| Instead of | Prefer |
| --- | --- |
| “Adhere to medication regimen” | “Take your medicine as your care team instructed.” |
| “Your comprehension is insufficient” | “Let’s review this step together.” |
| “Submit” | “Send my answer” or “Send instructions,” according to context |
| “Noncompliant” | “Needs follow-up” when that is the real operational state |

Spanish is a first-class authored experience, not English text squeezed into a translated button. Allow 30–40% expansion in layout, avoid text baked into images, use locale-aware dates and times, and show the chosen language on sent instructions. Clinical translations require qualified review before use with real patients. Readability should be assessed with patients rather than reduced to a numeric grade target alone.

## 6. Component inventory

Every component has default, hover (where relevant), focus, pressed, disabled, loading, error, and success behavior specified before implementation. Use native semantics and document keyboard behavior.

The [component catalog](./component-catalog.md) is the broader build index, organized like a design-system library. It marks components as Core or Reserved so future controls have a consistent starting point without declaring those features part of the MVP.

| Tier | Components | Claro-specific rules |
| --- | --- | --- |
| Primitives | Button, text link, icon, input, textarea, select, radio, checkbox, switch, badge, alert, divider, card, dialog, progress | Primary button is filled dark orange; one per task region. Disabled controls explain why where possible. |
| Navigation | Patient header, step indicator, back link, section navigation, clinic sidebar | Patient task navigation shows current step and a clear back path. No deep nested menu. |
| Forms | Field with label/help/error, choice card, date/time field, review summary | Review entered instructions before send; field errors appear inline and in a summary. |
| Patient patterns | Instruction card, “Today” action, medication row, appointment row, teach-back question, answer feedback, reminder card, ask-care-team prompt | Each card answers “what,” “when,” and “who said so”; emergency/urgent content needs partner-approved wording. |
| Clinic patterns | Structured discharge form, source excerpt, patient preview, review checklist, send status, delivery receipt | Clearly separate draft, ready for review, sent, and failed delivery. |
| System states | Loading, empty, offline, unavailable, expired link, interrupted task, error, success | State what happened and offer the next useful action. Preserve work where possible. |

**Button hierarchy:** primary = next most important action; secondary = alternate action; text = low emphasis navigation; destructive = a plainly labeled action with confirmation when irreversible. Do not have two primary buttons adjacent. **Choice cards** present full-sentence answers and make the entire card selectable. **Alerts** use a concise heading, one sentence, and a direct next step. **Progress** uses both text (“Step 2 of 4”) and a visual indicator; it does not imply a clinical score.

## 7. Page patterns

### Patient instruction page

1. Clinic identity and language/text-size controls.
2. Heading: “Your next steps,” with care-team review provenance.
3. “Do today” as the first actionable group, when applicable.
4. Medicines, follow-up visits, and watch-for instructions as separate sections in the care team's intended order.
5. One primary action: “Check what I understood.” Secondary action: “Ask my care team.”

At large text size, the exact same information remains visible; cards become taller, controls stretch to full width, and metadata wraps below titles. No horizontal scrolling.

### Teach-back

One question at a time. Provide the relevant instruction above the question or an obvious “Review instruction” action. After an answer, show an explanation tied to the reviewed care-team instruction and a way to ask for clarification. Avoid a grade, celebratory confetti, or a red “wrong” screen. Answers should not be represented as clinical assessment without validation.

### Clinic compose and review

Wide view: structured form left, patient preview right. Narrow view: form then a dedicated preview/review step. Show the patient’s selected language and text size in preview. Require an explicit reviewed state before send; represent delivery success/failure separately. This is a design proposal until the workflow is validated with clinics.

## 8. Feature patterns

These patterns specify how proposed features should look and behave **if built**. They do not expand the agreed MVP. The care team remains the source of clinical instructions; Claro displays, translates, plays, and reminds from reviewed content.

### Audio playback

**Placement:** Put “Listen to these instructions” near the patient summary heading, after the source/review line. Offer a play control on a long individual section when listening to only that section is useful. Keep the full written text visible.

| Element or state | Rule |
| --- | --- |
| Idle | A labeled “Play instructions” button with a duration when known. Playback begins only after the user activates it. |
| Playing | Change the same control to “Pause instructions.” Show elapsed/total time as text and a seek control with an accessible label. |
| Paused/ended | Preserve position when paused. At the end, label the action “Play again.” Do not automatically start another recording. |
| Loading/failure | Say “Audio is loading” or “Audio is unavailable right now.” Keep the written instructions usable and offer retry. |
| Speed | If offered, use named choices such as “Normal” and “Slower”; do not make speed essential to understanding. |

Audio must match the reviewed language and version of the written instructions. If text changes after audio was generated, mark audio unavailable until the new version is reviewed. Playback must not cause navigation, hide controls, or require sound to complete a task. Use native media controls or equivalent keyboard and screen-reader behavior. The transcript is the page content itself, in reading order; any future highlighting must remain optional and respect reduced motion.

### Offline reading and connection states

Offline access is a **read-only saved copy** of a specific reviewed instruction version until its security and synchronization model is defined. Display a compact status line near the page heading: “Saved on this device · Updated [date and time]” when verified. When offline, say “You’re offline. You can read this saved copy.” If no verified copy exists, show “These instructions aren’t available offline” and a retry action; do not show an unverified or partial document as current.

Use three distinct states: **current and online**, **saved copy while offline**, and **possibly outdated**. For the last, give the last-known update time and explain that a newer version may exist. Avoid a green “current” mark when freshness cannot be checked. If a clinic sends a revised instruction set, clearly identify the version being read when connectivity returns. Actions requiring a server—sending an answer, requesting help, changing reminder delivery—must say they need a connection and must never imply success while queued. A queued action, if later supported, requires its own explicit pending/sent/failed state.

Store only the minimum content needed for the agreed offline experience, with a clear patient control to remove it from the device. Define privacy and device-sharing behavior with partners before storing real patient information offline.

### Medication and visit reminders

A reminder card contains **action**, **scheduled time with timezone when relevant**, **source instruction**, and **delivery state**. Example structure: “Follow-up visit · Tue, Nov 10 at 2:00 PM · From your care team’s plan.” Make the reminder visually separate from the original instruction. The patient can review the source, adjust allowed notification preferences, or ask the care team a question; changing the underlying care plan belongs to the care team.

| State | Patient-facing label | Design behavior |
| --- | --- | --- |
| Planned | “Reminder scheduled” | Show when and how it will arrive. |
| Sent | “Reminder sent” | Show time sent; never equate sending with the patient seeing it. |
| Delivery failed | “Reminder could not be delivered” | Explain the next useful action and keep the original instruction visible. |
| Completed by patient | “Marked done by you” | Let the patient review or undo a mistaken tap; do not present this as clinical adherence proof. |
| Needs clarification | “Ask your care team” | Link to the specific reviewed instruction and a question path. |

Use full dates rather than vague “tomorrow” for consequential reminders; relative wording can accompany the date. Ask before enabling notifications or changing delivery channels. Do not include detailed medical information in a lock-screen notification by default. Never invent missed-dose, rescheduling, or symptom advice. If timing or frequency is unclear in the source, route it to clinic review before a reminder is scheduled.

### Spanish-first and multilingual content

The selected language applies to navigation, instructions, teach-back, reminders, error messages, and audio controls. Put a clearly labeled language control near entry and in the patient header. Switching language keeps the patient on the same step and preserves entered work when safe; warn before switching if any content cannot be retained. The page `lang` attribute follows the selected language, and mixed-language passages carry their own language metadata.

Use professionally reviewed clinical translations for real patient instructions. The clinic preview identifies the exact language and translation review state: **ready for review**, **approved**, or **unavailable**. If a reviewed translation is unavailable, say so plainly and route to an interpreter or clinic-approved path; never silently fall back to English or machine-translated clinical directions. Keep names, doses, units, and time formats faithful to the source. Localize dates, time, punctuation, and voice pronunciation, and test long Spanish labels at both text sizes. Avoid flags as language icons.

Example interface labels: “Your next steps” / “Tus próximos pasos”; “Play instructions” / “Escuchar instrucciones”; “Ask my care team” / “Preguntar a mi equipo de atención.” These are interface examples for review, not approved clinical translations.

### Clinic compose, preview, review, and send

Use a visible four-stage sequence: **Draft → Preview → Review → Send**. Save draft progress clearly. The structured form groups visit context, patient language, instructions by type, follow-up details, and contact/help information. Every field shows its source or author when the workflow can provide it. Flag incomplete or contradictory entries inline and in a short review summary.

The preview renders the patient experience in the selected language and offers Standard and Large text. A staff reviewer checks clinical accuracy, translation status, dates/times, and recipient/delivery details. The reviewer’s explicit confirmation records who reviewed which version and when. If content changes afterward, the reviewed state resets. The send screen names the recipient/channel and shows exactly what will be delivered. After sending, show **sent**, **pending**, or **failed** as separate states; “sent” means accepted by the delivery service, not necessarily read by the patient. Give a retry path for failure without creating duplicate sends. Audit details should be available to authorized clinic staff without crowding the patient view.

For a connected EHR workflow, distinguish imported source text from Claro edits and show when the source was fetched. For a manual clinic workflow, show who entered each instruction. These are proposed interactions pending clinic validation and integration requirements.

## 9. Release checklist

For each shipped screen: verify keyboard and screen reader flow; Standard and Large modes; 320 px and 400% zoom reflow; English and Spanish text expansion; contrast and focus states; touch targets; empty, error, and interrupted states; low-connectivity behavior; and whether clinical wording matches the reviewed source. For audio, test keyboard playback, pause/resume, transcript, language/version match, and unavailable state. For offline, test saved-copy freshness and server-action messaging. For reminders, test timezone, delivery failure, notification privacy, and source linkage. For clinic send, test changed-after-review reset and distinct pending/sent/failed states. Run moderated usability checks with representative patients and clinic staff before calling the system validated.

## 10. Decisions to validate next

1. Whether the light cream/orange/beige identity feels credible and legible in clinics and on patients’ phones.
2. Whether patients prefer Standard/Large as two choices or a three-step text size control.
3. Whether the patient header should expose language and text size together or keep language in the entry flow.
4. Which care-team provenance details are useful and available in the initial workflow.
5. Which of audio, offline access, and reminders belongs in the first tested prototype versus later iterations.
6. Which clinic roles may review, send, and retry delivery, and what evidence they need on screen.

### Reference structure

The breadth and organization of this system draw on [Geist’s foundations/components documentation](https://vercel.com/geist/introduction) and [Supabase’s foundations, patterns, and components](https://supabase.com/design-system). Claro’s visual choices and patient/clinic patterns above are original proposals for this product.
