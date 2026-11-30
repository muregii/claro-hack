# Claro icons · starter set

This is the icon foundation for Claro's web and future mobile interfaces. The [SVG sprite](./claro-icons.svg) contains original, simple starter glyphs; the [design system](./design-system.md) defines their visual context. The [preview](./design-system-preview.html) includes a gallery.

## Anatomy

- Draw on a **24 × 24** view box with a **1.75 px** stroke, rounded caps and joins, no filled decorative backgrounds.
- Use **20 px** for dense clinic controls, **24 px** beside patient labels, and **28 px** only for a standalone patient status illustration. Icons inherit the surrounding text color.
- Put a 24 px icon inside a **44 × 44 px or larger** patient control. The icon size is never the hit target.
- Keep one icon style throughout a screen. New glyphs should match this grid and stroke before being added to the sprite.
- Use dark orange for an active action, charcoal for general meaning, and semantic status colors with accompanying words. Use the brighter logo orange only as a brand accent. No color-coded meaning without a text label.

## Starter inventory

| Category | Sprite IDs | Main uses |
| --- | --- | --- |
| Navigation | `arrow-right`, `arrow-left`, `chevron-down`, `menu` | Next/back, disclosure, compact navigation |
| Actions | `check`, `close`, `edit`, `send`, `download`, `search`, `settings` | Completion, dismissal, editing, delivery, save/search/preferences |
| Guidance | `info`, `alert`, `help`, `document` | Context, caution, questions, source instructions |
| Patient features | `play`, `pause`, `volume`, `offline`, `bell`, `calendar`, `clock`, `globe` | Audio, connection, reminders, dates, time, language |

These names describe interface meaning. A new feature can reuse an existing glyph when its meaning is unchanged. Add a glyph when a new meaning cannot be expressed clearly with the set.

## Usage and accessibility

Use **icon + visible label** for primary patient actions: “Play instructions,” “Ask my care team,” “Save for offline reading.” An icon alone is acceptable for a familiar secondary control only when it has an accessible name, a large enough target, and a nearby context that makes its meaning clear. Decorative icons get `aria-hidden="true"`; an icon that alone conveys a meaning needs an accessible name on the control or status. Never use the icon’s SVG title as the only accessible name.

For web, render a sprite glyph like this:

```html
<button type="button" aria-label="Pause instructions">
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <use href="./claro-icons.svg#pause"></use>
  </svg>
</button>
```

The example omits button styling; the design system's target-size and focus rules still apply. For a native app, convert these vectors to platform assets while preserving the geometry and semantics. The pitch deck's Claro logo is separate from this functional icon set and needs a production-ready asset.

## Adding an icon

1. Name the action or concept in words and decide whether an existing glyph can express it.
2. Draw or adapt the glyph on the 24 px grid using the anatomy above. Add its `symbol` to the sprite and its name/use to this inventory.
3. Add it to the preview gallery and check recognition at 20 and 24 px, in Standard and Large text layouts, in English and Spanish.
4. Confirm the control's label, focus state, target size, and contrast. Test the glyph with patients or staff when it carries a consequential meaning.
