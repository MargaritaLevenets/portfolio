# Design System

The visual language behind this portfolio: one token file, a small component
library, and a live style guide. Every page on the site is built from it.

- **Live style guide:** [`design-system.html`](design-system.html). Every specimen
  on it is rendered from the site's real CSS, so it can't drift from what ships.
- **Source of truth:** [`css/tokens.css`](css/tokens.css)
- **Figma / Tokens Studio export:** [`tokens/tokens.json`](tokens/tokens.json)
  (W3C Design Tokens format, generated with `node tools/export-tokens.mjs`)

## Principles

1. **Warm and quiet, with one loud colour.** Cream and sand carry the page. Orange
   is kept for emphasis: the italic word in a headline, links, calls to action.
2. **A sans that works, a serif that feels.** DM Sans does the reading. Instrument
   Serif italic marks the one phrase per headline that matters, and sets every number.
3. **Each case study borrows its product's colour.** Shared components take a
   single `--cs` accent and repaint themselves, so a new case study needs no new CSS.
4. **Motion supports reading.** Spring easing on reveals and hovers. Everything
   switches off under `prefers-reduced-motion`, and pages stay readable without JavaScript.

## Architecture

Tokens come in two tiers, and components use only tokens:

| Tier | Answers | Examples |
|---|---|---|
| Primitive | *What is it?* | `--color-orange`, `--fs-64`, `--space-4`, `--radius-lg` |
| Semantic | *What is it for?* | `--accent`, `--bg-alt`, `--type-title`, `--on-dark-muted` |
| Component | *Where is it used?* | `.button`, `.cs-card`, `.contact__row`, `.cs-facts` |

```css
/* tokens.css */
--color-orange: rgb(255, 89, 0);   /* primitive */
--accent: var(--color-orange);     /* semantic  */

/* styles.css */
.button {
  padding: var(--space-1-5) var(--space-3);
  border-radius: var(--radius-pill);
  background: var(--accent);       /* component */
}
```

Semantic tokens can change per breakpoint or per page. Component CSS never has to:

- **Responsive type.** `--type-display` is 80px on desktop, 64 on tablet and 42 on
  phone. `.display` just uses the token and needs no media query.
- **Per-case-study accent.** `<main class="cs" style="--cs: var(--forest)">`
- **Theme remap.** The HeyAuto page sets `.page--navy`, which redefines `--text`,
  `--muted`, `--line` and `--accent` to make the whole page monochrome navy.

## Tokens

### Colour

| Token | Value | Role |
|---|---|---|
| `--bg` → `--color-cream` | `#F8F6F3` | Page background |
| `--bg-alt` → `--color-sand` | `#EBE9E4` | Cards, tiles, table headers |
| `--text` → `--color-ink` | `#2A3132` | Body text |
| `--muted` → `--color-slate` | `#5F6566` | Secondary text, nav links |
| `--accent` → `--color-orange` | `#FF5900` | Emphasis, links, CTAs |
| `--line` | forest at 15% | Hairlines on light surfaces |
| `--on-dark-fill` / `-line` / `-line-strong` / `-muted` / `-soft` | cream at 8 / 20 / 30 / 70 / 80% | Surfaces, dividers and text on dark bands |

Case-study accents: `--color-navy` (HeyAuto), `--color-forest` (BigGeo),
`--color-pine` + `--color-mint` (Care Checklist), `--color-ice`, `--color-sky`, `--color-lime`.

### Typography

| Style | Token | Desktop / Tablet / Phone | Class |
|---|---|---|---|
| Display | `--type-display` | 80 / 64 / 42 | `.display` |
| Title | `--type-title` | 64 / 48 / 32 | `.title` |
| Number | `--type-number` | 64, serif | `.stat__value`, `.cs-facts strong` |
| Body large | `--type-body-lg` | 20 / 16 / 16 | `.body-lg` |
| Body | `--type-body` | 16 | default |
| Label | `--type-label` | 13, tracking 0.21em, uppercase | `.eyebrow` |

Families: `--sans` (DM Sans 400/500/700), `--serif` (Instrument Serif 400 + italic),
`--inter` (Inter variable, used for long-form leads). All are self-hosted, with
size-matched local fallbacks so text doesn't shift while they load.

Supporting scales: `--fs-12` … `--fs-112`, `--leading-none` … `--leading-relaxed`
(1 → 1.45), `--tracking-display` (-2px), `--tracking-tight`, `--tracking-snug`,
`--tracking-label`.

### Spacing (8px grid)

`--space-1` 8 · `--space-1-5` 12 · `--space-2` 16 · `--space-2-5` 20 · `--space-3` 24 ·
`--space-4` 32 · `--space-5` 40 · `--space-6` 48 · `--space-8` 64 · `--space-10` 80

Section rhythm: `--section-sm` 108 · `--section-md` 128 · `--section-lg` 208.
Band inset `--band-inset` 112. Page gutter `--gutter` 76 / 40 / 16.

### Radius

`--radius-xs` 4 (focus ring) · `--radius-sm` 8 (covers) · `--radius-md` 12 (icon tiles) ·
`--radius-lg` 16 (cards) · `--radius-xl` 20 (bands, media) · `--radius-2xl` 24 ·
`--radius-3xl` 32 (manifesto) · `--radius-pill` 999 (buttons, tags)

### Motion

| Token | Use |
|---|---|
| `--spring` | Default: reveals, colour changes, hovers |
| `--spring-bouncy` | A small overshoot: buttons, cover zoom |
| `--ease-swap` | Content swaps (the rotating hero line) |
| `--dur-fast` / `--dur-base` / `--dur-slow` | 0.3s / 0.4s / 0.8s |

Springs are written with CSS `linear()`, with `cubic-bezier` fallbacks for older browsers.

### Breakpoints

Desktop ≥ 1200px · tablet 810–1199px · phone ≤ 809px. CSS variables can't be used
inside media queries, so these values are fixed by convention.

## Components

| Component | Class | Notes |
|---|---|---|
| Navigation | `.nav`, `.nav__link` | Logo in serif italic accent |
| Button | `.button` | Accent fill, pill radius, bouncy scale on hover |
| Eyebrow | `.eyebrow`, `.eyebrow--muted` | Uppercase label above headlines |
| Section heading | `.section-head` | Eyebrow + title with a serif accent word |
| Stat | `.stat` | Label + serif figure with a hairline |
| Project card | `.project` | Cover zooms on hover |
| Testimonial | `.testimonial` | Sand card, `<mark>` highlight in accent |
| Contact row | `.contact__row` | Hover inverts to slate and slides an arrow in |
| Promise tile | `.promise--sand / --orange / --slate / --blue` | About page |
| Case-study band | `.cs-band`, `.cs-band--dark` | Dark bands switch children to `--on-dark-*` tokens |
| Card | `.cs-card` | Works on light and dark bands |
| Impact facts | `.cs-facts` | Serif figure + label rows |
| Stepper | `.cs-step` | Fills with colour while scrolling |
| Table | `.cs-table`, `.cs-table--map` | Before/after columns |
| Result tile | `.cs-result--sand / --mint / --pine` | Rolling numbers |

## Files

```
css/tokens.css        tokens: the source of truth
css/base.css          fonts, motion system (word and scroll reveals, page transition)
css/styles.css        shared layout and components
css/case-study.css    case-study components
css/design-system.css layout of the style guide page only
tokens/tokens.json    generated export for Figma (Tokens Studio) and Style Dictionary
tools/export-tokens.mjs  generator, no dependencies
```

## Changing a token

1. Edit the value in `css/tokens.css`. Every page and the style guide update.
2. Run `node tools/export-tokens.mjs` to refresh `tokens/tokens.json`.
3. Check `design-system.html` at the three breakpoints.

Literal values are left only inside one-off illustrations, such as the CSS iPhone
mockup and the blurred gradient backdrops in the Care Checklist case study.
