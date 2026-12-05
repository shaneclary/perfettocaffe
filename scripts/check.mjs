// Post-build checks for dist/: internal links and #anchors resolve, one <h1> per page,
// unique titles and descriptions, every <img> has alt text, JSON-LD parses and carries
// the business NAP. Zero dependencies. Run with `npm run check` (builds first).
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist');
const site = JSON.parse(await readFile(join(dist, '../src/data/site.json'), 'utf8'));
if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/$/, '');
const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html'));
const problems = [];
const pages = {};

for (const f of files) {
  const htmlText = await readFile(join(dist, f), 'utf8');
  const url = '/' + f.replace(/index\.html$/, '').replace(/\\/g, '/');
  pages[url] = {
    html: htmlText,
    ids: new Set([...htmlText.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    redirect: /http-equiv="refresh"/.test(htmlText),
  };
}

const exists = async (p) => {
  try {
    const s = await stat(join(dist, p));
    return s.isDirectory() ? !!(await stat(join(dist, p, 'index.html'))) : true;
  } catch {
    return false;
  }
};

const titles = new Map();
const descs = new Map();
for (const [url, page] of Object.entries(pages)) {
  if (page.redirect) continue;
  const h = page.html;
  if (url === '/visit/' && (!h.includes('Accessible parking spaces') || !h.includes('restrooms'))) problems.push(`${url}: missing original accessibility details`);
  if (url === '/menu/' && !h.includes('served with greens, croutons and Italian dressing')) problems.push(`${url}: missing original salad descriptions`);
  if (url === '/events/' && (!h.includes('August 19, 2023') || h.includes('Dahlia Nitsan'))) problems.push(`${url}: historical event sourcing mismatch`);
  if (url === '/our-story/' && !h.includes('local-nonprofit-turning-recyclable-donations-into-funds-for-senior-disabled-animals')) problems.push(`${url}: missing community news source`);
  if (url === '/' || url === '/visit/') {
    if (!h.includes('src="/assets/img/IMG_6582.jpeg"') || !h.includes('class="heritage-portrait"') || h.includes('heritage-crop--storefront')) problems.push(`${url}: missing full original storefront portrait or unwanted crop`);
  }
  if (url === '/events/' && (!h.includes('src="/assets/img/IMG_6585.jpeg"') || !h.includes('heritage-crop--flowers'))) problems.push(`${url}: missing original floral photo crop`);

  if (url === '/' || url === '/visit/') {
    if (!/<iframe\b[^>]*src="https:\/\/www\.google\.com\/maps\?[^>]*loading="lazy"/.test(h)) problems.push(`${url}: missing native lazy Google map`);
    if (!h.includes('View larger map in Google Maps')) problems.push(`${url}: missing persistent map fallback`);
  }
  const canonical = h.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== site.url + url) problems.push(`${url}: canonical mismatch ${canonical}`);
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${url}: ${h1s} <h1> elements`);
  const title = h.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = h.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!url.includes('404')) {
    if (titles.has(title)) problems.push(`${url}: duplicate title with ${titles.get(title)}`);
    if (descs.has(desc)) problems.push(`${url}: duplicate description with ${descs.get(desc)}`);
    titles.set(title, url);
    descs.set(desc, url);
  }
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]+"/.test(m[0])) problems.push(`${url}: <img> without alt: ${m[0].slice(0, 80)}`);

  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    const [pathPart, hash] = raw.split('#');
    const path = (pathPart || url).split('?')[0];
    if (!(await exists(path))) {
      problems.push(`${url}: broken link ${raw}`);
      continue;
    }
    if (hash) {
      const target = pages[path.endsWith('/') ? path : path + '/'] || pages[path];
      if (target && !target.ids.has(hash)) problems.push(`${url}: missing anchor ${raw}`);
    }
  }

  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const cafe = data['@graph'].find((n) => n['@type'] === 'CafeOrCoffeeShop');
      if (!cafe) problems.push(`${url}: no CafeOrCoffeeShop in JSON-LD`);
      else {
        if (cafe.telephone !== site.phone) problems.push(`${url}: JSON-LD phone mismatch`);
        if (cafe.address.streetAddress !== site.address.street) problems.push(`${url}: JSON-LD address mismatch`);
        if (!cafe.openingHoursSpecification?.length) problems.push(`${url}: JSON-LD hours missing`);
      }
    } catch (e) {
      problems.push(`${url}: JSON-LD does not parse (${e.message})`);
    }
  }
}

// Sitemap lists every indexable page and nothing else.
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(site.url, ''));
for (const u of listed) if (!pages[u]) problems.push(`sitemap lists missing page ${u}`);
for (const [u, p] of Object.entries(pages)) if (!p.redirect && !u.includes('404') && !listed.includes(u)) problems.push(`page not in sitemap: ${u}`);

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${Object.keys(pages).length} HTML files checked: links, anchors, h1, titles, descriptions, alt text, JSON-LD, sitemap all OK`);
