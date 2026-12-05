import { html, esc } from '../lib/util.mjs';
import { seal, reviewNudge } from '../lib/components.mjs';
import { picture } from '../lib/images.mjs';

export default function story(ctx) {
  const { site, map } = ctx;
  const miles = Math.round((map.milanToGroverKm * 0.621371) / 100) * 100;

  return {
    path: '/our-story/',
    title: 'Our Story | Perfetto Caffe, Grover Beach since 2017',
    ogTitle: 'The story of Perfetto Caffe',
    description:
      'A couple from Milan opened 8575 Perfetto Caffe in Grover Beach in 2017. In 2023 Jami and Brian Fisher took over and kept the name, recipes and Italian espresso.',
    bodyClass: 'story',
    pageType: 'AboutPage',
    crumbs: [{ name: 'Our story', path: '/our-story/' }],
    body: html`
<header class="page-head">
  <div class="wrap page-head-grid">
    <div>
      <p class="print-kicker">La nostra storia · Since 2017</p><h1>Two couples,<br><em>one caffè.</em></h1>
      <p class="page-lede">Perfetto started as a little piece of Milan on El Camino Real. Six years later it changed hands, and almost nothing else changed with it.</p>
    </div>
    ${seal('story-seal')}
  </div>
</header>

<article class="prose-page wrap">
  <section class="chapter" aria-labelledby="ch1">
    <p class="year">2017</p>
    <h2 id="ch1">A Milanese bar, ${miles.toLocaleString('en-US')} miles from Milan</h2>
    <p>In the spring of 2017, Laura and Gennaro, a couple from Milan, opened 8575 Perfetto Caffe in a small space at ${esc(site.address.street.split(',')[0])}. <span lang="it">Perfetto</span> means perfect, and they set the bar accordingly: everything made the traditional way, from the espresso and cappuccino to the sweet and savory things in the case and the panini at lunch.</p>
    <p>Grover Beach noticed fast. Within a couple of months, visitors were writing that it was the most authentic Italian café they'd found on this side of the Atlantic, and before long a local talk radio show was sending people their way.</p>
    <p>The 85 and 75 in the seal came with that original name.</p>
  </section>

  <figure class="chapter-figure">
    ${picture('charcoal-mocha', { alt: 'A charcoal mocha in a Perfetto Caffe cup sleeve, by the front window', sizes: '(min-width: 960px) 520px, 100vw' })}
    <figcaption>A charcoal mocha in a Perfetto cup sleeve.</figcaption>
  </figure>

  <section class="chapter" aria-labelledby="ch2">
    <p class="year">2023</p>
    <h2 id="ch2">Jami and Brian take the keys</h2>
    <p>Jami Fisher has worked in restaurants most of her life. It was at the Honeymoon Cafe in Pismo Beach that she fell for the three things that still run her days: coffee, art and conversation.</p>
    <p>She later earned her contractor's license and spent about fifteen years working alongside her husband, Brian, at their company, Pinnacle Painting. When it was time for something new, they went looking for Jami's old dream of a coffee shop, and they found Perfetto.</p>
    <p>On January 6, 2023, Jami and Brian became the owners. They kept the name, the ingredients and the Italian espresso that Laura and Gennaro built the place on, then added a few things of their own: scones, biscotti and homemade soup.</p>
  </section>

  <section class="chapter" aria-labelledby="ch3">
    <p class="year">Today</p>
    <h2 id="ch3">Coffee, art and conversation</h2>
    <p>Jami makes art herself, with stencils, charcoal and refinished furniture, and the caffè doubles as a small gallery: Perfetto hosts art shows for local artists, and the covered patio out back makes room for regulars, kids and dogs.</p>
    <p>If you want to know where she goes when she isn't behind the counter, she shared her favorites: <a href="/journal/grover-beach-morning/">a morning on the Central Coast, Jami's way</a>.</p>
  </section>

  <aside class="press" aria-labelledby="press-h">
    <h2 id="press-h">Perfetto in the news</h2>
    <ul role="list">
      <li><a href="https://www.ksby.com/grover-beach/business-owners-hope-new-grover-beach-hotel-will-boost-business-in-area" rel="noopener">KSBY: Business owners hope new Grover Beach hotel will boost business in area</a> (2024)</li>
      <li><a href="https://shoutoutla.com/meet-jami-fisher-owner-of-perfetto-caffe/" rel="noopener">Shoutout LA: Meet Jami Fisher, owner of Perfetto Caffe</a> (2023)</li>
      <li><a href="https://myemail.constantcontact.com/Grover-Gazette--Showing-some-L--VE-for-our-community-.html?soid=1134318082357&amp;aid=zuogj_ZdX7Q" rel="noopener">City of Grover Beach, Grover Gazette: local business highlight</a> (February 2023)</li>
    </ul>
  </aside>
</article>
${reviewNudge(site)}
`,
  };
}
