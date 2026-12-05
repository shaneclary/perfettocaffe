import { html, esc, fmtTime, fmtRange, openSummary, telHref, money } from './util.mjs';

// ---------------------------------------------------------------------------
// Brand marks. Redrawn from the shop's original "PERFETTO (85/75) CAFFE" logo.
// textLength pins the layout so it never shifts while the web font loads.
// ---------------------------------------------------------------------------
export const logo = () => html`<svg class="logo" viewBox="0 0 316 64" role="img" aria-labelledby="logo-title">
  <title id="logo-title">Perfetto Caffe</title>
  <circle cx="184" cy="32" r="30" class="logo-seal"/>
  <circle cx="184" cy="32" r="30" class="logo-ring"/>
  <text x="184" y="27" text-anchor="middle" class="logo-num">85</text>
  <text x="184" y="55" text-anchor="middle" class="logo-num">75</text>
  <text x="160" y="43" text-anchor="end" textLength="158" lengthAdjust="spacingAndGlyphs" class="logo-word">PERFETTO</text>
  <text x="206" y="43" textLength="108" lengthAdjust="spacingAndGlyphs" class="logo-word">CAFFE</text>
</svg>`;

// Large engraved seal: hatched numerals like the original sign.
export const seal = (cls = '') => html`<svg class="seal ${cls}" viewBox="0 0 220 220" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="hatch-seal" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
      <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"/>
    </pattern>
  </defs>
  <circle cx="110" cy="110" r="104" class="seal-fill"/>
  <circle cx="110" cy="110" r="104" class="seal-ring"/>
  <circle cx="110" cy="110" r="94" class="seal-ring-thin"/>
  <text x="110" y="92" text-anchor="middle" class="seal-num">85</text>
  <text x="110" y="191" text-anchor="middle" class="seal-num">75</text>
  <text x="110" y="119" text-anchor="middle" textLength="146" lengthAdjust="spacingAndGlyphs" class="seal-word">PERFETTO CAFFE</text>
</svg>`;

// ---------------------------------------------------------------------------
// Open / closed status. Server renders the static summary; site.js swaps in
// the live state ("Open now until 2 PM") using Pacific time.
// ---------------------------------------------------------------------------
export const status = (site, cls = '') =>
  html`<p class="status ${cls}" data-open-status><span class="status-dot" aria-hidden="true"></span><span data-open-text>${esc(openSummary(site.hours))}</span></p>`;

export const hoursTable = (site) => html`<table class="hours" data-hours-table>
  <caption class="visually-hidden">Opening hours</caption>
  <tbody>
    ${site.hours.map(
      (d) => html`<tr data-day="${d.day}"${d.closed ? ' class="is-closed"' : ''}><th scope="row">${d.day}</th><td>${fmtRange(d)}</td></tr>`,
    )}
  </tbody>
</table>`;

export const hoursData = (site) =>
  html`<script type="application/json" id="hours-data">${JSON.stringify({ tz: site.timezone, hours: site.hours, closures: site.closures })}</script>`;

export const address = (site) => html`<address class="addr">
  <a href="${esc(site.links.directions)}" rel="noopener">${esc(site.address.street)}<br>${esc(site.address.city)}, ${esc(site.address.region)} ${esc(site.address.postal)}</a>
</address>`;

export const orderButton = (site, label = 'Order for pickup', cls = 'btn btn-primary') =>
  html`<a class="${cls}" href="/order/">${esc(label)}</a>`;

// ---------------------------------------------------------------------------
// The menu map: engraved Italy with every place-named item pinned where it's from.
// ---------------------------------------------------------------------------
export function menuMap({ map, places, menu, variant = 'full', headingLevel = 2, id = 'map' }) {
  const itemsByPlace = {};
  for (const s of menu.sections)
    for (const it of s.items) if (it.place) (itemsByPlace[it.place] ||= []).push({ ...it, section: s.id });
  const pinById = Object.fromEntries(map.pins.map((p) => [p.id, p]));
  const H = `h${headingLevel}`;
  const Hs = `h${headingLevel + 1}`;

  const svg = html`<svg class="italy" viewBox="0 0 ${map.width} ${map.height}" role="img" aria-labelledby="${id}-svg-title">
    <title id="${id}-svg-title">Map of Italy with each Perfetto menu item pinned to the place it is named after</title>
    <defs>
      <pattern id="${id}-hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
        <line x1="0" y1="0" x2="0" y2="4.5" class="map-hatch"/>
      </pattern>
    </defs>
    <g class="map-neighbours">${map.neighbours.map((d) => html`<path d="${d}"/>`)}</g>
    <path class="map-land" d="${map.italy}" fill="url(#${id}-hatch)"/>
    <path class="map-coast" d="${map.italy}"/>
    ${map.seas.map((l) => html`<text class="map-sea" x="${l.x}" y="${l.y}" text-anchor="middle" lang="it">${esc(l.text)}</text>`)}
    ${places.map((p) => {
      const pin = pinById[p.id];
      if (!pin || !itemsByPlace[p.id]) return '';
      const right = p.label === 'right';
      return html`<a class="pin" href="#${id}-${p.id}" data-place="${p.id}" aria-label="${esc(p.name)}: ${esc(itemsByPlace[p.id].map((i) => i.name).join(', '))}">
        <circle class="pin-halo" cx="${pin.x}" cy="${pin.y}" r="13"/>
        <circle class="pin-dot" cx="${pin.x}" cy="${pin.y}" r="5"/>
        <text class="pin-label" x="${right ? pin.x + 11 : pin.x - 11}" y="${pin.y + 4}" text-anchor="${right ? 'start' : 'end'}">${esc(p.italian)}</text>
      </a>`;
    })}
  </svg>`;

  const list = html`<ol class="map-list" role="list">
    ${places
      .filter((p) => itemsByPlace[p.id])
      .map(
        (p) => html`<li id="${id}-${p.id}" data-place="${p.id}">
        <${Hs} class="map-place"><span lang="it">${esc(p.italian)}</span>${p.italian !== p.name ? html` <span class="map-place-en">${esc(p.name)}</span>` : ''}</${Hs}>
        <ul class="map-items" role="list">${itemsByPlace[p.id].map(
          (it) => html`<li><a href="/menu/#item-${it.id}">${esc(it.name)}</a>${it.price != null ? html` <span class="price">${money(it.price)}</span>` : html` <a class="price" href="/order/">Pickup pricing</a>`}${it.desc ? html`<span class="map-item-description">${esc(it.desc)}</span>` : ""}</li>`,
        )}</ul>
        <p class="map-about">${esc(p.about)}</p><a class="map-order" href="/order/">Order pickup</a>
      </li>`,
      )}
  </ol>`;

  return html`<section class="menu-map menu-map--${variant}" id="${id}" aria-labelledby="${id}-heading">
    <div class="wrap menu-map-grid">
      <div class="menu-map-intro">
        <${H} id="${id}-heading">Taste your way through Italy</${H}>
        <p>Many of our dishes and drinks are named for places in Italy. Explore the destinations that inspired their names, rather than a claim about where each recipe originated.</p>
      </div>
      <figure class="menu-map-figure">${svg}</figure>
      <div class="menu-map-places">
        <div class="map-picker" hidden><label for="${id}-select">Choose an Italian destination</label><select id="${id}-select">${places.filter(p => itemsByPlace[p.id]).map(p => html`<option value="${esc(p.id)}">${esc(p.italian)}</option>`)}</select></div>
        ${list}
        <p class="map-home">And one from home: the <a href="/menu/#breakfast-panini">Surfer's Panini</a>, for the beach down the road.</p>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------------------
// Visit block, used on home and /visit/.
// ---------------------------------------------------------------------------
export const visitBlock = (site, { headingLevel = 2, heading = 'Come by' } = {}) => {
  const H = `h${headingLevel}`;
  return html`<section class="visit" id="visit" aria-labelledby="visit-heading">
    <div class="wrap"><${H} id="visit-heading" class="visit-heading">${esc(heading)}</${H}></div>
    <div class="wrap visit-grid">
      <div class="visit-info">
        ${status(site, 'status--large')}
        ${hoursTable(site)}
        <p class="visit-note">Online pickup orders close at ${fmtTime(site.orderCutoff)}.</p>
      </div>
      <div class="visit-where">
        ${address(site)}
        <p class="visit-landmark">We're ${esc(site.landmark)}.</p>
        <p class="visit-phone"><a href="${telHref(site)}">${esc(site.phoneDisplay)}</a></p>
        <div class="btn-row">
          <a class="btn btn-primary" href="${esc(site.links.directions)}" rel="noopener">Get directions</a>
          ${orderButton(site, 'Order for pickup', 'btn btn-secondary')}
        </div>
        <p class="visit-alt"><a href="${esc(site.links.appleMaps)}" rel="noopener">Open in Apple Maps</a></p>
      </div>
      <figure class="location-map">
        <div class="map-embed">
          <iframe src="${esc(site.links.mapEmbed)}" title="Google Maps — Perfetto Caffe, 1750 El Camino Real, Suite B, Grover Beach" width="600" height="450" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
        <figcaption class="location-map-caption">
          <a href="${esc(site.links.googleMaps)}" rel="noopener">View larger map in Google Maps</a>
          <span>1750 El Camino Real, Suite B · Grover Beach</span>
        </figcaption>
      </figure>
    </div>
  </section>`;
};

export const reviewNudge = (site) => html`<aside class="review-nudge wrap" aria-label="Reviews">
  <p>Had a good cup? A Google review is the biggest favor you can do a small shop.</p>
  <a class="btn btn-secondary" href="/review/">Leave a review</a>
</aside>`;
