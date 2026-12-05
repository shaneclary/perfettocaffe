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
      'A couple from Milan opened 8575 Perfetto Caffe in Grover Beach in 2017. A new chapter began in 2023 under Jami Fisher.',
    bodyClass: 'story',
    pageType: 'AboutPage',
    crumbs: [{ name: 'Our story', path: '/our-story/' }],
    body: html`
<header class="page-head">
  <div class="wrap page-head-grid">
    <div>
      <p class="print-kicker">La nostra storia · Since 2017</p><h1>Two couples,<br><em>one caffè.</em></h1>
      <p class="page-lede">Perfetto started as a little piece of Milan on El Camino Real. A new chapter began in 2023, with Italian coffee still at the heart of the café.</p>
    </div>
    ${seal('story-seal')}
  </div>
</header>

<article class="prose-page wrap">
  <section class="chapter" aria-labelledby="ch1">
    <p class="year">2017</p>
    <h2 id="ch1">A Milanese bar, ${miles.toLocaleString('en-US')} miles from Milan</h2>
    <p>In 2017, Laura and Gennaro, a couple from Milan, opened 8575 Perfetto Caffe in a small space at ${esc(site.address.street.split(',')[0])}. <span lang="it">Perfetto</span> means perfect in Italian. The café brought Italian espresso and panini to Grover Beach.</p>
    <p>Early customer accounts describe the café's Italian roots. A <a href="https://www.tripadvisor.com/Restaurant_Review-g32461-d12531409-Reviews-8575_Perfetto_Caffe-Grover_Beach_San_Luis_Obispo_County_California.html" rel="noopener">collection of historical reviews</a> documents the original business.</p>
    
  </section>

  <figure class="chapter-figure">
    ${picture('charcoal-mocha', { alt: 'A charcoal mocha in a Perfetto Caffe cup sleeve, by the front window', sizes: '(min-width: 960px) 520px, 100vw' })}
    <figcaption>A charcoal mocha in a Perfetto cup sleeve.</figcaption>
  </figure>

  <section class="chapter" aria-labelledby="ch2">
    <p class="year">2023</p>
    <h2 id="ch2">A new chapter with Jami</h2>
    <p>Jami Fisher became the face of a new chapter at Perfetto in 2023. In a 2024 <a href="https://www.ksby.com/grover-beach/business-owners-hope-new-grover-beach-hotel-will-boost-business-in-area" rel="noopener">KSBY report</a>, she discussed the importance of visitors to the business.</p>
    <p>Italian coffee remains central to the menu, alongside pressed panini, sandos and pastries.</p>
  </section>

  <section class="chapter" aria-labelledby="ch3">
    <p class="year">Today</p>
    <h2 id="ch3">Coffee, art and conversation</h2>
    <p>Perfetto has been a setting for local art as well as coffee. <a href="https://community.newtimesslo.com/sanluisobispo/perfetto-cafe/Location?oid=14145064" rel="noopener">New Times</a> lists a patio art show held on August 19, 2023.</p>
    <p>In June 2025, <a href="https://www.ksby.com/grover-beach/local-nonprofit-turning-recyclable-donations-into-funds-for-senior-disabled-animals" rel="noopener">KSBY reported</a> that Perfetto served as a collection point for recyclable donations supporting Care for Senior and Disabled Animals, a nonprofit helping people with veterinary expenses.</p>
    <p>Make a morning of your visit with our <a href="/journal/grover-beach-morning/">Central Coast guide</a>.</p>
  </section>

  <aside class="press" aria-labelledby="press-h">
    <h2 id="press-h">Perfetto in the news</h2>
    <ul role="list">
      <li><a href="https://www.ksby.com/grover-beach/business-owners-hope-new-grover-beach-hotel-will-boost-business-in-area" rel="noopener">KSBY: Business owners hope new Grover Beach hotel will boost business in area</a> (2024)</li>
      <li><a href="https://www.ksby.com/grover-beach/local-nonprofit-turning-recyclable-donations-into-funds-for-senior-disabled-animals" rel="noopener">KSBY: Recycling donations supporting senior and disabled animals</a> (2025)</li>
      <li><a href="https://community.newtimesslo.com/sanluisobispo/perfetto-cafe/Location?oid=14145064" rel="noopener">New Times: Art Show on the Patio</a> (2023)</li>
    </ul>
  </aside>
</article>
${reviewNudge(site)}
`,
  };
}
