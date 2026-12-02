# Rita Levenets — portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies to install.

## Built on a design system

Every page is built from one token file and a shared component library.

- **[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)**: principles, token architecture, components
- **[design-system.html](design-system.html)**: live style guide, rendered from the site's own CSS
- **[css/tokens.css](css/tokens.css)**: the source of truth (100+ tokens: colour, type, spacing, radius, motion)
- **[tokens/tokens.json](tokens/tokens.json)**: W3C Design Tokens export for Figma (Tokens Studio)

The site's stylesheets reference tokens in 800+ places instead of hard-coded values.
Each case study sets one accent (`--cs`), and the shared components repaint themselves.

## Preview

Open `index.html` in a browser, or (better, so page transitions work) run a local server:

    cd my_portfolio
    python3 -m http.server 8000

and open http://localhost:8000

## Pages

| File              | Page                    |
|-------------------|-------------------------|
| `index.html`      | Home                    |
| `works.html`      | Works                   |
| `about.html` | About me                |
| `ha.html`         | Case study: HeyAuto     |
| `bg.html`         | Case study: BigGeo      |
| `404.html`        | Not found               |
| `design-system.html` | Design system style guide |

The header, the "Let's work together" block and the footer are repeated in every
page. If you change one of them, change it in all pages.

## Styles and scripts

- `css/tokens.css` — design tokens (colours, type, spacing, radius, motion). Change values here
- `css/base.css` — fonts, animations
- `css/styles.css` — header, footer, home, works, about, 404
- `css/case-study.css` — case study pages
- `css/design-system.css` — layout of the style guide page only
- `js/main.js` — animations (the attributes you can use are listed at the top of the file)

## Adding a case study

1. Copy `bg.html` to a new file, e.g. `new-case.html`, and replace texts and images.
   The accent colour is set on `<main class="cs" style="--cs: var(--forest)">`.
2. Put images in `assets/images/`.
3. Add a card (`<a class="project" …>`) to the lists in `index.html` and `works.html`.
4. Update the "next" link at the bottom of the neighbouring case study.

## Publishing

Upload the contents of this folder to any static hosting: Netlify (drag and drop
the folder at app.netlify.com/drop), GitHub Pages, Vercel or Cloudflare Pages.
`404.html` is picked up automatically by these services.
