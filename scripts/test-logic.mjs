// Unit tests for src/assets/js/logic.js (the pure helpers injected into site.js).
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../src/assets/js/logic.js', import.meta.url), 'utf8');
const { computeOpenStatus, matchesMenuItem, rankMenuItem } = vm.runInNewContext(`${code}\n({ computeOpenStatus, matchesMenuItem, rankMenuItem })`, { Intl, Date, Map, Object, String });

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'));
const data = (closures = []) => ({ tz: 'America/Los_Angeles', hours: site.hours, closures });
// Results come from a vm sandbox; copy into this realm so deepEqual compares values, not prototypes.
const at = (iso, closures) => ({ ...computeOpenStatus(data(closures), new Date(iso)) });

// Fixed schedule for these tests: closed Mon–Tue, open Wed–Sun 7 AM–2 PM.
test('the schedule under test is the one in site.json', () => {
  assert.deepEqual(site.hours.filter((d) => d.closed).map((d) => d.day), ['Monday', 'Tuesday']);
  assert.ok(site.hours.filter((d) => !d.closed).every((d) => d.opens === '07:00' && d.closes === '14:00'));
});

test('open during hours', () => {
  assert.deepEqual(at('2026-12-09T10:00:00-08:00'), { state: 'open', text: 'Open now until 2 PM', day: 'Wednesday' });
});

test('last minute before close is still open; closing minute is closed', () => {
  assert.equal(at('2026-12-09T13:59:00-08:00').state, 'open');
  assert.equal(at('2026-12-09T14:00:00-08:00').text, 'Closed now. Opens tomorrow at 7 AM');
});

test('before opening on an open day', () => {
  assert.equal(at('2026-12-09T06:30:00-08:00').text, 'Closed now. Opens today at 7 AM');
});

test('after Sunday close, next opening is Wednesday', () => {
  assert.equal(at('2026-12-13T15:00:00-08:00').text, 'Closed now. Opens Wednesday at 7 AM');
});

test('Tuesday afternoon says tomorrow', () => {
  assert.equal(at('2026-12-08T15:00:00-08:00').text, 'Closed now. Opens tomorrow at 7 AM');
});

test('summer time (PDT) uses Pacific wall-clock time', () => {
  assert.deepEqual(at('2026-07-10T13:59:00-07:00'), { state: 'open', text: 'Open now until 2 PM', day: 'Friday' });
});

test('night before spring-forward still finds Sunday (adding 24h would skip it)', () => {
  // Sat 2027-03-13 23:30 PST. 24 hours later is Mon 00:30 PDT, so naive "+24h" math skips Sunday.
  assert.equal(at('2027-03-13T23:30:00-08:00').text, 'Closed now. Opens tomorrow at 7 AM');
});

test('night before fall-back still finds Sunday', () => {
  assert.equal(at('2027-11-06T23:30:00-07:00').text, 'Closed now. Opens tomorrow at 7 AM');
});

test('one-off closure today shows its note and the next opening', () => {
  const r = at('2026-12-09T10:00:00-08:00', [{ date: '2026-12-09', note: 'Closed for a private event' }]);
  assert.equal(r.state, 'closed');
  assert.equal(r.text, 'Closed for a private event. Closed now. Opens tomorrow at 7 AM');
});

test('closure the day after shifts "tomorrow" to the next open day', () => {
  assert.equal(at('2026-12-08T15:00:00-08:00', [{ date: '2026-12-09', note: 'x' }]).text, 'Closed now. Opens Thursday at 7 AM');
});

test('reopening more than a week out uses the date, not a weekday', () => {
  const closures = [];
  for (let d = 9; d <= 20; d++) closures.push({ date: `2026-12-${String(d).padStart(2, '0')}`, note: 'Holiday break' });
  assert.equal(at('2026-12-08T15:00:00-08:00', closures).text, 'Closed now. Opens 2026-12-23 at 7 AM');
});

test('no opening within 21 days falls back to a generic message', () => {
  const closures = [];
  for (let d = 1; d <= 31; d++) closures.push({ date: `2027-01-${String(d).padStart(2, '0')}`, note: 'x' });
  assert.match(at('2026-12-31T15:00:00-08:00', closures).text, /^Closed now\. Check our hours/);
});

// ---- Menu search -----------------------------------------------------------
test('search ignores accents and case', () => {
  assert.ok(matchesMenuItem({ text: 'Café au lait' }, 'CAFE'));
});

test('every word must match', () => {
  assert.ok(matchesMenuItem({ text: 'Iced white mocha' }, 'iced mocha'));
  assert.ok(!matchesMenuItem({ text: 'Iced latte' }, 'iced mocha'));
});

test('empty search matches everything', () => {
  assert.ok(matchesMenuItem({ text: 'Anything' }, '   '));
});

test('vegetarian filter needs the v tag', () => {
  assert.ok(matchesMenuItem({ text: 'Veggie Panini', tags: ['v'] }, '', true));
  assert.ok(!matchesMenuItem({ text: 'Classic Panini', tags: [''] }, '', true));
});

test('ranked search favors exact names over category matches', () => {
  assert.ok(rankMenuItem({name:'Espresso'},'espresso') > rankMenuItem({name:'Latte',category:'Espresso drinks'},'espresso'));
});
test('ingredient matching avoids substring false positives', () => {
  assert.equal(rankMenuItem({name:'Chamomile'},'ham'),-1);
  assert.ok(rankMenuItem({name:'Sando',description:'Ham and cheese'},'ham')>0);
});
test('synonyms, multiword queries, and vegetarian tags', () => {
  assert.ok(rankMenuItem({name:'Italian Sando',description:'Mozzarella'},'sandwich mozzarella')>0);
  assert.equal(rankMenuItem({name:'Italian Sando'},'sandwich',true),-1);
  assert.ok(rankMenuItem({name:'Veggie Panini',tags:['v']},'panini',true)>0);
});
