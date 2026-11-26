---
description: HAB web design tokens, colors, typography, components
---

# Design system (web)

Adapted from the Flutter app's `design_system.md`. Same palette, web-native implementation.

**Read when** any UI changes: colors, typography, spacing, components, animations.

## Tokens

All design values live as CSS custom properties on `:root`. Prefix: `--hab-`.

### Colors (dark theme — matches app)

```css
:root {
  /* Backgrounds */
  --hab-color-bg-primary: #0A0E17;
  --hab-color-bg-secondary: #111827;
  --hab-color-bg-card: #1A2035;

  /* Text */
  --hab-color-text-primary: #F1F5F9;
  --hab-color-text-secondary: #94A3B8;
  --hab-color-text-muted: #64748B;

  /* Accent */
  --hab-color-accent: #F59E0B;       /* warm amber — balloon flame */
  --hab-color-accent-hover: #D97706;
  --hab-color-accent-subtle: rgba(245, 158, 11, 0.12);

  /* Semantic */
  --hab-color-success: #10B981;
  --hab-color-error: #EF4444;
  --hab-color-warning: #F59E0B;
  --hab-color-info: #3B82F6;

  /* Borders */
  --hab-color-border: rgba(148, 163, 184, 0.12);
  --hab-color-border-focus: var(--hab-color-accent);
}
```

Never hardcode hex values outside `:root`. Use `var(--hab-color-*)` everywhere.

### Typography

System font stack (no external fonts for performance):

```css
:root {
  --hab-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
  --hab-font-mono: 'SF Mono', SFMono-Regular, Consolas, 'Liberation Mono', monospace;

  --hab-font-size-xs: 0.75rem;     /* 12px */
  --hab-font-size-sm: 0.875rem;    /* 14px */
  --hab-font-size-base: 1rem;      /* 16px */
  --hab-font-size-lg: 1.125rem;    /* 18px */
  --hab-font-size-xl: 1.25rem;     /* 20px */
  --hab-font-size-2xl: 1.5rem;     /* 24px */
  --hab-font-size-3xl: 1.875rem;   /* 30px */
  --hab-font-size-4xl: 2.25rem;    /* 36px */
  --hab-font-size-display: 3.5rem; /* 56px — hero only */

  --hab-line-height-tight: 1.2;
  --hab-line-height-normal: 1.5;
  --hab-line-height-relaxed: 1.75;
}
```

### Spacing

8px grid:

```css
:root {
  --hab-space-1: 0.25rem;   /* 4px */
  --hab-space-2: 0.5rem;    /* 8px */
  --hab-space-3: 0.75rem;   /* 12px */
  --hab-space-4: 1rem;      /* 16px */
  --hab-space-6: 1.5rem;    /* 24px */
  --hab-space-8: 2rem;      /* 32px */
  --hab-space-12: 3rem;     /* 48px */
  --hab-space-16: 4rem;     /* 64px */
  --hab-space-24: 6rem;     /* 96px */
}
```

### Border radius

```css
:root {
  --hab-radius-sm: 0.375rem;  /* 6px */
  --hab-radius-md: 0.5rem;    /* 8px */
  --hab-radius-lg: 0.75rem;   /* 12px */
  --hab-radius-xl: 1rem;      /* 16px */
  --hab-radius-full: 9999px;  /* pill */
}
```

### Transitions

```css
:root {
  --hab-transition-fast: 150ms ease-out;
  --hab-transition-normal: 300ms cubic-bezier(0.33, 1, 0.68, 1); /* easeOutCubic */
  --hab-transition-slow: 500ms cubic-bezier(0.33, 1, 0.68, 1);
}
```

## Components

Use semantic HTML + BEM-like classes. Prefix: `hab-`.

| Component | Element | Class pattern |
| --- | --- | --- |
| Button (primary) | `<button>` | `hab-btn hab-btn--primary` |
| Button (secondary) | `<button>` | `hab-btn hab-btn--secondary` |
| Card | `<article>` | `hab-card` |
| Input | `<input>` | `hab-input` |
| Form field | `<label>` + `<input>` | `hab-field` |
| Section | `<section>` | `hab-section` |
| Hero | `<section>` | `hab-hero` |
| Nav | `<nav>` | `hab-nav` |
| Footer | `<footer>` | `hab-footer` |

Buttons: primary uses `--hab-color-accent` bg + dark text. Secondary uses transparent bg + `--hab-color-text-primary` border. Both have `--hab-radius-full`, `--hab-transition-fast`.

Cards: `--hab-color-bg-card`, `--hab-radius-lg`, subtle border, hover lift (`translateY(-2px)` + shadow).

## Animations

Inspiration: Mapbox site — smooth, purposeful, never distracting.

- **Scroll reveal:** elements fade-in + slide-up on viewport entry (IntersectionObserver)
- **Hover:** cards lift, buttons glow, links underline animate
- **Hero:** subtle parallax or floating balloon element (CSS keyframe)
- **Duration:** always use `--hab-transition-*` tokens. Never arbitrary ms values.
- **Reduced motion:** respect `prefers-reduced-motion: reduce` — disable transforms and long animations.

## Accessibility

- Color contrast ≥ 4.5:1 (text), ≥ 3:1 (large text, UI components)
- Focus visible on all interactive elements (`:focus-visible`)
- Skip-to-content link as first focusable element
- Alt text on all images
- Form labels associated via `for`/`id`
- ARIA only when semantic HTML is insufficient