# Rita Levenets — portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies to install.

## Preview

Open `index.html` in a browser, or (better, so page transitions work) run a local server:

    cd site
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

The header, the "Let's work together" block and the footer are repeated in every
page. If you change one of them, change it in all pages.

## Styles and scripts

- `css/base.css` — fonts, colours (`:root` variables), animations
- `css/styles.css` — header, footer, home, works, about, 404
- `css/case-study.css` — case study pages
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
