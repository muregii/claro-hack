# Build decisions · patient MVP prototype

Decisions made where the brief or design system left something unspecified. Each picks the simplest option consistent with `docs/design-system.md`, `docs/brand-reference.md`, `docs/component-catalog.md`, and `docs/icons.md`. Revisit any of them after patient or clinic testing.

## Stack and structure

1. **Source-consumed shared package.** `packages/shared` exports TypeScript source (`main: src/index.ts`); Vite and Vitest compile it directly. No separate build step.
2. **Design assets imported from `/docs`.** The app imports `docs/design-tokens.css`, the DM Sans file it references, `docs/assets/claro-logo.png`, and `docs/claro-icons.svg` directly (Vite `server.fs.allow` covers the repo root). This prevents drift from the design-system source.
3. **Icon sprite inlined once.** The sprite is imported as raw text and rendered into a hidden element so `<use href="#id">` works the same in browsers and in jsdom.
4. **Routes.** `/p/:caseId` (language), `/p/:caseId/summary`, `/p/:caseId/check/:n`, `/p/:caseId/check/results`, `/p/:caseId/reminders`, `/clinic`. `/` is a prototype index that links to the two sample cases and the clinic view. The URL holds the step, so switching language keeps the patient on the same step, as §8 requires.
5. **State in `localStorage`.** Keys: `claro.lang`, `claro.textSize`, `claro.progress` (answers and done marks per case), `claro.flags`. If storage is unavailable, the session works in memory. The clinic view reads the same browser's storage and listens for `storage` events, so it updates when another tab writes.

## Clinical boundary

6. **Verbatim care-team strings only.** All medical text lives in `packages/shared/src/cases.ts`, pre-written in EN and ES. The UI renders each such string through `<Med>`, which adds `data-medical`. Vitest (`src/verbatim.test.tsx`) and Playwright (`e2e/helpers.ts`) assert that every `data-medical` element holds only text and that the text is in the case's data for the active language. Interface labels (`src/lib/i18n.ts`) contain no medical content.
7. **No generic safety boilerplate.** The UI adds no "call 911" line. Emergency guidance appears only where the care-team summary states it. The ask form says that, in this prototype, a question is saved on the device, so it does not imply a real-time reply.
8. **Teach-back sources are quoted from the summary.** A data test requires each question's `source` sentence to appear verbatim among the summary items in both languages.
9. **Spanish sample content is unreviewed.** It is fictional sample text, written in the formal *usted* register. It has not had qualified clinical translation review (§5). The interface uses "Sus próximos pasos" rather than the design system's example "Tus próximos pasos" to keep *usted* throughout.
10. **Calendar data is authored, never derived.** Each medication carries explicit `startLocal` times plus an RRULE, and each follow-up carries a `startUtc` instant. The app never parses times from prose. Medication events use floating local time (the patient's clock). Appointments use UTC. Dates shown to patients are the pre-written `when` and `schedule` strings, so no date formatting generates patient-facing text.

## Patient experience

11. **Language picker is always step 1.** It uses radio choice cards plus "Continue", and the current language is preselected. Choosing a language switches the UI immediately. A language `<select>` in the header remains available on every screen.
12. **Text size control in the header.** "Text size: Standard / Large" is a native radio group that sets `data-text-size` on `<html>`, so the token overrides apply. All sizes are rem-based, which keeps browser zoom and text resizing working.
13. **Four steps.** Language → Your next steps → Check what I understood → Reminders. The step indicator shows "Step n of 4" and a bar. Teach-back also shows "Question n of N".
14. **Teach-back feedback.** Before answering, the patient can open a "Review the instruction" disclosure (§7). After either answer, the screen shows the patient's answer and the care-team source sentence. A wrong answer uses the caution palette, the heading "Let's review this step together", and a "Flag for my care team" action. Nothing turns red and there is no grade. A question cannot be re-answered in the prototype.
15. **Results screen groups.** It lists "What matched your care team's instructions", "Flagged for your care team", "To review with your care team" (wrong and not flagged, with a flag action), and "Not answered yet" (with a link back). The last two appear only when they have items.
16. **Reminders.** Mark-as-done is a native checkbox. When checked, the card shows "Marked done by you", and unchecking undoes it. The app sends no notifications, so the planned/sent/failed delivery states (§8) do not apply yet.
17. **.ics privacy.** The event title is generic ("Medicine reminder (Claro)" or "Care team appointment (Claro)"), and the verbatim details go in DESCRIPTION. This keeps medicine names off lock screens by default (§8). No `VALARM` is added; the patient's calendar app controls alerts.
18. **"Ask my care team" on every patient screen.** It is an inline form under the main task. Each screen has one primary action, so the ask button uses the secondary style (§7). An empty submit shows an inline error linked to the field. A successful send shows a persistent status message.
19. **Focus management.** After in-app navigation, focus moves to the new page's `<h1>`. After an answer is checked, focus moves to the feedback heading.
20. **Unknown case links** show "These instructions aren't available", with a next step.

## Clinic view

21. **English only, read-only.** The clinic view lists each case's flags, newest first. Each teach-back flag shows the EN question, the patient's chosen answer, the care-team source, the patient's language, and the time. A free-text question shows the patient's words with their `lang` attribute and the screen it came from. The view has no buttons and no inputs.
22. **Clinic layout.** One column below 64 rem and a 12-column grid at wider sizes (each case spans 6). No compact-data token exists, so clinic metadata uses `--claro-text-support`.

## Values outside the token file

23. The token file has no tokens for some values. These come from the written system instead:
    - Line heights come from the §3 type table.
    - The 1 px border and the 3 px focus ring come from §3–4.
    - The 42 rem reading width and the 64 rem clinic breakpoint come from §3.
    - 150 ms transitions fall inside the 120–200 ms range in §3.

    A few sizes are local layout values: logo height (2.75 rem), radio/checkbox size (1.25 em), and the hidden skip-link offset. No new colors were introduced.
