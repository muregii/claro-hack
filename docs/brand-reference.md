# Claro pitch deck brand reference

**Source:** the user-provided six-page Claro Pitch PDF, the [editable Canva design](https://www.canva.com/design/DAHJlZzpIxo/gk0cEeFkBp-LzwZKyVEBKQ/edit), and the supplied [Claro logo PNG](./assets/claro-logo.png), reviewed 7 November 2026. This is a visual source for a proposed product design, not a validation of the pitch's clinical or market claims.

## Logo asset and usage

The supplied transparent PNG is the current Claro wordmark: yellow-orange lettering with a lightbulb forming the last letter. Keep its proportions, color, and internal spacing. Use the full mark with enough room for the bulb rays and base. Give it the accessible name “Claro” when it conveys brand identity; inside a link already named “Claro Design System home,” its image can be decorative.

The file is **976 × 441 px, RGBA, with transparency**. The reference site displays it without a crop or background mask on warm light and dark surfaces. Yellow has low contrast against cream, so keep the mark large enough to recognize and provide an accessible name; the dark presentation has stronger visual contrast. A vector export would help future high-density, large-format, or native-app uses. Do not treat the bulb as a medical status icon or substitute it for the functional icon set.

## Palette observed in the deck

| Deck role | Exact value | Product mapping |
| --- | --- | --- |
| Warm page background | `#FFFDF9` | `--claro-canvas` |
| Coral-red headings and rules | `#BF4B40` | Deck reference only; not the app action color |
| Yellow-orange Claro mark | `#FDA80F` | `--claro-brand-sun` |
| Dark gray body text | `#322F2F` | `--claro-ink` |
| Light warm panel | `#FAF5ED` | Deck reference; product surface is `#F0E4D0` |
| Beige panel/border | `#E8E0D2` | Deck reference; product border is `#D9C8B0` |

The warm page, coral, dark gray, and beige values were extracted from the PDF's vector color commands. Canva's selected logo element showed `#FDA80F`. On 9 November 2026, the founder specified a light, warm orange/beige direction for the product. Accordingly, the app uses a darker orange `#9F4E00` for actions, with `#FFF0DC` as its soft tint. The product beige surface is `#F0E4D0` and its border is `#D9C8B0`; these product choices make beige more visible than in the source deck. Gradients and decorative wave shapes vary across slides; they are reference material for brand/marketing use, not a requirement for patient task screens.

The yellow mark on cream has about **1.9:1** contrast, so yellow is a decorative/brand accent rather than small text or an unlabeled control. The app's dark orange on cream has about **5.8:1** contrast; dark gray on cream is about **13.1:1**. Check each actual UI pairing and state before release. Status colors remain separate from brand colors and always include words.

## Type observed in the deck

The PDF embeds **Agrandir Bold** for major headlines and **DM Sans Regular/Bold** for body and supporting text. Canva's editor also identifies Agrandir on the “Our Problem” headline and DM Sans on the body copy.

For the app, **DM Sans** is the working UI typeface. It is self-hosted from the [Google Fonts repository](https://github.com/google/fonts/tree/main/ofl/dmsans) under the [SIL Open Font License](./assets/DM-Sans-OFL.txt), and its variable file is [here](./assets/DMSans-variable.ttf). Agrandir is a brand/display candidate, but the font embedded in a Canva export is not a webfont license under [Canva's content terms](https://www.canva.com/licensing-explained/). Use it in the product only after a suitable license and webfont files are available. Until then, use DM Sans Bold for display roles. The Geist Sans font remains for the design-system documentation shell, reflecting the Geist-style reference the team requested; patient and clinic specimens use DM Sans.

## Application to the product

- Use light cream, warm beige, charcoal, and orange in patient and clinic interfaces. Keep instructional screens quiet: one primary dark-orange action per task region, neutral cards, and minimal decoration. The deck's coral remains source material rather than the app action color.
- Preserve the yellow Claro mark as a brand accent. For a yellow-filled control, use dark text; do not use white text on yellow.
- Use full-color gradients and wave motifs sparingly in marketing or onboarding. Keep them outside clinical instructions, forms, alerts, and reminders.
- Use the supplied transparent logo as the brand source. Preserve its clear space and review visibility on each background; obtain a vector version if the product needs scalable or native platform assets.
- Review the palette and typography with patients and clinic staff, including people with low vision, before treating them as finalized.
