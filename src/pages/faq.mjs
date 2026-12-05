import { html, esc, fmtTime, fullAddress } from '../lib/util.mjs';

// Answers are plain text for the structured data; `more` adds an on-page link.
export function faqs(site) {
  return [
    { q: 'What are your hours?', a: `${site.hoursSummary} Hours can change around holidays, so check Instagram or call ${site.phoneDisplay} if you're unsure.`, more: ['/visit/', 'Hours and directions'] },
    { q: 'Where is Perfetto Caffe?', a: `${fullAddress(site.address)}. We're ${site.landmark}.`, more: [site.links.directions, 'Get directions'] },
    { q: 'Can I order ahead?', a: `Yes. Order online for pickup until ${fmtTime(site.orderCutoff)} on the days we're open.`, more: ['/order/', 'Order for pickup'] },
    ...(site.links.showDelivery
      ? [{ q: 'Do you deliver?', a: `Yes, through DoorDash${site.links.showUberEats ? ' and Uber Eats' : ''}. For pickup, ordering directly with us is the fastest way.`, more: [site.links.orderDelivery, 'Order delivery on DoorDash'] }]
      : []),
    { q: 'Is 8575 Perfetto Caffe the same place?', a: `Yes. 8575 Perfetto Caffe is the name Laura and Gennaro opened under in 2017. ${site.owners} took over in January 2023 and kept the name, the recipes and the Italian espresso. Same caffè, same address.`, more: ['/our-story/', 'Our story'] },
    { q: 'Are dogs allowed?', a: 'Dogs are welcome on our covered patio.' },
    { q: 'Is it a good spot for kids?', a: 'Yes. The enclosed patio has toys and books for kids and room for strollers, and the menu has hot chocolate, steamers, chocolate milk, apple juice and plenty of pastries.' },
    { q: 'What is the difference between your Italian coffee and local coffee?', a: 'We keep two espressos. The Italian espresso goes into the classic Italian drinks: espresso, doppio, macchiato, cappuccino and the Italo-Americano. A local espresso goes into lattes, mochas, caramel macchiatos, red eyes and our other café drinks.', more: ['/journal/italian-coffee/', 'How to order Italian coffee'] },
    { q: 'What is a shakerato?', a: 'An Italian summer drink: espresso shaken hard with ice until it turns cold and foamy, then strained into a glass. Ours is on the iced menu.', more: ['/journal/italian-coffee/', 'More Italian coffee terms'] },
    { q: 'Do you have vegetarian options?', a: 'Yes, including the Veggie Panini, Premium Sando, Roma Panini, Mozzarella Sando, avocado toast and the feta and spinach croissant.', more: ['/menu/', 'See the menu'] },
    { q: 'Do you have gluten-free or dairy-free options?', a: 'Gluten-free bread is available for $1.80 more, and our peanut butter cookie is gluten-free and dairy-free. We also have non-dairy milk. We are a small kitchen, so please tell us about allergies when you order.' },
    { q: 'Can I buy your coffee beans?', a: 'Yes. We sell whole beans of our Italian espresso, local espresso, decaf local espresso and house coffee.' },
    { q: 'Do you host art shows or events?', a: 'Yes. Perfetto hosts art shows for local artists and the occasional event on the patio. Artists who want to show their work can ask for Jami.', more: ['/events/', 'Art and events'] },
  ];
}

export default function faq(ctx) {
  const { site } = ctx;
  const list = faqs(site);
  return {
    path: '/faq/',
    title: 'Questions | Perfetto Caffe, Grover Beach',
    ogTitle: 'Perfetto Caffe: common questions',
    description: 'Hours, ordering ahead, dogs, kids, gluten-free and vegetarian options, coffee beans, and what changed (and what did not) when Perfetto Caffe got new owners.',
    bodyClass: 'faq',
    pageType: 'FAQPage',
    crumbs: [{ name: 'Questions', path: '/faq/' }],
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
    body: html`
<header class="page-head">
  <div class="wrap">
    <p class="print-kicker">At your service</p><h1>Good to know.</h1>
    <p class="page-lede">If yours isn't here, call <a href="tel:${site.phone}">${esc(site.phoneDisplay)}</a> during open hours.</p>
  </div>
</header>
<div class="wrap prose-page">
  <dl class="faq-list">
    ${list.map(
      (f) => html`<div class="faq-item">
        <dt>${esc(f.q)}</dt>
        <dd><p>${esc(f.a)}</p>${f.more ? html`<p><a href="${esc(f.more[0])}">${esc(f.more[1])}</a></p>` : ''}</dd>
      </div>`,
    )}
  </dl>
</div>
`,
  };
}
