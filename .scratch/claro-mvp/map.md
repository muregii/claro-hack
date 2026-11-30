# Claro’s Parallel Web and Mobile MVP

Label: wayfinder:map

## Destination

An implementation-ready spec for building Claro’s web app and cross-platform iOS and Android app in parallel. It defines the patient and clinic workflows, what the apps share, and how to evaluate the first usable release.

## Notes

- Patients can use either app. The clinic workflow lives on the web and starts with a structured form.
- Both patient apps cover a plain-language care summary, teach-back, and medication and follow-up reminders.
- Help patients resolve routine questions from the approved care plan so they need fewer calls to clinic staff. Preserve a clear route to the care team when the plan cannot answer a question.
- Patients must be able to listen to their approved instructions and to answers to routine questions in both apps. They must be able to find and play the audio without relying on reading. This requirement starts with the English MVP and carries forward to Spanish.
- Start in English. Plan for Spanish in both apps and define how dialect and comprehension will be reviewed before releasing it.
- Use fictional care instructions for development and initial evaluation. The founders and one volunteer are potential participants. Decide what real participant data, if any, the evaluation needs and how to handle it before collecting it.
- Start from the [Claro product brief](../../README.md). Preserve the care team’s instructions when presenting them in plain language.
- Work the local Markdown tracker by selecting the first open, unclaimed ticket whose blockers are resolved. Use Grilling and Domain Modeling for product decisions, Prototype for experience decisions, and Research for external evidence.

## Decisions so far

<!-- Add one line per resolved ticket with a link to its answer. -->

- Use a moderated fictional case to spot where patients get stuck and whether clarification helps. [Find evidence of understanding for the first evaluation](issues/03-evidence-of-understanding.md#answer)
- Plan for platform enrollment, verification, and review before private mobile installs. [Find the requirements for private iOS and Android testing](issues/04-private-mobile-distribution.md#answer)

## Not yet specified

- Which platform or vendor capabilities need a technical spike once patient access and reminder behavior are clear.
- Which device and connectivity failures merit additional scenarios once the first participant workflow is defined.

## Out of scope

- Building or publishing the apps as part of this map. The destination is the spec for the parallel build.
- Live EHR integrations and use of real clinical records in routine care. Those require a separate partner and readiness effort.
- The broader platform vision, including symptom triage, WhatsApp delivery, and hospital management tools.
