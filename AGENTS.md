# Claro build guidance

## Frontend work

For any patient, clinic, or coordinator UI in `apps/web`, `apps/mobile`, or a future frontend package:

1. Read [the Claro design system](docs/design-system.md) before designing or editing the UI. Use its foundations, content rules, page patterns, and release checklist. Use the [pitch-deck brand reference](docs/brand-reference.md) for app colors, typography, and logo usage; consult the [component catalog](docs/component-catalog.md) and [icon set](docs/icons.md) for each relevant control. The [visual preview](docs/design-system-preview.html) illustrates the proposed direction; the written system is authoritative when they differ.
2. Use the semantic values in [design tokens](docs/design-tokens.css) for web work. Map those roles to platform tokens for native mobile work. Add or change a token in the source system before introducing a new frontend value.
3. Product UIs use DM Sans, the founder's light warm orange/beige palette in the semantic tokens, and the supplied [transparent Claro wordmark](docs/assets/claro-logo.png). The pitch deck's coral is a source reference, not the app action color. Keep the logo's proportions and clear space; use the separate icon set for functional controls. The Geist font and grayscale shell belong to the design-system documentation site.
4. Build Standard and Large text modes for patient-facing screens. Keep the same information and actions in both, allow wrapping and reflow, and preserve browser or operating-system text scaling.
5. Before completing a UI change, check the relevant states and accessibility items in the design system's release checklist. Report which checks ran and any that remain unverified.
6. When a product finding calls for a different pattern, update the design system and its affected token or preview in the same change, then build to the revised rule.

This is a proposed design direction during discovery. Use fictional or otherwise approved sample information in prototypes; the product brief in `README.md` describes the current scope and clinical boundaries.
