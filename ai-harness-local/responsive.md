# Screen sizes (web)

Adapted from the Flutter app's `responsive.md`. Same philosophy, CSS-native implementation.

Every new or changed UI with a width, height, padding, font size, or constraint must set **mobile, tablet, and desktop** values. One hardcoded number for all viewports is a bug.

| Breakpoint | Width (px) | Target |
| --- | --- | --- |
| mobile | `[0, 768)` | phones, small tablets portrait |
| tablet | `[768, 1180)` | tablets landscape, iPad |
| desktop | `[1180, +inf)` | laptops, monitors |

## How to organize

- **Mobile-first:** base styles target mobile. Use `min-width` media queries to scale up.
- **CSS custom properties** for responsive values (`--hab-hero-padding`, etc.) redefined per breakpoint.
- **No `max-width` as primary strategy.** Only use `max-width` to cap container widths, never as the sole responsive mechanism.
- **Container max-widths:** content containers cap at `1200px` centered, with horizontal padding that scales per breakpoint.

```css
/* Mobile first — base */
.hab-section { padding: var(--hab-space-12) var(--hab-space-4); }

/* Tablet */
@media (min-width: 768px) {
  .hab-section { padding: var(--hab-space-16) var(--hab-space-8); }
}

/* Desktop */
@media (min-width: 1180px) {
  .hab-section { padding: var(--hab-space-24) var(--hab-space-8); }
}
```

## Do not

- Inline `style="width: 360px"` or similar hardcoded dimensions
- JavaScript-based responsive logic when CSS suffices
- A fourth breakpoint without explicit justification
- `!important` to override responsive values