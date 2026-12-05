import { storefront } from '../lib/heritage-photos.mjs';
import { html, esc, openSummary, money } from '../lib/util.mjs';
import { status, address, orderButton, menuMap, visitBlock, reviewNudge, seal } from '../lib/components.mjs';
import { picture, preloadFor } from '../lib/images.mjs';

export default function home(ctx) {
  const { site, menu, places, map } = ctx;
  const storefrontPhoto = storefront();
  // "Find your favorite" data (src/data/menu.json > discover)
  const categories = menu.discover.categories;
  const allItems = menu.sections.flatMap((s) => s.items);
  const featured = menu.discover.featured.map((id) => allItems.find((i) => i.id === id)).filter(Boolean);
  const heroSizes = '(min-width: 960px) 48vw, 100vw';
  const hero = picture('latte-heart', {
    alt: 'A latte with a heart poured in the foam, on a weathered wooden table in the morning sun',
    sizes: heroSizes,
    eager: true,
    cls: 'hero-photo',
  });

  return {
    path: '/',
    title: 'Perfetto Caffe | Italian Coffee and Panini in Grover Beach, CA',
    ogTitle: 'Perfetto Caffe, Grover Beach',
    description:
      `Italian espresso, cappuccino, pressed panini and fresh pastries on El Camino Real in Grover Beach, CA. Covered dog-friendly patio. Open ${openSummary(site.hours)}.`,
    bodyClass: 'home',
    preloadImage: preloadFor('latte-heart', heroSizes),
    body: html`
<section class="hero" aria-labelledby="hero-heading">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="hero-kicker"><span lang="it">Buongiorno!</span> <span class="hero-edition">Grover Beach · Est. ${esc(site.founded)}</span></p>
      <h1 id="hero-heading"><span class="hero-display">A little Italy.</span><br><span class="hero-script">Close to home.</span></h1>
      <p class="hero-lede">Italian espresso, pressed panini, fresh pastries and familiar faces. Your neighborhood caffè, just off Highway 101.</p>
      <div class="btn-row">
        ${orderButton(site)}
        <a class="btn btn-secondary" href="/menu/">See the menu</a>
      </div>
      <dl class="hero-facts">
        <div><dt>Today</dt><dd>${status(site, 'status--inline')}</dd></div>
        <div><dt>Find us</dt><dd>${address(site)}</dd></div>
        <div><dt>Call</dt><dd><a href="tel:${site.phone}">${esc(site.phoneDisplay)}</a></dd></div>
      </dl>
    </div>
    <div class="hero-media">
      ${hero}
      ${seal('hero-seal')}
    </div>
  </div>
</section>

<section class="discover" aria-labelledby="discover-heading">
  <div class="wrap">
    <p class="print-kicker">La carta · The menu</p><h2 id="discover-heading" class="poster-title">Something delicious</h2>
    <p class="section-lede">A quick espresso, a leisurely breakfast or lunch on the patio.</p>
    <div class="discover-grid">
      ${categories.map((c, i) => html`<a class="discover-card" href="/menu/#${c.id}">
        <div class="discover-content"><span class="discover-number" aria-hidden="true">0${i+1}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><span class="discover-link">Explore menu →</span></div>
      </a>`)}
    </div>
    <h3 class="featured-heading">A few house favorites</h3>
    <div class="featured-grid">
      ${featured.map((i) => html`<article class="featured-card">
        <h3><a href="/menu/#item-${i.id}">${esc(i.name)}</a></h3>
        ${i.desc ? html`<p>${esc(i.desc)}</p>` : ''}
        ${i.price != null ? html`<p class="price">${money(i.price)}</p>` : ''}
      </article>`)}
    </div>
    <div class="btn-row"><a class="btn btn-secondary" href="/menu/">Explore the full menu</a>${orderButton(site)}</div>
  </div>
</section>

<section class="two-coffees" aria-labelledby="coffees-heading">
  <div class="wrap">
    <p class="print-kicker">Al banco · At the counter</p><h2 id="coffees-heading">Two espressos behind one bar</h2>
    <p class="section-lede">There are two espressos on the counter: an Italian one for the classic Italian drinks, and a local one for everything else.</p>
    <div class="coffees-grid">
      <article class="coffee">
        ${picture('espresso', { alt: 'Two Italian espressos in small glass cups with thick golden crema', sizes: '(min-width: 760px) 22vw, 45vw', cls: 'coffee-photo' })}
        <div>
          <h3>Italian coffee</h3>
          <p>The drinks you'd order at a bar in Milan: espresso, doppio, macchiato singolo or doppio, cappuccino and the Italo-Americano.</p>
          <p><a href="/journal/italian-coffee/">How to order like you're in Milan</a></p>
        </div>
      </article>
      <article class="coffee">
        ${picture('latte-rosetta', { alt: 'A latte in a to-go cup with a rosetta poured in the milk', sizes: '(min-width: 760px) 22vw, 45vw', cls: 'coffee-photo' })}
        <div>
          <h3>Local coffee</h3>
          <p>Our local espresso goes into the café favorites: lattes, mochas, caramel macchiatos, red eyes and the charcoal mocha.</p>
          <p><a href="/menu/#local-coffee">See the local coffee menu</a></p>
        </div>
      </article>
    </div>
  </div>
</section>

${menuMap({ map, places, menu, variant: 'compact', id: 'home-map' })}

<section class="story-teaser" aria-labelledby="story-heading">
  <div class="wrap">
    <p class="print-kicker">La nostra storia · Our story</p><h2 id="story-heading">Good coffee. Familiar faces.</h2>
    <ol class="timeline" role="list">
      <li>
        <p class="year">2017</p>
        <h3>Milan comes to Grover Beach</h3>
        <p>Laura and Gennaro, a couple from Milan, open 8575 Perfetto Caffe and make everything the traditional way, from the espresso and cappuccino to the panini.</p>
      </li>
      <li>
        <p class="year">2023</p>
        <h3>New hands, same recipes</h3>
        <p>On January 6, ${esc(site.owners)} take over. They keep the name, the ingredients and the Italian espresso, and add scones, biscotti and homemade soup.</p>
      </li>
      <li>
        <p class="year">Today</p>
        <h3>Coffee, art and conversation</h3>
        <p>Jami's three loves since her days at the Honeymoon Cafe in Pismo. The shop hosts art shows by local artists, and Jami is usually behind the counter.</p>
      </li>
    </ol>
    <p><a class="text-link" href="/our-story/">Read the whole story</a></p>
  </div>
</section>

<section class="patio" aria-labelledby="patio-heading">
  <div class="wrap patio-grid">
    <div class="patio-copy">
      <p class="print-kicker">Un momento · A little moment</p><h2 id="patio-heading">Stay a while on the patio</h2>
      <p>Out back is a covered, enclosed patio with a garden feel and plenty of room, including space for strollers. Reviewers describe it as relaxing and garden-like.</p>
      <ul class="patio-list" role="list">
        <li>Covered and enclosed</li>
        <li>Dogs are welcome on the patio</li>
        <li>Toys and books for kids, so the grown-ups can finish their coffee</li>
        <li>Art shows by local artists</li>
      </ul>
    </div>
    ${picture('iced-coffee', { alt: 'Two iced coffees with cream swirling through the ice, on a patio table', sizes: '(min-width: 960px) 38vw, 100vw', cls: 'patio-photo' })}
  </div>
</section>

${storefrontPhoto ? html`<section class="heritage-visit" aria-labelledby="heritage-visit-heading"><div class="wrap heritage-grid"><figure class="heritage-frame">${storefrontPhoto}</figure><div class="heritage-copy"><p class="print-kicker">A presto · See you soon</p><h2 id="heritage-visit-heading" class="poster-title">Come by.</h2><p>Find us in Grover Beach, under the Perfetto sign and just off Highway 101.</p><p><a class="btn btn-primary" href="/visit/">Visit us</a></p></div></div></section>` : ''}
${visitBlock(site, { heading: 'Hours and how to find us' })}
${reviewNudge(site)}
`,
  };
}
