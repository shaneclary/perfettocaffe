import { html, esc, fullAddress, telHref, hoursGroups } from './util.mjs';
import { logo, hoursData } from './components.mjs';

const NAV = [
  { href: '/menu/', label: 'Menu' },
  { href: '/our-story/', label: 'Our story' },
  { href: '/visit/', label: 'Visit' },
  { href: '/events/', label: 'Art and events' },
];

// The business entity. Referenced by @id from every page's graph.
export function businessSchema(site) {
  const id = `${site.url}/#cafe`;
  const open = site.hours.filter((d) => !d.closed);
  return {
    '@type': 'CafeOrCoffeeShop',
    '@id': id,
    name: site.name,
    alternateName: site.alternateNames,
    legalName: site.legalName,
    description: site.description,
    url: `${site.url}/`,
    telephone: site.phone,
    email: site.email,
    image: [`${site.url}/assets/img/og-default.jpg`, `${site.url}/assets/img/latte-heart-1440.webp`],
    logo: `${site.url}/assets/img/icon-512.png`,
    priceRange: '$$',
    servesCuisine: ['Coffee', 'Italian', 'Breakfast', 'Sandwiches', 'Bakery'],
    acceptsReservations: false,
    hasMenu: `${site.url}/menu/`,
    foundingDate: site.founded,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postal,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lon },
    hasMap: site.links.googleMaps,
    areaServed: site.areaServed.map((c) => ({ '@type': 'City', name: `${c}, CA` })),
    openingHoursSpecification: open.map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${d.day}`,
      opens: d.opens,
      closes: d.closes,
    })),
    ...(site.closures.length && {
      specialOpeningHoursSpecification: site.closures.map((c) => ({
        '@type': 'OpeningHoursSpecification',
        validFrom: c.date,
        validThrough: c.date,
        opens: '00:00',
        closes: '00:00',
      })),
    }),
    amenityFeature: site.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a.name, value: a.value })),
    potentialAction: {
      '@type': 'OrderAction',
      target: { '@type': 'EntryPoint', urlTemplate: site.links.orderPickup, actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] },
      deliveryMethod: 'https://schema.org/OnSitePickup',
    },
    sameAs: [site.links.instagram, site.links.facebook, site.links.yelp],
  };
}

function graph(site, page) {
  const pageUrl = `${site.url}${page.path}`;
  const nodes = [
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: 'en-US', publisher: { '@id': `${site.url}/#cafe` } },
    businessSchema(site),
    {
      '@type': page.pageType || 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#cafe` },
      inLanguage: 'en-US',
      ...(page.ogImage && { primaryImageOfPage: `${site.url}${page.ogImage}` }),
      ...(page.mainEntity && { mainEntity: page.mainEntity }),
    },
  ];
  if (page.crumbs) {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [{ name: 'Home', path: '/' }, ...page.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${site.url}${c.path}`,
      })),
    });
  }
  if (page.schema) nodes.push(...[].concat(page.schema));
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function layout(site, page, assets) {
  const url = `${site.url}${page.path}`;
  const og = `${site.url}${page.ogImage || '/assets/img/og-default.jpg'}`;
  const current = (href) => (page.path === href || (href !== '/' && page.path.startsWith(href)) ? ' aria-current="page"' : '');
  const openGroups = hoursGroups(site.hours).filter((g) => g.range !== 'Closed');

  return html`<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${esc(url)}">
${page.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#283e31">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="US-CA">
<meta name="geo.placename" content="${esc(site.address.city)}">
<meta name="geo.position" content="${site.geo.lat};${site.geo.lon}">
<meta name="ICBM" content="${site.geo.lat}, ${site.geo.lon}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/bodoni-moda-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${assets.cssHash}">
${page.preloadImage ? html`<link rel="preload" as="image" href="${page.preloadImage.src}" imagesrcset="${page.preloadImage.srcset}" imagesizes="${page.preloadImage.sizes}" fetchpriority="high">` : ''}
<script type="application/ld+json">${JSON.stringify(graph(site, page))}</script>
</head>
<body class="page-${page.bodyClass || 'default'}">
<a class="skip" href="#main">Skip to content</a>
${site.announcement ? html`<div class="announce" role="note"><p class="wrap">${esc(site.announcement)}</p></div>` : ''}
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/">${logo()}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
      <span class="nav-toggle-bars" aria-hidden="true"></span><span class="visually-hidden">Menu and pages</span>
    </button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul role="list">
        ${NAV.map((n) => html`<li><a href="${n.href}"${current(n.href)}>${n.label}</a></li>`)}
      </ul>
      <a class="btn btn-primary btn-small" href="/order/">Order pickup</a>
    </nav>
  </div>
</header>
<main id="main">
${page.body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-cafe">
      <p class="footer-name">${esc(site.name)}</p>
      <p class="footer-tag">${esc(site.promise)}</p>
      <address>
        <a href="${esc(site.links.directions)}" rel="noopener">${esc(site.address.street)}<br>${esc(site.address.city)}, ${esc(site.address.region)} ${esc(site.address.postal)}</a><br>
        <a href="${telHref(site)}">${esc(site.phoneDisplay)}</a>
      </address>
      <p>${openGroups.map((g) => html`${esc(g.label)}, ${esc(g.range)}`).join('<br>')}<br>Closed ${esc(site.hours.filter((d) => d.closed).map((d) => d.day).join(' and '))}</p>
    </div>
    <nav class="footer-links" aria-label="Footer">
      <ul role="list">
        <li><a href="/menu/">Menu</a></li>
        <li><a href="/our-story/">Our story</a></li>
        <li><a href="/visit/">Hours and directions</a></li>
        <li><a href="/events/">Art and events</a></li>
        <li><a href="/journal/">Journal</a></li>
        <li><a href="/faq/">Questions</a></li>
      </ul>
    </nav>
    <div class="footer-social">
      <ul role="list">
        <li><a href="/order/">Order for pickup</a></li>
        <li><a href="${esc(site.links.instagram)}" rel="noopener">Instagram ${esc(site.links.instagramHandle)}</a></li>
        <li><a href="${esc(site.links.facebook)}" rel="noopener">Facebook</a></li>
        <li><a href="${esc(site.links.yelp)}" rel="noopener">Yelp</a></li>
        <li><a href="/review/">Review us on Google</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-fine">
    <p>© ${new Date().getFullYear()} ${esc(site.legalName)}. Formerly 8575 Perfetto Caffe.</p>
    <p>Display type is Bodoni Moda, a revival of the type Giambattista Bodoni cut in Parma, the same town behind our Crudo Sando.</p>
  </div>
</footer>
<nav class="mobile-actions" aria-label="Quick actions">
  <a href="/menu/">Menu</a>
  <a class="order-action" href="/order/">Order pickup</a>
  <a href="/visit/">Visit</a>
</nav>
${hoursData(site)}
<script src="/assets/js/site.js?v=${assets.jsHash}" defer></script>
${site.vercelAnalytics ? '<script defer src="/_vercel/insights/script.js"></script>' : ''}
</body>
</html>
`;
}
