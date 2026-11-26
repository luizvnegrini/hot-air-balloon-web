# Hot Air Balloon Web

Site institucional do aplicativo **Hot Air Balloon** — vitrine do produto, formulário de contato e portal de exclusão de dados (LGPD/GDPR).

## Stack

- **HTML5 + CSS3 + JavaScript puro** (sem framework)
- Hospedagem via **GitHub Pages**
- Integração futura com **Supabase** para exclusão de dados
- SEO-first: meta tags, Open Graph, semantic HTML, Core Web Vitals

## Estrutura

```
hot_air_balloon_web/
├── index.html              # Landing page principal
├── privacy.html            # Política de privacidade + exclusão de dados
├── contact.html            # Formulário de contato
├── src/
│   ├── css/
│   │   └── styles.css      # Design system + responsividade
│   ├── js/
│   │   └── main.js         # Animações, form handlers, interações
│   └── assets/             # Imagens, ícones, logo
├── ai-harness-local/       # Regras de desenvolvimento (adaptado do app Flutter)
├── .github/workflows/      # CI/CD para GitHub Pages
└── README.md
```

## Design

- Paleta de cores do app Hot Air Balloon (dark theme)
- Inspiração visual: [Mapbox](https://www.mapbox.com) — modernidade, animações suaves
- Totalmente responsivo (mobile-first)
- Animações CSS + JS (scroll reveal, hover effects, micro-interações)

## Desenvolvimento

### Pré-requisitos

- Navegador moderno
- Servidor local opcional (ex: `npx serve .` ou `python3 -m http.server`)

### Regras

Leia `ai-harness-local/` antes de codar. As regras foram adaptadas do app Flutter para o contexto web:
- `core-project-rule.md` — identidade, stack, naming, arquitetura
- `design_system.md` — tokens, cores, tipografia, componentes
- `responsive.md` — breakpoints, mobile-first, testes
- `commits.md` — convenção de commits

### Commits

Seguir padrão Conventional Commits com escopos web:

```
feat(landing): add hero section with balloon animation
fix(contact): validate email format before submit
chore(deps): update favicon
```

Escopos válidos: `landing`, `contact`, `privacy`, `styles`, `scripts`, `assets`, `seo`, `a11y`, `deps`, `ci`

## Deploy

GitHub Pages automático via GitHub Actions no push para `main`.

## Licença

Proprietário — Hot Air Balloon © 2026