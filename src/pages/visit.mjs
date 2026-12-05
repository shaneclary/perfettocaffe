import { storefront } from '../lib/heritage-photos.mjs';
import { html, esc, fmtTime } from '../lib/util.mjs';
import { visitBlock, reviewNudge } from '../lib/components.mjs';

export default function visit(ctx) {
  const { site } = ctx;
  const storefrontPhoto = storefront();
  return {
    path: '/visit/',
    title: 'Hours and Directions | Perfetto Caffe, Grover Beach, CA',
    ogTitle: 'Visit Perfetto Caffe in Grover Beach',
    description: `${site.address.street}, ${site.address.city}, off Hwy 101 at Oak Park Blvd. ${site.hoursSummary} Dog-friendly covered patio.`,
    bodyClass: 'visit-page',
    crumbs: [{ name: 'Visit', path: '/visit/' }],
    body: html`
<header class="page-head">
  <div class="wrap">
    <p class="print-subtitle" lang="it">A presto!</p><h1 class="poster-title">See you soon.<br>Visit us.</h1>
    <p class="page-lede">${esc(site.hoursSummary)} You'll find us ${esc(site.landmark)}, a few minutes from Pismo Beach, Arroyo Grande and Oceano.</p>
  <p class="visit-poster-contact"><a href="${esc(site.links.directions)}">${esc(site.address.street)} · ${esc(site.address.city)}</a><br><a class="visit-poster-phone" href="tel:${site.phone}">${esc(site.phoneDisplay)}</a></p>
  </div>
</header>
${storefrontPhoto ? html`<div class="wrap heritage-visit-detail"><figure class="heritage-frame">${storefrontPhoto}<figcaption>Look for the Perfetto Caffe sign on El Camino Real.</figcaption></figure></div>` : ''}
${visitBlock(site, { heading: 'Open hours', headingLevel: 2 })}
<div class="wrap prose-page visit-more">
  <section aria-labelledby="getting-here">
    <h2 id="getting-here">Getting here</h2>
    <p>Perfetto is in a small retail space at ${esc(site.address.street)}, on El Camino Real near where it meets Oak Park Boulevard, just off Highway 101. AJ Spurs is on the same stretch of road.</p>
    <ul class="drive-times" role="list">
      <li><strong>From Pismo Beach</strong> about 5 to 10 minutes by car</li>
      <li><strong>From Arroyo Grande</strong> about 5 to 10 minutes</li>
      <li><strong>From Oceano</strong> about 10 minutes</li>
      <li><strong>From San Luis Obispo</strong> about 20 minutes down Highway 101</li>
    </ul>
  </section>
  ${site.parking ? html`<section aria-labelledby="parking"><h2 id="parking">Parking</h2><p>${esc(site.parking)}</p></section>` : ''}
  ${site.accessibility ? html`<section aria-labelledby="access"><h2 id="access">Accessibility</h2><p>${esc(site.accessibility)}</p></section>` : ''}
  <section aria-labelledby="order-ahead">
    <h2 id="order-ahead">Skip the wait</h2>
    <p>Order ahead online and pick it up when it's ready. Online orders run until ${fmtTime(site.orderCutoff)}, fifteen minutes before close.</p>
    <p><a class="btn btn-primary" href="/order/">Order for pickup</a></p>
    ${site.links.showDelivery ? html`<p>Staying in? Delivery is available through <a href="${esc(site.links.orderDelivery)}" rel="noopener">DoorDash</a>${site.links.showUberEats ? html` and <a href="${esc(site.links.uberEats)}" rel="noopener">Uber Eats</a>` : ''}.</p>` : ''}
  </section>
  <section class="patio-invitation" aria-labelledby="patio-booking"><p class="print-kicker">Make it a gathering</p><h2 id="patio-booking">Meet us on the patio.</h2><p>Call to ask about reserving our patio for events.</p><p><a class="btn btn-primary" href="tel:${site.phone}">Call the caffè</a></p></section>
  <section aria-labelledby="good-to-know">
    <h2 id="good-to-know">Good to know</h2>
    <ul class="patio-list" role="list">
      <li>The covered, enclosed patio has room for strollers, and dogs are welcome out there.</li>
      <li>There are toys and books for kids on the patio.</li>
      <li>Non-dairy milk and gluten-free bread are available. Tell us about allergies when you order.</li>
      <li>Hours can change around holidays. Check <a href="${esc(site.links.instagram)}" rel="noopener">Instagram</a> or call ahead.</li>
    </ul>
  </section>
</div>
${reviewNudge(site)}
`,
  };
}
