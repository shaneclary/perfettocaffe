// Small, dependency-free helpers shared by the layout and pages.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

// Tagged template that joins arrays and drops null/false, so pages can map() freely.
export const html = (strings, ...values) =>
  strings.reduce((out, str, i) => {
    const v = values[i - 1];
    const val = Array.isArray(v) ? v.join('') : v === null || v === undefined || v === false ? '' : v;
    return out + val + str;
  });

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DAY_SHORT = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' };

// "07:00" -> "7 AM", "13:45" -> "1:45 PM"
export function fmtTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

export const fmtRange = (d) => (d.closed ? 'Closed' : `${fmtTime(d.opens)} to ${fmtTime(d.closes)}`);

export const money = (n) => (n === null || n === undefined ? '' : `$${n.toFixed(2)}`);

export const fullAddress = (a) => `${a.street}, ${a.city}, ${a.region} ${a.postal}`;

export const telHref = (site) => `tel:${site.phone}`;

// Group consecutive days with identical hours: [{label:'Wed to Sun', range:'7 AM to 2 PM'}]
export function hoursGroups(hours) {
  const groups = [];
  for (const d of hours) {
    const range = fmtRange(d);
    const last = groups[groups.length - 1];
    if (last && last.range === range) last.days.push(d.day);
    else groups.push({ range, days: [d.day] });
  }
  return groups.map((g) => ({
    range: g.range,
    label: g.days.length === 1 ? g.days[0] : `${g.days[0]} to ${g.days[g.days.length - 1]}`,
    short: g.days.length === 1 ? DAY_SHORT[g.days[0]] : `${DAY_SHORT[g.days[0]]}–${DAY_SHORT[g.days[g.days.length - 1]]}`,
  }));
}

// "Wed–Sun, 7 AM–2 PM" from the hours table (used in meta descriptions and status fallbacks).
export const openSummary = (hours) =>
  hoursGroups(hours)
    .filter((g) => g.range !== 'Closed')
    .map((g) => `${g.short}, ${g.range.replace(' to ', '–')}`)
    .join('; ');

export const slug = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
