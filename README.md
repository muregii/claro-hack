# Claro

Claro is an early-stage patient follow-through product focused on making care instructions easier to understand and act on after a visit. The project is in discovery and prototype planning; this repository currently contains the product brief and a monorepo scaffold, not a working app.

## The problem

Patients can leave a visit without a clear, usable record of what to do next. Discharge instructions may be difficult to understand, especially for people who speak Spanish or use English as a second language, people with lower health literacy, and patients at remote or pop-up clinics with limited follow-up resources.

The founder encountered this firsthand while interpreting at remote clinics. In the meeting that informed this brief, the founder described clinics seeing 400–600 patients over a two-day weekend and patients sometimes leaving with handwritten notes or no practical summary. The team also discussed a gap between the reading level of some EHR discharge instructions and the reading levels of patients. These are the founding observations to validate with patients, clinicians, and clinic partners.

The pitch deck adds a quantitative claim of 25 million Spanish-speaking patients discharged from U.S. hospitals each year with instructions written in clinical English at a 10th-grade reading level, and refers to a 2024 Brown University finding about Epic's Spanish documents. The deck does not show supporting citations for these claims, and its sentence about the resulting increase in outcomes is unfinished. Verify and source these claims before using them externally; this README does not treat them as established evidence.

## Product direction

Claro is intended to work alongside existing electronic health record (EHR) systems, not replace them. The pitch frames the product as a Spanish-first health-literacy platform for patients with limited English proficiency, delivering plain-spoken Spanish discharge instructions. The kickoff meeting also discussed English-as-a-second-language patients and adding more languages and literacy levels over time.

The pitch describes two clinic workflows: connected hospitals would let staff review EHR-prefilled discharge information and send it from the discharge workflow; clinics without an EHR integration would use a structured form based on the discharge instructions. In both cases, the patient would receive instructions before leaving. These are proposed workflows, not existing integrations or validated operations.

The initial product hypothesis is to help a patient:

1. Review a clear summary based on the care team's discharge instructions.
2. Answer three to five teach-back questions to check what they understood and identify what may need clarification.
3. Keep track of medication and follow-up visit reminders.

The pitch deck's broader feature vision also includes audio playback, visual instruction cards, offline mode, a language selector, and symptom check-ins for patients; a structured discharge form, preview, one-tap send, and EHR autofill for clinicians; and triage, follow-up, outcomes, caseload, template, audit-log, and ROI tools for care coordinators and hospital management. This broader set is not the initial MVP scope. WhatsApp delivery remains an idea from the kickoff meeting to explore, not a decided feature.

### Product principles to validate

- Preserve the meaning of the care team's instructions; Claro should not invent, diagnose, or change treatment advice.
- Make the experience easy to open on a patient's phone without requiring an app download.
- Surface confusion or unanswered questions so patients can ask their care team.
- Design with patients, interpreters, clinicians, and clinic staff, including people with limited connectivity and different literacy needs.

## Format and roadmap

The pitch calls Claro a mobile platform. In the kickoff meeting, the founder preferred mobile but was open to web; the technical collaborator recommended a web app for the first prototype to test sooner and avoid app-store delays. So the pitch's product vision is mobile-oriented, while a web-first prototype is a proposed way to test it. The first delivery format is not yet a final decision.

1. Validate the problem and workflow with patients, clinicians, and clinic partners.
2. Choose a small web or mobile prototype using fictional or otherwise approved sample discharge information; the kickoff recommendation was web first.
3. Test whether patients understand the summary, teach-back questions, and reminders.
4. Explore both the connected EHR workflow and the structured-form workflow for clinics without integration.
5. Revisit the broader patient, clinician, and hospital feature set, including native mobile, WhatsApp, and offline support, based on patient and partner needs.

Before using real patient information or connecting to a live EHR, the team needs to define privacy, security, consent, clinical review, and operational requirements with healthcare partners and qualified advisors. HIPAA and SOC 2 were identified in the kickoff discussion as future considerations. The pitch lists a HIPAA audit log among future hospital-management features; that feature does not establish compliance. This project does not currently claim compliance or readiness to handle protected health information.

## Repository layout

```text
apps/
  web/          Patient MVP prototype (Vite + React + TypeScript), with a read-only clinic flag view
  mobile/       Placeholder for a patient-facing mobile app, if mobile-first is chosen
packages/
  shared/       Types and fictional sample discharge cases (EN + ES)
docs/           Design system, tokens, assets, and build decisions (docs/decisions.md)
```

## Running the prototype

The web prototype uses **fictional sample data only**: two discharge cases, a pneumonia case on oral antibiotics and an ankle fracture with follow-up. It has no backend and no LLM calls. State (language, text size, answers, done marks, and flags) is kept in the browser's `localStorage`. The app renders medical text verbatim from `packages/shared/src/cases.ts`; it never generates, rewrites, or translates that text.

Requirements: Node 20+ and pnpm 10.

```sh
pnpm install
pnpm --filter @claro/web exec playwright install chromium   # first time only, for e2e
pnpm dev        # http://localhost:5173
pnpm test       # Vitest: data, .ics generator, components, verbatim-content check
pnpm e2e        # Playwright: every case in EN/ES × Standard/Large at 375 px, axe on each patient screen, 320 px reflow
pnpm build      # type-check and production build to apps/web/dist
```

Routes:

- `/`: prototype index
- `/p/pneumonia-sample` and `/p/ankle-sample`: patient flow (language → summary → teach-back → reminders), with "Ask my care team" on every screen
- `/clinic`: read-only list of patient flags for each case (stored in the same browser)

Choices made where the brief was silent are logged in [docs/decisions.md](docs/decisions.md).

## Kickoff follow-ups

- **Claro founder:** Review the YC application and draft the founder story and problem narrative.
- **Claro founder:** Share the pitch deck with Raydon.
- **Claro founder:** Look into the Duke I&E grant (reported as $1,000 per semester), company registration, and name reservation.
- **Raydon:** Share saved LinkedIn posts and other materials relevant to the pitch and funding applications.
- **Both:** Check in Wednesday at 7:30; consider meeting two or three times a week while deadlines are close.
- **Funding:** The meeting mentioned a November 2 deadline for the winter YC application. Verify the current application cycle and deadline before relying on it.

The product scope, technical architecture, clinical workflow, integrations, and business model remain open questions. Treat this README as a kickoff brief, not a final specification.

## Frontend design system

The proposed [Claro design system](docs/design-system.md) defines the frontend's light warm orange/beige palette, Standard and Large text modes, accessibility rules, components, and patient/clinic patterns. The [pitch-deck brand reference](docs/brand-reference.md) records the source colors and DM Sans type direction. Its [component catalog](docs/component-catalog.md) and [starter icon set](docs/icons.md) cover both initial and possible future controls. Review the [interactive preview](docs/design-system-preview.html) and [web design tokens](docs/design-tokens.css) when planning UI work. Repository build guidance in [AGENTS.md](AGENTS.md) requires frontend changes to follow and update this system.
