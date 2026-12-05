# Notes for working on this repo

- Static site for Perfetto Caffe (Grover Beach, CA), built by `node build.mjs` from `src/data/*.json` and `src/pages/*.mjs`. No runtime dependencies; don't add a framework or npm packages to the build.
- Facts live once, in `src/data/site.json` (NAP, hours, links) and `src/data/menu.json`. Never hard-code hours, phone or address in a page.
- Only state facts that have a source (see the README's sources section) or that the owners confirmed. Anything uncertain goes into `docs/LAUNCH-CHECKLIST.md` as a question for Jami, not onto the site. Don't write testimonials or quote reviews.
- Before you finish, run `npm run check`. It must pass: links, anchors, a single h1, unique titles and descriptions, alt text, JSON-LD, the sitemap and the unit tests. Pure browser logic goes in `src/assets/js/logic.js` with a test in `scripts/test-logic.mjs`.
- Design system: Bodoni Moda for h1–h3 and display type, Archivo for body text and small labels (Experience V2: 18px body, nothing under 16px); the blueprint palette of olive, crema, terracotta, brass and espresso on linen. Hatching (the engraved look) is reserved for the map, the seal and the year numerals. No all-caps labels except the logo wordmark.
- Build features in the phase order in `docs/ROADMAP.md`. Loyalty, subscriptions, catering, gift cards and partner pages need the owners' approval first. Use SpotOn's own features before building anything custom.
- Shane wants links to pages on his sites written as full addresses (for example perfettocaffe.com/menu/), not bare paths.
