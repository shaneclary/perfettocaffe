# Perfetto Caffe: launch and local SEO checklist

The site deploys from `main` to the Vercel project `perfettocaffe`. Most of the local search gains come from the steps **off** the site, so this file covers both. Each step says who does it and how to tell it's done. For the phased plan from the Strategic Platform Blueprint, see [`ROADMAP.md`](ROADMAP.md).

## Where Perfetto stands today (found Dec 4, 2026)

| Problem | Where | Why it matters |
|---|---|---|
| The old listing **"8575 Perfetto Caffe" shows as CLOSED** and holds 231 reviews; a newer "Perfetto Caffe" listing has 64 | Yelp | People searching the old name see "closed" first |
| Hours disagree: the old site says Tue–Sun, Google says Wed–Sun | Old WordPress site, Google, directories | Conflicting hours lose trust and rankings |
| Instagram and Facebook link to `8575perfettocaffe.com` (a 2017 WordPress page) | IG bio, FB page | The best traffic goes to a dead-end page |
| perfettocaffe.com serves an empty page (a site-builder stub on IP 103.169.142.6) | DNS | The real domain currently shows nothing |
| Directories still list "8575 Perfetto Caffe" (TripAdvisor, Nextdoor, Superpages, YellowPages; YP also says "18 years in business") | Citations | The name, address and phone (NAP) aren't consistent across the web |

## 1. Confirm with Jami before launch (Shane, 10-minute call)

Change anything she corrects in `src/data/site.json` or `src/data/menu.json`, then run `npm run check`.

- [ ] **Hours:** confirm Wed–Sun, 7 AM–2 PM, closed Mon–Tue. Ask whether online orders still stop at 1:45.
- [ ] **Ordering:** confirm the SpotOn pickup link is the current one, and that SpotOn is the in-store POS. The DoorDash delivery link is on, because the listing was active in Dec 2026. Is Uber Eats still live? If so, set `showUberEats: true`.
- [ ] **Email:** is `jdogg3654@gmail.com` the right public email? Offer her `hello@perfettocaffe.com` once the domain is live.
- [ ] **Patio:** confirm dogs are welcome and the kids' toys and books are still there.
- [ ] **Non-dairy milks:** which ones? (The site currently just says "ask".)
- [ ] **Coffee:** who roasts the local espresso, and which brand is the Italian espresso? A 2020 photo shows Caffè Vergnano 1882 glasses. Naming a local roaster gives a real local link and entity.
- [ ] **The 85 and 75:** what do the numbers mean? If Laura and Gennaro had a reason, it belongs on the story page.
- [ ] **Photos:** OK to use the five drink photos from the old site? Then book 30 minutes to shoot the patio, the counter, a panino being pressed, the pastry case, and Jami. These are the single biggest visual upgrade.
- [ ] **Parking and accessibility:** fill in `parking` and `accessibility` in `site.json` and those sections appear on the Visit page. Also find out about Wi-Fi, and whether they do catering or pastry trays.
- [ ] **Credit line:** does she want "Website by …" in the footer? (Not added.)

## 2. Go live (Shane)

- [x] The repo is connected to the Vercel project `perfettocaffe`, and pushes to `main` deploy. The `*.vercel.app` URLs sit behind Vercel's team login, so the public sees nothing until the custom domain is added.
- [ ] Find out who controls the DNS for perfettocaffe.com. Point the apex and `www` to Vercel, with `www` redirecting to the apex. **Done when** https://perfettocaffe.com loads the new site with a valid certificate.
- [ ] Redirect `8575perfettocaffe.com` to `https://perfettocaffe.com`. It's mapped to WordPress.com: either change its DNS, or use WordPress.com's site redirect. **Done when** the old URL lands on the new home page.
- [ ] Google Search Console: verify the domain through DNS and submit `https://perfettocaffe.com/sitemap.xml`. **Done when** the sitemap shows "Success" with 9 pages.
- [ ] Bing Webmaster Tools: import from Search Console.
- [ ] Turn on Web Analytics in the Vercel project (Analytics tab), then set `vercelAnalytics: true` in `site.json` and push. It uses no cookies, so no consent banner is needed.

## 3. Google Business Profile (Jami, or Shane as a manager): the biggest single lever

- [ ] Make sure Jami is the **owner** of the listing, and add Shane as a manager.
- [ ] Primary category: **Coffee shop**. Secondary categories: **Cafe**, **Breakfast restaurant**, **Sandwich shop**.
- [ ] Set the website to `https://perfettocaffe.com/`, the menu link to `https://perfettocaffe.com/menu/`, and the order link to `https://perfettocaffe.com/order/`.
- [ ] Make the hours match the site exactly. Add holiday hours each season, and add the same dates to `closures` in `site.json`.
- [ ] Attributes: outdoor seating, dog-friendly, good for kids, vegetarian options, takeout, and online ordering.
- [ ] Description (paste in and edit as needed, under 750 characters):

  > Perfetto Caffe is a small Italian caffè on El Camino Real in Grover Beach, just off Highway 101 at Oak Park Boulevard. A couple from Milan opened it in 2017 as 8575 Perfetto Caffe; since 2023 it has been owned by Jami and Brian Fisher, who kept the name, the recipes and the Italian espresso. We pour Italian espresso for cappuccino, macchiato and espresso, and a local espresso for lattes and mochas. The food is panini pressed on sourdough, sandos on French rolls, salads, minestrone, and croissants, scones and biscotti. Sit on our covered, dog-friendly patio, or order ahead for pickup. Open Wednesday to Sunday, 7 AM to 2 PM.

- [ ] Copy the **review link** (Ask for reviews > Share), paste it into `links.googleReview` in `site.json`, then rebuild. The printed QR code points at perfettocaffe.com/review/, so it never needs reprinting.
- [ ] Upload 10 or more current photos now, then one or two a week. Add a Post each week: a seasonal drink, an art show, or a new pastry.
- [ ] Add the main FAQ answers as Q&A on the profile.

## 4. Clean up the citations (Shane, about an hour)

Use the same name everywhere: **Perfetto Caffe**, **1750 El Camino Real, Suite B, Grover Beach, CA 93433**, **(805) 994-7112**, **https://perfettocaffe.com**.

- [ ] **Yelp:** claim "Perfetto Caffe" (`yelp.com/biz/perfetto-caffe-grover-beach-2`) and fill in the website, hours and photos. Ask Yelp support whether the closed "8575 Perfetto Caffe" listing can be merged into it, or at least pointed to it.
- [ ] **Instagram** (@perfettocafe): change the bio link to `perfettocaffe.com/order/` or the home page, and update the bio text.
- [ ] **Facebook:** change the website to perfettocaffe.com and check the hours.
- [ ] **Apple Business Connect** (Apple Maps): claim the place and set the hours, photos and website.
- [ ] **TripAdvisor:** claim the listing and rename it to Perfetto Caffe (formerly 8575 Perfetto Caffe).
- [ ] **Nextdoor:** claim the business page.
- [ ] **South County Chambers of Commerce** directory: update the website link.
- [ ] Check **YellowPages** and **Superpages** and correct the name and the "18 years in business" line.

## 5. Keep the reviews coming

- [ ] Print `docs/print/review-qr.png` on a small card for the register and patio tables, with the line: "Had a good cup? Tell Google."
- [ ] Reply to every review, good or bad, within a few days.
- [ ] `docs/print/order-qr.png` goes to `perfettocaffe.com/order/`. Use it on takeout bags or flyers.

## 6. Local links and partners

- [ ] **Grover Beach Hotel** (the 134-room hotel off Highway 101). Jami told KSBY in 2024 that she was in touch with its owner. Ask for a card at the front desk, or a mention in the guest guide.
- [ ] List art shows on the **KCBX community calendar** and the **City of Grover Beach** events page, and ask the featured artists to link to `/events/`.
- [ ] Ask **Visit SLO CAL** and **Experience Pismo Beach** to list Perfetto with the new URL.
- [ ] If the local roaster is named on the site, ask them to link back from their "where to find us" page.

## 7. Keep the site fresh (5 minutes a week)

- **Events:** add art shows to `src/data/events.json`. They show on `/events/` and go out to Google as Event structured data.
- **Banner:** set `announcement` in `site.json` for a seasonal drink or a holiday closure, then clear it after.
- **Menu:** edit `src/data/menu.json`. The map pins follow the `place` field.

## Ideas to grow the business (to raise with Jami; not on the site)

- **Pastry and panini trays** for offices and meetings in the Five Cities. Catering is a high-intent local search, and nobody nearby owns "Italian catering Grover Beach".
- **Gift cards and loyalty** through SpotOn, which supports both. Add a link here once they're set up.
- **Whole-bean subscription** for regulars, built on the beans they already sell.
- **A patio evening once a month** (art opening, live acoustic set) to bring in a second, non-breakfast crowd. Each one becomes an Event listing.
