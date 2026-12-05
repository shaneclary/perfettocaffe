# Roadmap: the Strategic Platform Blueprint, applied

This maps the *Perfetto Caffe Strategic Platform Blueprint* (Dec 2026) to what's live and what's waiting. The blueprint's rules apply throughout. Each phase needs the owners' approval. Use the POS's own features first. Build only what improves the business.

**Status key:** ✅ built · 🟡 built, waiting on a fact from Jami · ⏳ needs the owners' approval · ⬜ later

## Corrections to the blueprint's public audit

| Blueprint says | What we found | What it changes |
|---|---|---|
| Third-party ordering (DoorDash) confirmed; evaluate Square or Toast | Perfetto already takes pickup orders on **SpotOn** (order.spoton.com), a POS company's own ordering, set up in 2024. DoorDash is active too. | "POS-first" probably means SpotOn. SpotOn sells loyalty and gift cards, so check Jami's plan before building either. Don't switch POS. |
| Business name "8575 Perfetto Caffe" | The owners now use **Perfetto Caffe**. 8575 is the founders' original name. | Every listing uses "Perfetto Caffe". 8575 stays on as an alternate name in the structured data and the FAQ. |
| Website 8575perfettocaffe.com, not retrieved | It's a 2017 WordPress.com site from the founders, still linked from Instagram and Facebook | The redirect map is built (`/menu-2`, `/about`, `/contact`). The old domain still needs to be forwarded. |
| Content theme: "the owners' Italian roots" | The Italian roots belong to the **founders**, Laura and Gennaro from Milan. Jami and Brian are Central Coast locals (Honeymoon Cafe, Pinnacle Painting). | The story says this plainly. Don't market the current owners as Italian. |
| Architecture: Next.js + TypeScript + Supabase | Phase 1 needs no server. A static site beats every Phase 1 target: lab LCP 1.1 s against a 2.5 s target, CLS 0 against 0.1, and Lighthouse 100 in all four categories. Hosting costs $0 and there's nothing to patch. | Add a server only when a feature needs one and SpotOn can't do it (the B2B portal, say). It would sit alongside the static pages, as Vercel functions or a small Next.js app under `/business`, without rewriting them. |
| Palette: olive, crema, terracotta, brass, espresso | Adopted | Crema #F3ECDC is used for panels. The page background is a lighter tint (#FBF7EF), so large areas don't read yellow. Brass text on olive is lightened to #D3BE8E to pass 4.5:1 contrast. |

## Phase 0: Discovery (Shane and Jami)

Questions for the first meeting. They extend section 1 of `LAUNCH-CHECKLIST.md`.

- [ ] Is SpotOn the in-store POS? Which plan, and does it include loyalty, gift cards and marketing (email and SMS)?
- [ ] Who owns the domain, DNS, SpotOn merchant account, Google Business Profile and Instagram? Can customer data be exported?
- [ ] Menu costing for the top 10 items, daily order volume, peak hours, staff on shift.
- [ ] Any existing marketing consent records (email or SMS lists)?
- [ ] The success metric for the next 90 days. Suggested: repeat visits and direct pickup orders, not web traffic.

## Phase 1: Foundation

| Deliverable | Status | Where |
|---|---|---|
| Fast public site, mobile-first | ✅ | perfettocaffe.com (once DNS points to Vercel) |
| Indexable HTML menu with add-ons and flavors | ✅ | perfettocaffe.com/menu/ |
| Visit page: hours, address, directions | ✅ | perfettocaffe.com/visit/ |
| Visit page: parking and accessibility | 🟡 | `parking` and `accessibility` in `site.json`. Each section appears once its field is filled in. |
| Story | ✅ | perfettocaffe.com/our-story/ (`/story` redirects there) |
| Journal: original local content on the blueprint's themes | ✅ | perfettocaffe.com/journal/ has four articles: Italian coffee, panini, a Highway 101 stop and breakfast before the dunes, and a Central Coast morning |
| Hosted ordering link | ✅ | perfettocaffe.com/order/ goes to SpotOn pickup |
| Delivery | ✅ | DoorDash on Visit and the FAQ. Uber Eats is off until it's verified (`showUberEats`). |
| CafeOrCoffeeShop structured data, sitemap, canonicals, redirect map | ✅ | `layout.mjs`, `build.mjs`, `vercel.json` |
| WebP images, alt text, WCAG 2.2 AA | ✅ | Lighthouse accessibility 100. Keyboard focus is never hidden behind the sticky menu bar. Map pins have equivalent list links (target size). |
| Analytics | 🟡 | Turn on Web Analytics in the Vercel project, then set `vercelAnalytics: true`. It's cookie-free, so no banner is needed. |
| Search Console and Bing | ⏳ | Needs the domain on Vercel first |
| Local listings (GBP, Apple, Yelp, TripAdvisor, Nextdoor) | ⏳ | `LAUNCH-CHECKLIST.md`, sections 3 and 4 |
| Real photography | ⏳ | A 30-minute shoot: patio, counter, the panini press, pastry case, Jami |
| Staff acceptance | ⏳ | Walk Jami through it on her phone |

## Phase 2: Retention (needs the owners' approval)

- ⏳ **Il Passaporto.** The menu map was built to be its visual: each pin is a stamp. The blueprint's rule is one authoritative ledger, so the order of attack is:
  1. A **printed stamp card** pilot, the blueprint's "physical card" option. Ten stamps, one per place on the map, and a reward on the tenth. Run it for six weeks and count redemptions by hand. No software, no reward liability in two systems.
  2. If it works, move it into **SpotOn loyalty** (if Jami's plan has it), with a `/passport` page explaining the tiers.
  3. Only if SpotOn can't do what's needed, consider a custom ledger, with every engineering control in the blueprint's section 14.
- ⏳ **Gift cards** through SpotOn, linked from a `/gift-cards` page.
- ⏳ **Welcome and win-back messages** through SpotOn marketing, sent only with recorded consent.
- ✅ The review request never offers a reward: `/review/` just links to Google, as the blueprint requires.

## Phase 3: Revenue expansion (needs approval and a capacity check)

- ⏳ **Catering inquiry** (`/catering`): a short form that emails Jami, with a human quote. It needs a tray menu, minimums and lead time from Jami. Technically it's one Vercel function plus Resend (already connected), and the site stays static.
- ⏳ **Partner QR pages** (`/welcome/<partner>`): data-driven static pages, about an hour of work once there's a first partner. The Grover Beach Hotel is the obvious one.
- ⏳ **Subscriptions** (Espresso Club, Perfetto at Home): margin test plus legal review of California's automatic-renewal rules before launch. No unlimited plans.
- ⏳ **Events with RSVP**: `events.json` already publishes Event structured data. Add RSVP when there's a ticketed format, such as The Art of Espresso.
- ⏳ **Community formats to test with Jami:** Musica & Caffè, Parliamo Italiano, Artist of the Month (they already host art shows), caffè sospeso.

## Phase 4: Optimization (later)

- ⬜ Cohort and repeat-visit reporting from SpotOn exports
- ⬜ Quiet-hour offers tested against a holdout
- ⬜ A pilot of five to ten Italian market products, local pickup first

## The blueprint's first 30 days

1. ⏳ Meet the owners and set success metrics (Phase 0 above).
2. ⏳ Verify domain and POS ownership.
3. ⏳ Claim or improve the business listings (`LAUNCH-CHECKLIST.md`).
4. ⏳ Photograph the real café and food.
5. ✅ Publish a fast, indexable menu and a frictionless order link.
6. ⏳ Launch a simple, measurable loyalty pilot (the printed Passport card above).
7. ⏳ Contact a small group of local referral partners (the Grover Beach Hotel first).

## What to measure (Engine 8) once there's data

- **Search:** Search Console impressions and clicks, plus GBP calls, direction requests and website clicks. Check weekly.
- **Direct ordering share:** SpotOn online pickup orders against DoorDash orders, from each provider's own reports.
- **Retention:** stamp card redemptions in the pilot, then SpotOn's repeat-visit data if loyalty moves there.
- **Site:** Vercel Web Analytics pageviews on `/menu/`, `/visit/` and the journal, once it's switched on.
