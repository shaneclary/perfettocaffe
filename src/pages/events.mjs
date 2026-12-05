import { flowers } from '../lib/heritage-photos.mjs';
import { html, esc } from '../lib/util.mjs';

const fmtDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

// UTC offset for a date in Pacific time ("-07:00" in summer, "-08:00" in winter).
function laOffset(iso) {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', timeZoneName: 'shortOffset' })
    .formatToParts(new Date(`${iso}T12:00:00Z`))
    .find((p) => p.type === 'timeZoneName').value; // e.g. "GMT-7"
  const h = Number(name.replace('GMT', '')) || 0;
  return `${h < 0 ? '-' : '+'}${String(Math.abs(h)).padStart(2, '0')}:00`;
}

function eventSchema(site, e) {
  const off = laOffset(e.date);
  return {
    '@type': 'Event',
    name: e.title,
    description: e.description,
    startDate: `${e.date}T${e.start}:00${off}`,
    endDate: `${e.date}T${e.end}:00${off}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: e.free !== false,
    location: { '@id': `${site.url}/#cafe` },
    organizer: { '@id': `${site.url}/#cafe` },
    ...(e.performer && { performer: { '@type': 'Person', name: e.performer } }),
  };
}

export default function events(ctx) {
  const { site, events } = ctx;
  const flowerPhoto = flowers();
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: site.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  const upcoming = events.upcoming.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  return {
    path: '/events/',
    title: 'Art Shows and Events | Perfetto Caffe, Grover Beach',
    ogTitle: 'Art and events at Perfetto Caffe',
    description:
      'Art shows by local artists and small events at Perfetto Caffe in Grover Beach. See what is coming up, or find out how to show your work on our walls.',
    bodyClass: 'events',
    crumbs: [{ name: 'Art and events', path: '/events/' }],
    schema: upcoming.map((e) => eventSchema(site, e)),
    body: html`
<header class="page-head events-poster${flowerPhoto ? ' events-with-photo' : ''}">
  <div class="wrap">
    ${flowerPhoto ? html`<figure class="heritage-frame floral-frame">${flowerPhoto}</figure>` : ''}
    <p class="print-kicker">Perfetto Caffe &amp; Bistro · Grover Beach</p>
    <h1 class="poster-title">Art &amp; events</h1><p class="print-subtitle" lang="it">Arte, caffè e compagnia</p>
    <p class="page-lede">Perfetto is part caffè, part small gallery. Local artists show work here, and every so often the shop hosts something a little unexpected, like a morning of coffee and belly dance with Dahlia Nitsan.</p>
  </div>
</header>
<div class="wrap prose-page">
  <section aria-labelledby="upcoming-h">
    <h2 id="upcoming-h">Coming up</h2>
    ${
      upcoming.length
        ? html`<ul class="event-list" role="list">${upcoming.map(
            (e) => html`<li class="event">
              <p class="event-date"><time datetime="${e.date}">${fmtDate(e.date)}</time>, ${esc(e.timeLabel)}</p>
              <h3>${esc(e.title)}</h3>
              <p>${esc(e.description)}</p>
            </li>`,
          )}</ul>`
        : html`<p class="empty">Nothing is on the calendar yet. Follow <a href="${esc(site.links.instagram)}" rel="noopener">${esc(site.links.instagramHandle)}</a> on Instagram to hear about the next art show first.</p>`
    }
  </section>
  <section class="patio-invitation" aria-labelledby="gather-h"><p class="print-kicker">The garden patio</p><h2 id="gather-h">A place to gather.</h2><p>Call us to ask about reserving the patio for your next gathering.</p><p><a class="btn btn-primary" href="tel:${site.phone}">Call ${esc(site.phoneDisplay)}</a></p></section>
  <section aria-labelledby="artists-h">
    <h2 id="artists-h">Show your work at Perfetto</h2>
    <p>If you're a Central Coast artist looking for walls, we'd like to see what you make. Stop by and ask for Jami, call <a href="tel:${site.phone}">${esc(site.phoneDisplay)}</a>, or send a message on <a href="${esc(site.links.instagram)}" rel="noopener">Instagram</a> with a few photos of your work.</p>
  </section>
</div>
`,
  };
}
