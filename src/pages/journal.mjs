import { html, esc, money, fmtTime } from '../lib/util.mjs';
import { orderButton } from '../lib/components.mjs';

const ARTICLES = [
  {
    path: '/journal/italian-coffee/',
    name: 'How to order Italian coffee',
    blurb: 'Espresso, doppio, macchiato, cappuccino and shakerato, explained three ways: quick, everyday, or barista-level.',
  },
  {
    path: '/journal/panini-the-italian-way/',
    name: 'Panini, the Italian way',
    blurb: 'Panino or panini, pressed or not, and where the prosciutto, pecorino, grana and pesto in ours come from.',
  },
  {
    path: '/journal/highway-101-coffee-stop/',
    name: 'A Highway 101 coffee stop in Grover Beach',
    blurb: 'Road-tripping the coast or heading to the dunes? How to get in, get fed and get back on the freeway.',
  },
  {
    path: '/journal/grover-beach-morning/',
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

export function journalIndex(ctx) {
  return {
    path: '/journal/',
    title: 'Journal | Perfetto Caffe, Grover Beach',
    ogTitle: 'The Perfetto Caffe journal',
    description: 'Notes from the counter at Perfetto Caffe: ordering Italian coffee, panini the Italian way, a Highway 101 coffee stop, and a Central Coast morning.',
    bodyClass: 'journal',
    pageType: 'CollectionPage',
    crumbs: [{ name: 'Journal', path: '/journal/' }],
    body: html`
<header class="page-head"><div class="wrap">
  <p class="print-kicker">Il giornale · Notes from the counter</p><h1 class="poster-title">The journal</h1>
  <p class="page-lede">Things we explain across the counter a lot, written down, plus a few ways to spend the rest of your morning.</p>
</div></header>
<div class="wrap prose-page">
  <ul class="guide-list" role="list">
    ${ARTICLES.map((g) => html`<li><h2><a href="${g.path}">${esc(g.name)}</a></h2><p>${esc(g.blurb)}</p></li>`)}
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
  const path = '/journal/italian-coffee/';
  const description =
    'What espresso, macchiato, cappuccino and shakerato mean in Italy, how they differ from American drinks, and what to order at Perfetto Caffe in Grover Beach.';
  return {
    path,
    title: 'How to Order Italian Coffee: Espresso to Shakerato | Perfetto Caffe',
    ogTitle: 'How to order Italian coffee',
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Journal', path: '/journal/' }, { name: 'How to order Italian coffee', path }],
    schema: article(site, { path, headline: 'How to order Italian coffee', description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <p class="print-kicker"><a href="/journal/">Il giornale · Perfetto journal</a></p>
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
  const path = '/journal/grover-beach-morning/';
  const description =
    "Perfetto Caffe owner Jami Fisher's favorite Central Coast spots, from Avila Valley Barn and Avila Beach to Pismo Beach and downtown San Luis Obispo.";
  return {
    path,
    title: "A Central Coast Morning, Jami's Way | Perfetto Caffe, Grover Beach",
    ogTitle: "A morning on the Central Coast, Jami's way",
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Journal', path: '/journal/' }, { name: "A Central Coast morning", path }],
    schema: article(site, { path, headline: "A morning on the Central Coast, Jami's way", description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <p class="print-kicker"><a href="/journal/">Il giornale · Perfetto journal</a></p>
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

// Look up a menu item by id so prices in articles always match the menu.
const itemById = (menu, id) => menu.sections.flatMap((s) => s.items).find((i) => i.id === id);
const priced = (menu, id) => {
  const it = itemById(menu, id);
  return it ? `${it.name}${it.price ? ` (${money(it.price)})` : ''}` : id;
};
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const addOn = (menu, name) => money(menu.addOns.items.find(([n]) => n === name)?.[1]);

export function panini(ctx) {
  const { site, menu } = ctx;
  const path = '/journal/panini-the-italian-way/';
  const description =
    'Panino or panini? What makes a pressed sandwich Italian, and where the prosciutto, pecorino, grana, provolone and pesto in our Grover Beach panini come from.';
  return {
    path,
    title: 'Panini, the Italian Way | Perfetto Caffe, Grover Beach',
    ogTitle: 'Panini, the Italian way',
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Journal', path: '/journal/' }, { name: 'Panini, the Italian way', path }],
    schema: article(site, { path, headline: 'Panini, the Italian way', description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <p class="print-kicker"><a href="/journal/">Il giornale · Perfetto journal</a></p>
  <h1>Panini, the Italian way</h1>
  <p class="page-lede">A short field guide to the sandwiches on our menu: what the word means, how we make them, and where the ingredients come from.</p>
</div></header>
<article class="wrap prose-page">
  <section aria-labelledby="word">
    <h2 id="word">One panino, two panini</h2>
    <p>In Italian, <span lang="it">panino</span> means a small bread roll, and by extension a sandwich made with one. <span lang="it">Panini</span> is the plural. Order "a panini" in Milan and you've technically asked for "a sandwiches", which nobody will mind.</p>
    <p>An Italian bar sandwich is usually simple: two or three good ingredients on a roll, sometimes warmed on a hot press. The pressed, grill-marked sandwich Americans call a panini grew out of that habit.</p>
  </section>
  <section aria-labelledby="ours">
    <h2 id="ours">How we make ours</h2>
    <ul>
      <li><strong>Panini</strong> are pressed on sourdough, like the ${esc(priced(menu, 'cinque-terre-panini'))} or the five-cheese ${esc(priced(menu, 'roma-panini'))}.</li>
      <li><strong>Sandos</strong> go on a toasted French roll, which is closer to the roll-style panino you'd find in Italy. Try the ${esc(priced(menu, 'crudo-sando'))}.</li>
      <li><strong>Breakfast</strong> versions start with a two-egg omelette, like the ${esc(priced(menu, 'surfers-panini'))}.</li>
    </ul>
    <p>Add an egg to anything for ${addOn(menu, 'Egg')}, or swap in gluten-free bread for ${addOn(menu, 'Gluten-free bread')} more.</p>
  </section>
  <section aria-labelledby="ingredients">
    <h2 id="ingredients">Where the ingredients come from</h2>
    <dl class="glossary">
      <div><dt lang="it">Prosciutto crudo</dt><dd>Dry-cured ham, aged for months. Parma's is the best known. It's in the Crudo Sando and the Cinque Terre Panini.</dd></div>
      <div><dt lang="it">Salame</dt><dd>Cured, seasoned pork sausage, sliced thin. Every region has its own. It's in the Tuscany Panini, the Venezia Sando and the Italian Sando.</dd></div>
      <div><dt lang="it">Pecorino romano</dt><dd>A sharp, salty sheep's-milk cheese named for Rome, and one of the five cheeses in the Roma Panini.</dd></div>
      <div><dt lang="it">Grana</dt><dd>The family of hard, aged cheeses with a grainy texture, which is what <span lang="it">grana</span> means. Grana Padano and Parmigiano Reggiano are the famous ones.</dd></div>
      <div><dt lang="it">Provolone</dt><dd>A stretched-curd cheese from southern Italy, now also made in the Po Valley. It melts well under the press.</dd></div>
      <div><dt lang="it">Pesto</dt><dd>Basil, pine nuts, garlic, olive oil and hard cheese, from Genoa on the Ligurian coast. It's on the Mozzarella Sando.</dd></div>
      <div><dt lang="it">Rucola</dt><dd>Arugula: peppery, green, and on many of our sandwiches.</dd></div>
    </dl>
    <p>Most of these sandwiches are named for a place in Italy. <a href="/menu/#menu-map">See them on the map</a>.</p>
  </section>
  <aside class="guide-cta">
    <p>Hungry now?</p>
    <div class="btn-row">${orderButton(site)}<a class="btn btn-secondary" href="/menu/#panini">See the panini</a></div>
  </aside>
</article>`,
  };
}

export function highway101(ctx) {
  const { site, menu } = ctx;
  const path = '/journal/highway-101-coffee-stop/';
  const description =
    'Driving Highway 101 or heading to Pismo Beach or the Oceano Dunes? Perfetto Caffe in Grover Beach is just off the freeway, with pickup ordering and a dog patio.';
  return {
    path,
    title: 'A Highway 101 Coffee Stop in Grover Beach | Perfetto Caffe',
    ogTitle: 'A Highway 101 coffee stop in Grover Beach',
    description,
    bodyClass: 'guide',
    ogType: 'article',
    crumbs: [{ name: 'Journal', path: '/journal/' }, { name: 'A Highway 101 coffee stop', path }],
    schema: article(site, { path, headline: 'A Highway 101 coffee stop in Grover Beach', description, datePublished: '2026-12-05' }),
    body: html`
<header class="page-head"><div class="wrap">
  <p class="print-kicker"><a href="/journal/">Il giornale · Perfetto journal</a></p>
  <h1>A Highway 101 coffee stop in Grover Beach</h1>
  <p class="page-lede">For road trips up and down the coast, a morning at the dunes, or a beach day in Pismo: real espresso and a hot panino, a couple of minutes off the freeway.</p>
</div></header>
<article class="wrap prose-page">
  <section aria-labelledby="where">
    <h2 id="where">Where we are</h2>
    <p>Perfetto is ${esc(site.landmark)}, at ${esc(site.address.street)}. It's about 20 minutes south of San Luis Obispo and roughly an hour and a half north of Santa Barbara.</p>
    <p><a class="btn btn-primary" href="${esc(site.links.directions)}" rel="noopener">Get directions</a></p>
  </section>
  <section aria-labelledby="ahead">
    <h2 id="ahead">Order from the passenger seat</h2>
    <p>${esc(site.hoursSummary)} Online pickup orders run until ${fmtTime(site.orderCutoff)}, so whoever isn't driving can order on the way and skip the wait at the counter.</p>
    <p><a href="/order/">Order for pickup</a></p>
  </section>
  <section aria-labelledby="travels">
    <h2 id="travels">What travels well</h2>
    <ul>
      <li>A breakfast panino pressed on sourdough, like the ${esc(priced(menu, 'classic-panini'))}.</li>
      <li>A sando on a toasted French roll, easy to eat on the road.</li>
      <li>Croissants, scones and muffins from the case for later.</li>
      <li>An ${esc(lowerFirst(priced(menu, 'iced-shakerato')))} for the warm stretch of the drive.</li>
    </ul>
  </section>
  <section aria-labelledby="dog">
    <h2 id="dog">Stretch your legs, and the dog's</h2>
    <p>The covered patio out back is enclosed and dogs are welcome there, which makes it an easy rest stop for everyone in the car.</p>
  </section>
  <section aria-labelledby="dunes">
    <h2 id="dunes">Breakfast before the dunes or the beach</h2>
    <p>Pismo State Beach is a few minutes west of us down Grand Avenue, and the Oceano Dunes start just south of town. We open at ${fmtTime(site.hours.find((d) => !d.closed).opens)} on the days we're open, early enough to pick up breakfast on the way.</p>
    <p>From November through February, the monarch butterflies at the Pismo Beach Monarch Butterfly Grove are worth a short detour too.</p>
  </section>
  <aside class="guide-cta">
    <p>See you off the 101.</p>
    <div class="btn-row">${orderButton(site)}<a class="btn btn-secondary" href="/visit/">Hours and directions</a></div>
  </aside>
</article>`,
  };
}
