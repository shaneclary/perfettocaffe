// Perfetto Caffe static site build. Zero dependencies: `node build.mjs` writes dist/.
import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { layout } from './src/lib/layout.mjs';
import { html, esc, fullAddress, fmtTime, money } from './src/lib/util.mjs';
import home from './src/pages/home.mjs';
import menuPage from './src/pages/menu.mjs';
import story from './src/pages/story.mjs';
import visit from './src/pages/visit.mjs';
import events from './src/pages/events.mjs';
import faq, { faqs } from './src/pages/faq.mjs';
import { journalIndex, italianCoffee, panini, highway101, groverMorning } from './src/pages/journal.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');
const readJson = async (p) => JSON.parse(await readFile(join(src, p), 'utf8'));

const site = await readJson('data/site.json');
const menu = await readJson('data/menu.json');
const places = await readJson('data/places.json');
const map = await readJson('data/italy-map.json');
const eventsData = await readJson('data/events.json');
const ctx = { site, menu, places, map, events: eventsData };

if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/$/, '');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(src, 'assets'), join(out, 'assets'), { recursive: true });
await cp(join(src, 'static'), out, { recursive: true });

// site.js gets the pure helpers from logic.js injected at build time (logic.js is unit-tested on its own).
const siteJs = (await readFile(join(src, 'assets/js/site.js'), 'utf8')).replace(
  '/* @inject logic.js */',
  (await readFile(join(src, 'assets/js/logic.js'), 'utf8')).replace(/^/gm, '  ').trimEnd(),
);
await writeFile(join(out, 'assets/js/site.js'), siteJs);
await rm(join(out, 'assets/js/logic.js'));

const digest = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const assets = { cssHash: digest(await readFile(join(src, 'assets/css/site.css'))), jsHash: digest(siteJs) };

const write = async (path, content) => {
  const file = path.endsWith('/') ? join(out, path, 'index.html') : join(out, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

// ---- Pages ---------------------------------------------------------------
const pages = [home, menuPage, story, visit, events, faq, journalIndex, italianCoffee, panini, highway101, groverMorning].map((fn) => fn(ctx));
for (const page of pages) {
  if (page.title.length > 70) console.warn(`! title over 70 chars (${page.title.length}): ${page.path}`);
  if (page.description.length > 165) console.warn(`! description over 165 chars (${page.description.length}): ${page.path}`);
  await write(page.path, layout(site, page, assets));
}

// 404
await write(
  '404.html',
  layout(
    site,
    {
      path: '/404.html',
      title: 'Page not found | Perfetto Caffe',
      description: 'That page is not here. Try the menu, our hours, or the home page.',
      noindex: true,
      body: html`<section class="not-found wrap prose-page">
        <h1>That page isn't on the menu</h1>
        <p class="page-lede">The link may be old. Here's where most people are headed:</p>
        <div class="btn-row"><a class="btn btn-primary" href="/menu/">Menu</a><a class="btn btn-secondary" href="/visit/">Hours and directions</a><a class="btn btn-secondary" href="/">Home</a></div>
      </section>`,
    },
    assets,
  ),
);

// Short, permanent links for the Instagram bio, receipts and the printed QR card.
const redirect = (to, label) => `<!doctype html>
<html lang="en-US"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${esc(to)}"><title>${esc(label)} | Perfetto Caffe</title>
<link rel="canonical" href="${esc(to)}"></head>
<body><p><a href="${esc(to)}">${esc(label)}</a></p><script>location.replace(${JSON.stringify(to)})</script></body></html>
`;
await write('/order/', redirect(site.links.orderPickup, 'Order for pickup'));
await write('/review/', redirect(site.links.googleReview, 'Leave a Google review'));

// ---- Crawlers and AI assistants ------------------------------------------
const today = new Date().toISOString().slice(0, 10);
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
await write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /order/\nDisallow: /review/\n\nSitemap: ${site.url}/sitemap.xml\n`);

const openHours = site.hours.filter((d) => !d.closed);
const placeItems = places
  .map((p) => {
    const items = menu.sections.flatMap((s) => s.items).filter((i) => i.place === p.id);
    return items.length ? `- ${p.name}: ${items.map((i) => i.name).join(', ')}` : null;
  })
  .filter(Boolean);
await write(
  'llms.txt',
  `# ${site.name}

> ${site.description}

${site.positioning}

## Key facts
- Address: ${fullAddress(site.address)} (${site.landmark})
- Phone: ${site.phoneDisplay}
- Hours: ${site.hoursSummary}${site.closures.length ? ` Special closures: ${site.closures.map((c) => `${c.date} (${c.note})`).join('; ')}.` : ''}
- Order ahead for pickup: ${site.url}/order/ (online orders until ${fmtTime(site.orderCutoff)})${site.links.showDelivery ? `\n- Delivery: DoorDash (${site.links.orderDelivery})` : ''}
- Owners: ${site.owners} (since January 2023). Founded in ${site.founded} by ${site.founders}, a couple from Milan, as "8575 Perfetto Caffe".
- Two espressos: an Italian espresso for Italian drinks (espresso, macchiato, cappuccino) and a local espresso for lattes, mochas and other café drinks.
- Covered, enclosed patio; dogs welcome on the patio; toys and books for kids; art shows by local artists.
- Vegetarian options, gluten-free bread (+$1.80), a gluten-free and dairy-free cookie, non-dairy milk.
- Instagram: ${site.links.instagram}

## Menu items named for places in Italy
${placeItems.join('\n')}

## Pages
${pages.map((p) => `- [${p.title}](${site.url}${p.path}): ${p.description}`).join('\n')}

## Common questions
${faqs(site).map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`,
);

await write(
  'site.webmanifest',
  JSON.stringify(
    {
      name: site.name,
      short_name: 'Perfetto',
      start_url: '/',
      display: 'browser',
      background_color: '#fbf7ef',
      theme_color: '#283e31',
      icons: [
        { src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ),
);

const files = await readdir(out, { recursive: true });
console.log(`Built ${pages.length} pages + 404 + 2 redirects into dist/ (${files.length} files). css ${assets.cssHash} js ${assets.jsHash}`);
