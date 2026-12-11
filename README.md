# Marharyta (Rita) Levenets — Product Designer

Product designer based in Calgary, AB, with 5+ years of experience across B2B,
B2C and SaaS products. This repository is the source of my portfolio site.

**[Portfolio](https://ritalevenets.framer.website)** · **[LinkedIn](https://www.linkedin.com/in/marharyta-levenets)**

## Case studies

- **CheckingIn**: turning front-line outreach research into one shared encounter record staff can fill out on a phone.
- **BigGeo Marketplace**: designing one-click "Buy Now" purchasing.
- **HeyAuto Inventory Management**: redesigning the inventory page for car dealerships.

## Designed and built on my own design system

I designed the site as a system first, then built it in code myself.

- **100+ design tokens** (colour, type, spacing, radius, motion) in two tiers,
  primitive and semantic, in [`css/tokens.css`](css/tokens.css).
- **No hard-coded values:** the stylesheets reference tokens in 800+ places.
- **One accent per case study:** each page sets a single `--cs` colour and the
  shared components repaint themselves, so a new case study needs no new CSS.
- **Figma-ready:** tokens export to the W3C Design Tokens format for Tokens Studio
  ([`tokens/tokens.json`](tokens/tokens.json)).
- **Accessible motion:** animations switch off under `prefers-reduced-motion`, and
  pages stay readable without JavaScript.

Read more in **[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)**, or open the live style guide,
`design-system.html`, where every specimen is rendered
from the site's real CSS.

---

<sub>Hand-written HTML, CSS and JavaScript. Notes on running and editing the site:
[docs/MAINTAINING.md](docs/MAINTAINING.md).</sub>
