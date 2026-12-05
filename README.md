# perfettocaffe.com

The website for **Perfetto Caffe**, an Italian caffè at 1750 El Camino Real, Suite B, Grover Beach, CA. It was opened in 2017 by Laura and Gennaro, a couple from Milan, and has been owned by Jami and Brian Fisher since January 2023.

It's a static site with no runtime dependencies and no framework. A small Node build script turns a few JSON files into plain HTML.

## Everyday edits

| To change… | Edit | Then |
|---|---|---|
| Hours, holiday closures, phone, links, top banner | `src/data/site.json` | `npm run check` |
| Menu items, prices, descriptions | `src/data/menu.json` | `npm run check` |
| Art shows and events | `src/data/events.json` | `npm run check` |
| Italy map pins and place notes | `src/data/places.json` | re-run the map script (see below) |
| Page copy | `src/pages/*.mjs` | `npm run check` |

Each value lives in exactly one place. Change the hours once and they update in the header status, the hours tables, the footer, the structured data, the FAQ and `llms.txt` together.

## Commands

```bash
npm run build     # writes dist/
npm run preview   # build + serve at http://localhost:4173
npm run check     # build + verify links, anchors, h1s, titles, alt text, JSON-LD and sitemap, + unit tests
npm test          # unit tests for src/assets/js/logic.js (hours across DST and closures, menu search)
```

Node 20 or newer. Nothing to install.

## Deploy (Vercel)

The repo is connected to the Vercel project `perfettocaffe`, and every push to `main` deploys. The settings are in `vercel.json`: no framework, build `node build.mjs`, output `dist`, plus a redirect map. The redirects send the old WordPress paths (`/menu-2`, `/about`, `/contact`) and the blueprint's route names (`/story`, `/guides`) to the new pages. The full go-live and local SEO steps are in [`docs/LAUNCH-CHECKLIST.md`](docs/LAUNCH-CHECKLIST.md).

## What's in it

- **Pages:** home, `/menu/`, `/our-story/`, `/visit/`, `/events/`, `/faq/`, and `/journal/`. The journal has four articles: how to order Italian coffee (Quick, Everyday and Barista reading levels), panini the Italian way, a Highway 101 coffee stop, and a Central Coast morning built from Jami's own picks.
- **Short links:** `/order/` goes to SpotOn pickup and `/review/` goes to the Google review form. Both are set in `site.json` and are safe to print on QR cards (see `docs/print/`).
- **Local SEO:**
  - `CafeOrCoffeeShop` structured data on every page (hours, geo, area served, amenities, order action), plus `Menu`, `FAQPage`, `Article`, `Event` and breadcrumbs where they apply.
  - Canonical URLs, Open Graph images, `sitemap.xml`, `robots.txt`, and `llms.txt` for AI assistants.
  - The old name "8575 Perfetto Caffe" is captured on purpose, so searches for either name land here.
- **Open/closed status:** worked out in the visitor's browser by Pacific calendar date, safe across daylight-saving changes. It refreshes every 30 seconds while the tab is visible and respects one-off `closures`. The logic is in `src/assets/js/logic.js`, injected into `site.js` at build time and unit-tested.
- **Menu search and filter:** accent-insensitive search plus a vegetarian filter, with a note that labels aren't allergen guarantees. Without JavaScript the whole menu still shows.
- **Mobile action bar:** Menu, Order pickup and Visit stay fixed at the bottom on phones.
- **Performance:** self-hosted fonts, responsive WebP images with fixed dimensions, a map that loads only on click, and no third-party scripts. Lighthouse scores 100 in all four categories, on mobile and desktop.

## Roadmap

[`docs/ROADMAP.md`](docs/ROADMAP.md) maps the Strategic Platform Blueprint's eight engines and five phases to what's built and what's waiting on the owners.

## Design notes

- **Type:** Bodoni Moda for headings and display type, a revival of the type Giambattista Bodoni cut in Parma, matching the hatched 85/75 numerals in the original logo. Archivo for body text, small headings, map labels and the address (from the Experience V2 readability pass).
- **Palette** (from the Strategic Platform Blueprint): olive (#283e31), crema (#f3ecdc), terracotta (#843e32), brass (#b69b69) and espresso (#302622), on a linen tint (#fbf7ef).
- **The bold element:** the brass-engraved map of Italy, with each place-named menu item pinned where it's from. Hatching repeats only in the seal and the year numerals. Keep it that way.

## Images

Photos go in `src/assets/img/` as `name-WIDTH.webp`, for example `patio-960.webp` and `patio-1440.webp`. Templates call `picture('patio', { alt: '…' })`, which builds the srcset and reads the real dimensions. The current photos come from the shop's old WordPress site; new photos of the patio, food and owners are the top upgrade.

## The map

`scripts/make-italy-map.mjs` projects Italy (Natural Earth, via `world-atlas`) and the pins in `places.json` into `src/data/italy-map.json`. It's a dev-only tool, and its output is committed:

```bash
npm i --no-save d3-geo topojson-client world-atlas && node scripts/make-italy-map.mjs
```

## Sources for the facts on the site

City of Grover Beach *Grover Gazette*, issue 33 (Feb 2023); Shoutout LA interview with Jami Fisher (Oct 2023); KSBY (2024); the owner's Yelp business text; TripAdvisor reviews from 2017; the SpotOn pickup menu (Dec 2026). Anything not confirmed by a source is listed in the launch checklist as a question for Jami, and is not stated on the site.
