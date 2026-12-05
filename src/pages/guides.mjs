import { html, esc } from '../lib/util.mjs';
import { orderButton } from '../lib/components.mjs';

const GUIDES = [
  {
    path: '/guides/italian-coffee/',
    name: 'How to order Italian coffee',
    blurb: 'Espresso, doppio, macchiato, cappuccino and shakerato, explained three ways: quick, everyday, or barista-level.',
  },
  {
    path: '/guides/grover-beach-morning/',
    name: 'A morning on the Central Coast, Jami\'s way',
    blurb: 'Where the owner of Perfetto goes when she isn\'t behind the counter, from Avila Valley Barn to downtown San Luis Obispo.',
  },
];

const article = (site, { path, headline, description, datePublished }) => ({
  '@type': 'Article',
  '@id': `${site.url}${path}#article`,
  headline,
  description,
  datePublished,
  dateModified: datePublished,
  author: { '@id': `${site.url}/#cafe` },
  publisher: { '@id': `${site.url}/#cafe` },
  mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
  image: `${site.url}/assets/img/og-default.jpg`,
});

export function guidesIndex(ctx) {
  return {
    path: '/guides/',
    title: 'Coffee Guides | Perfetto Caffe, Grover Beach',
    ogTitle: 'Guides from Perfetto Caffe',
    description: 'Short guides from Perfetto Caffe: how to order Italian coffee, and how the owner spends a morning on the Central Coast.',
    bodyClass: 'guides',
    pageType: 'CollectionPage',
    crumbs: [{ name: 'Guides', path: '/guides/' }],
    body: html`
<header class="page-head"><div class="wrap">
  <h1>Guides</h1>
  <p class="page-lede">Things we explain across the counter a lot, written down.</p>
</div></header>
<div class="wrap prose-page">
  <ul class="guide-list" role="list">
    ${GUIDES.map((g) => html`<li><h2><a href="${g.path}">${esc(g.name)}</a></h2><p>${esc(g.blurb)}</p></li>`)}
  </ul>
</div>`,
  };
}

// ---------------------------------------------------------------------------
// Italian coffee guide, written at three depths (Quick / Everyday / Barista).
// Without JavaScript all three versions show, one after another.
// ---------------------------------------------------------------------------
export function italianCoffee(ctx) {
  const { site } = ctx;
  const path = '/guides/italian-coffee/';
  const description =
    'What espresso, macchiato, cappuccino and shakerato mean in Italy, how they differ from American drinks, and what to order at Perfetto Caffe in Grover Beach.';
  return {
    path,
    title: 'How to Order Italian Coffee: Espresso to Shakerato | Perfetto Caffe',
    ogTitle: 'How to order Italian coffee',
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Guides', path: '/guides/' }, { name: 'How to order Italian coffee', path }],
    schema: article(site, { path, headline: 'How to order Italian coffee', description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <h1>How to order Italian coffee</h1>
  <p class="page-lede">The Italian side of our menu, explained. Pick how deep you want to go.</p>
  <div class="level-switch" role="group" aria-label="Choose a reading level" data-level-switch hidden>
    <button type="button" data-level="quick" aria-pressed="false">Quick</button>
    <button type="button" data-level="everyday" aria-pressed="true">Everyday</button>
    <button type="button" data-level="barista" aria-pressed="false">Barista</button>
  </div>
</div></header>

<article class="wrap prose-page levels" data-levels>
  <section class="level" data-level-panel="quick" aria-labelledby="lv-quick">
    <h2 id="lv-quick">The quick version</h2>
    <dl class="glossary">
      <div><dt lang="it">Espresso</dt><dd>A small, strong coffee. One or two sips.</dd></div>
      <div><dt lang="it">Doppio</dt><dd>Two espressos in one cup.</dd></div>
      <div><dt lang="it">Macchiato</dt><dd>An espresso with a spoonful of milk foam on top. Small.</dd></div>
      <div><dt lang="it">Cappuccino</dt><dd>Espresso with hot milk and a thick layer of foam. Smaller than a latte.</dd></div>
      <div><dt lang="it">Shakerato</dt><dd>Espresso shaken with ice. Cold, foamy, refreshing.</dd></div>
    </dl>
    <p>Not sure what to get? Ask for <span lang="it">un cappuccino, per favore</span>. It's hard to go wrong.</p>
  </section>

  <section class="level" data-level-panel="everyday" aria-labelledby="lv-everyday">
    <h2 id="lv-everyday">The everyday version</h2>
    <h3>Espresso is the whole foundation</h3>
    <p>In Italy, <span lang="it">un caffè</span> simply means an espresso: about an ounce of coffee pulled under pressure, with a layer of golden crema on top. You drink it in a couple of sips, often standing at the counter. A <span lang="it">doppio</span> is a double.</p>
    <h3>A macchiato is not a caramel macchiato</h3>
    <p><span lang="it">Macchiato</span> means stained or marked. An Italian macchiato is an espresso marked with a small spoonful of milk foam, served in an espresso cup. The tall, sweet caramel macchiato is an American invention. We make both: the macchiato singolo or doppio on the Italian side, the caramel macchiato on the local side.</p>
    <h3>Cappuccino is smaller than you think</h3>
    <p>A traditional cappuccino is a small cup, around five or six ounces, with espresso, steamed milk and a deep cap of foam. Italians mostly drink it in the morning, often with a pastry. If you want something bigger and milkier, that's a latte. Just remember that in Italy <span lang="it">latte</span> means milk, so ordering one there gets you a glass of it.</p>
    <h3>Shakerato is Italy's iced coffee</h3>
    <p>Espresso, ice and often a little sugar, shaken hard until it's cold and foamy, then strained into a glass. It's a summer staple at Italian bars. Ours is on the iced menu.</p>
    <h3>What to order at Perfetto</h3>
    <ul>
      <li>For a pick-me-up: an espresso or a macchiato singolo.</li>
      <li>For breakfast: a cappuccino and a croissant, Milan style.</li>
      <li>On a warm afternoon: an iced shakerato.</li>
      <li>For something sweeter: the Sicily Mocha (dark chocolate and pistachio) or the Torroncino (pistachio, honey and almond).</li>
    </ul>
  </section>

  <section class="level" data-level-panel="barista" aria-labelledby="lv-barista">
    <h2 id="lv-barista">The barista version</h2>
    <h3>What makes it Italian espresso</h3>
    <p>The Istituto Nazionale Espresso Italiano, which certifies Italian espresso, sets a narrow window for a single shot: about 7 grams of ground coffee, roughly 25 milliliters in the cup, water around 88°C at the group head, 9 bar of pressure and about 25 seconds of extraction, give or take a few. The crema should be fine-textured and hazel to dark brown.</p>
    <h3>Why Italian blends taste the way they do</h3>
    <p>Many classic Italian espresso blends include some robusta alongside arabica. Robusta adds body, bitterness and a thicker, longer-lasting crema, and it's part of why an espresso in Milan tastes rounder and more chocolatey than a bright, single-origin shot from a third-wave roaster. Darker roasts also cut through milk well, which suits cappuccino.</p>
    <h3>Milk for a cappuccino</h3>
    <p>A good cappuccino uses milk stretched to roughly double its volume and heated to about 60 to 65°C, then poured so the foam sits as a smooth, glossy cap rather than stiff bubbles. Too hot and the milk loses its sweetness; too little air and you've made a small latte.</p>
    <h3>Macchiato, properly</h3>
    <p>The foam on a macchiato is a mark, not a layer: a teaspoon or so, enough to soften the first sip. Doubling the shot to a <span lang="it">macchiato doppio</span> keeps the same mark on twice the coffee.</p>
    <h3>Shakerato technique</h3>
    <p>Pull the espresso straight into a shaker packed with ice, sweeten if you like while it's still hot so the sugar dissolves, then shake hard for ten to fifteen seconds. The agitation chills the coffee instantly and whips in fine air, so it pours with a thick foam head. Strain it into a chilled glass and leave the ice behind.</p>
  </section>

  <aside class="guide-cta">
    <p>Ready to try one?</p>
    <div class="btn-row">${orderButton(site)}<a class="btn btn-secondary" href="/menu/#italian-coffee">See the Italian coffee menu</a></div>
  </aside>
</article>`,
  };
}

export function groverMorning(ctx) {
  const { site } = ctx;
  const path = '/guides/grover-beach-morning/';
  const description =
    "Perfetto Caffe owner Jami Fisher's favorite Central Coast spots, from Avila Valley Barn and Avila Beach to Pismo Beach and downtown San Luis Obispo.";
  return {
    path,
    title: "A Central Coast Morning, Jami's Way | Perfetto Caffe, Grover Beach",
    ogTitle: "A morning on the Central Coast, Jami's way",
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Guides', path: '/guides/' }, { name: "A Central Coast morning", path }],
    schema: article(site, { path, headline: "A morning on the Central Coast, Jami's way", description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <h1>A morning on the Central Coast, Jami's way</h1>
  <p class="page-lede">Jami calls herself a beach person who also loves the hills. In a 2023 interview she named the places she'd take a friend who was visiting. Here they are, with a few of our own neighbors added.</p>
</div></header>
<article class="wrap prose-page">
  <section aria-labelledby="start">
    <h2 id="start">Start at Perfetto</h2>
    <p>${esc(site.hoursSummary)} Grab a cappuccino and something from the case, or order ahead and pick it up on your way out of town. We're ${esc(site.landmark)}, so you're on the freeway in a minute either way.</p>
  </section>
  <section aria-labelledby="jami-picks">
    <h2 id="jami-picks">Jami's picks</h2>
    <dl class="places">
      <div><dt>Avila Valley Barn</dt><dd>A family farm stand in the Avila Valley, about 15 minutes north. Produce, pies and farm animals; good with kids.</dd></div>
      <div><dt>Avila Beach</dt><dd>A small beach town on San Luis Bay with a pier and a walkable waterfront, just past the barn.</dd></div>
      <div><dt>Hapi Bistro, Pismo Beach</dt><dd>One of Jami's go-to spots in Pismo, a few minutes up the road.</dd></div>
      <div><dt>AJ Spurs</dt><dd>The steakhouse on our own stretch of El Camino Real, for when the morning turns into dinner.</dd></div>
      <div><dt>Downtown San Luis Obispo</dt><dd>About 20 minutes up Highway 101. Walkable shops, creekside paths, and the Thursday night farmers market on Higuera Street.</dd></div>
    </dl>
  </section>
  <section aria-labelledby="also-close">
    <h2 id="also-close">Also close to us</h2>
    <dl class="places">
      <div><dt>The beach at the end of Grand Avenue</dt><dd>Pismo State Beach is a few minutes west of us, straight down Grand Avenue.</dd></div>
      <div><dt>Pismo Beach Monarch Butterfly Grove</dt><dd>Thousands of monarchs spend the winter in the eucalyptus here, roughly November through February.</dd></div>
      <div><dt>Oceano Dunes</dt><dd>Miles of open dunes just south of Grover Beach.</dd></div>
    </dl>
  </section>
  <aside class="guide-cta">
    <p>Coffee first.</p>
    <div class="btn-row">${orderButton(site)}<a class="btn btn-secondary" href="/visit/">Hours and directions</a></div>
  </aside>
</article>`,
  };
}
