import { html, esc, money } from '../lib/util.mjs';
import { menuMap, orderButton } from '../lib/components.mjs';

// Sections where most items have no online price (drinks priced by size).
const unpriced = (s) => s.items.filter((i) => !i.price).length > s.items.length / 2;

const TAG_LABEL = { v: 'vegetarian', gfdf: 'gluten-free and dairy-free' };
const TAG_MARK = { v: '(v)', gfdf: '(gf, df)' };

function menuSchema(site, menu) {
  return {
    '@type': 'Menu',
    '@id': `${site.url}/menu/#menu`,
    name: 'Perfetto Caffe menu',
    url: `${site.url}/menu/`,
    inLanguage: 'en-US',
    hasMenuSection: menu.sections.map((s) => ({
      '@type': 'MenuSection',
      name: s.name,
      ...(s.intro && { description: s.intro }),
      hasMenuItem: s.items.map((it) => ({
        '@type': 'MenuItem',
        name: it.name,
        ...(it.desc && { description: it.desc }),
        ...(it.tags?.includes('v') && { suitableForDiet: 'https://schema.org/VegetarianDiet' }),
        ...(it.tags?.includes('gfdf') && { suitableForDiet: ['https://schema.org/GlutenFreeDiet'] }),
        ...(it.price && { offers: { '@type': 'Offer', price: it.price.toFixed(2), priceCurrency: 'USD' } }),
      })),
    })),
  };
}

export default function menuPage(ctx) {
  const { site, menu, places, map } = ctx;
  const groups = [
    { name: 'Coffee & drinks', id: 'italian-coffee' },
    { name: 'Breakfast', id: 'breakfast-panini' },
    { name: 'Lunch', id: 'panini' },
    { name: 'Pastries & more', id: 'bakery' },
  ];
  const sectionNav = html`<nav class="menu-nav" aria-label="Menu categories">
    <ul role="list">${groups.map(g => html`<li><a href="#${g.id}">${esc(g.name)}</a></li>`)}<li><a href="#beans">Take home</a></li><li><a href="#menu-map">Italy map</a></li></ul>
  </nav>
  <details class="menu-subnav"><summary>All menu sections</summary><ul role="list">${menu.sections.map(s => html`<li><a href="#${s.id}">${esc(s.name)}</a></li>`)}<li><a href="#extras">Add-ons and flavors</a></li></ul></details>`;

  const sections = menu.sections.map(
    (s) => html`<section class="menu-section" id="${s.id}" aria-labelledby="${s.id}-h">
      <h2 id="${s.id}-h" class="${["italian-coffee","signature","breakfast-panini","breakfast-sandos","panini","sandos","salads-soup"].includes(s.id) ? "menu-script-heading" : "menu-poster-heading"}">${esc(s.name)}</h2>
      ${s.intro || unpriced(s) ? html`<p class="menu-section-intro">${esc([s.intro, unpriced(s) ? 'Prices for these are on our pickup menu.' : ''].filter(Boolean).join(' '))}</p>` : ''}
      <ul class="menu-items" role="list">
        ${s.items.map(
          (it) => html`<li class="menu-item" id="item-${it.id}" data-tags="${esc((it.tags || []).join(' '))}" data-name="${esc(it.name)}" data-description="${esc(it.desc || '')}">
            <p class="menu-line"><span class="menu-name">${esc(it.name)}${(it.tags || []).map(
              (t) => html` <abbr class="menu-tag" title="${TAG_LABEL[t]}">${TAG_MARK[t]}</abbr>`,
            )}</span>${it.price != null ? html`<span class="menu-leader" aria-hidden="true"></span><span class="price">${money(it.price)}</span>` : html`<a class="menu-price-note" href="/order/">Pickup pricing</a>`}</p>
            ${it.desc ? html`<p class="menu-desc">${esc(it.desc)}</p>` : ''}
          </li>`,
        )}
      </ul>
    </section>`,
  );

  const f = menu.flavors;
  const extras = html`<section class="menu-extras" id="extras" aria-labelledby="extras-h">
    <h2 id="extras-h">Add-ons and flavors</h2>
    <div class="extras-grid">
      <div>
        <h3>${esc(menu.addOns.name)}</h3>
        <ul class="extras-list" role="list">${menu.addOns.items.map(([n, p]) => html`<li>${esc(n)} <span class="price">${money(p)}</span></li>`)}</ul>
      </div>
      <div>
        <h3>Syrups, ${money(f.syrupPrice)} each</h3>
        <p>${esc(f.syrups.join(', '))}.</p>
        <p>Sugar-free: ${esc(f.sugarFree.join(', ').toLowerCase())}.</p>
      </div>
      <div>
        <h3>Powders, ${money(f.powderPrice)} each</h3>
        <p>${esc(f.powders.join(', '))}.</p>
      </div>
    </div>
  </section>`;

  return {
    path: '/menu/',
    title: 'Menu | Espresso, Panini and Pastries at Perfetto Caffe, Grover Beach',
    ogTitle: 'The Perfetto Caffe menu',
    description:
      'Menu with prices: Italian espresso and cappuccino, signature drinks, breakfast panini, sandos, salads, minestrone, croissants and scones. Order ahead for pickup.',
    bodyClass: 'menu',
    crumbs: [{ name: 'Menu', path: '/menu/' }],
    schema: menuSchema(site, menu),
    body: html`
<header class="page-head">
  <div class="wrap">
    <p class="print-kicker">Italian coffee house &amp; bistro · Grover Beach</p><h1 class="poster-title menu-masthead">The menu</h1><p class="print-subtitle" lang="it">Caffè, panini e qualcosa di dolce</p>
    <p class="page-lede">Italian and local espresso, pressed panini, toasted sandos, salads, soup and pastries. Explore the Italian places that inspired our menu.</p>
    <div class="btn-row">${orderButton(site)}<a class="btn btn-secondary" href="#menu-map">Explore the map</a></div>
    <ul class="menu-notes" role="list">${[menu.note, ...menu.dietary].map((n) => html`<li>${esc(n)}</li>`)}</ul>
  </div>
</header>
<div class="menu-body wrap">
  ${sectionNav}
  <div class="menu-controls" data-menu-controls hidden>
    <label for="menu-search">Find a drink, dish or ingredient</label>
    <input id="menu-search" type="search" placeholder="Try cappuccino or avocado" autocomplete="off">
    <div class="menu-filter-row">
      <label><input type="checkbox" id="menu-vegetarian"> Vegetarian-marked items</label>
      <button class="btn btn-secondary btn-small" type="button" data-menu-clear>Clear filters</button>
    </div>
    <p class="menu-filter-note">Dietary labels are menu guides, not allergen or cross-contact guarantees. Ask the café about your needs.</p>
    <p class="menu-results" role="status" data-menu-results></p>
  </div>
  <div class="menu-columns">${sections}</div>
  ${extras}
</div>
${menuMap({ map, places, menu, variant: 'full', id: 'menu-map' })}
`,
  };
}
