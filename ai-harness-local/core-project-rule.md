---
description: hot_air_balloon_web overlay — identity, stack, naming, conventions
---

# hot_air_balloon_web overlay

This site is **hot_air_balloon_web**. These facts are **this product only**.
Adapted from the Flutter app overlay (`hot_air_balloon/ai-harness-local/`).

## Identity

- Role: frontend (static site)
- Platform: Web (GitHub Pages)
- Language: HTML5, CSS3, Vanilla JavaScript (ES2022+)
- No framework, no bundler, no transpiler
- Manifest: none (pure static files)

## Linked apps

Sibling app: **hot_air_balloon** (Flutter iOS/Android) at `documents/github/hot_air_balloon`.
Backend: **Supabase** (shared with the app). Data deletion requests flow through Supabase → Discord webhook.

## Architecture

```text
hot_air_balloon_web/
  index.html                  landing page / product showcase
  privacy.html                privacy policy + data deletion request form
  contact.html                contact form
  src/
    css/styles.css            design system, responsive layout, animations
    js/main.js                interactions, form validation, scroll animations
    assets/                   images, icons, logo (logo TBD)
  ai-harness-local/           this folder — dev rules
  .github/workflows/          GitHub Pages deploy
```

No `node_modules`, no build step, no framework runtime.

## Stack (this product)

- Rendering: semantic HTML5, CSS3 custom properties, vanilla JS
- Hosting: GitHub Pages (static, CDN-backed)
- Forms: client-side validation + future Supabase Edge Function / REST
- Animations: CSS transitions/keyframes + IntersectionObserver for scroll reveals
- SEO: meta tags, Open Graph, structured data (JSON-LD), sitemap.xml
- Accessibility: WCAG 2.1 AA minimum, semantic landmarks, keyboard nav

## Naming

- CSS classes: BEM-like kebab-case (`hab-hero`, `hab-hero__title`, `hab-hero--animated`)
- JS functions/variables: camelCase
- Files: kebab-case (`data-deletion.js`, `contact-form.css`)
- CSS custom properties: `--hab-color-*`, `--hab-spacing-*`, `--hab-font-*`
- Identifiers, comments, commits: English. User-facing strings: Portuguese (app audience).

## Design tokens

See `design_system.md`. Colors match the Flutter app's `AppColors` dark theme.
Prefix all custom properties with `--hab-` to avoid collisions.

## Git

Feature branch pattern: `feat/…`, `fix/…`, `refactor/…`, `chore/…`
Default integration branch: `main`. PRs go to `main`.
Commit scopes: see `commits.md`.

## Always (no need to ask)

1. **Semantic HTML first.** Every section uses the correct landmark (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`). No `<div>` soup.
2. **Mobile-first CSS.** Base styles target mobile; use `min-width` media queries for larger screens. Never `max-width` as the primary strategy.
3. **Performance budget.** No external fonts or heavy libraries. Inline critical CSS. Lazy-load below-fold images. Lighthouse score ≥ 90 on Performance, Accessibility, Best Practices, SEO.
4. **Cover with tests.** Visual regression or E2E (Playwright / Cypress) for forms and key interactions. Unit tests for pure JS utilities.

## Precedence

When rules conflict, resolve top-down:

1. Human request / explicit exception in this conversation
2. This overlay (`ai-harness-local/`) — product facts
3. Harness stack pack (global rules)
4. User-global skills