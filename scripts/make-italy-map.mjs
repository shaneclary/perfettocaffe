// Generates src/data/italy-map.json: the Italy outline (plus faint neighbours)
// and the projected position of every menu pin in src/data/places.json.
//
// This is a one-off dev tool. The site build does NOT need it; the output is committed.
// Re-run only if you add a place to places.json:
//   npm i --no-save d3-geo topojson-client world-atlas
//   node scripts/make-italy-map.mjs
// (or point TOOLS_DIR at a folder whose node_modules already has those three packages)

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const toolsBase = process.env.TOOLS_DIR ? pathToFileURL(process.env.TOOLS_DIR.replace(/\/?$/, '/')) : null;
const load = (pkg, entry) => (toolsBase ? import(new URL(`node_modules/${pkg}/${entry}`, toolsBase).href) : import(pkg));
const pkgFile = (pkg, file) =>
  toolsBase ? new URL(`node_modules/${pkg}/${file}`, toolsBase) : join(root, 'node_modules', pkg, file);

const d3 = await load('d3-geo', 'dist/d3-geo.mjs');
const topo = await load('topojson-client', 'src/index.js');
const world = JSON.parse(await readFile(pkgFile('world-atlas', 'countries-50m.json'), 'utf8'));
const places = JSON.parse(await readFile(join(root, 'src/data/places.json'), 'utf8'));

const W = 600;
const H = 700;
const countries = topo.feature(world, world.objects.countries).features;
const italy = countries.find((f) => f.id === '380');
const neighbourIds = new Set(['250', '756', '040', '705', '191', '070', '499', '008', '276', '438', '492', '674', '336', '470', '788', '012', '434']);
const neighbours = countries.filter((f) => neighbourIds.has(f.id));

// Lambert conformal conic tuned for Italy: straight-ish meridians, true shapes.
const projection = d3.geoConicConformal().parallels([38, 46]).rotate([-12.5, 0]).fitExtent([[34, 18], [W - 34, H - 18]], italy);
projection.clipExtent([[-4, -4], [W + 4, H + 4]]); // drop neighbour geometry outside the frame
const path = d3.geoPath(projection).digits(1);

const pins = places.map((p) => {
  const [x, y] = projection([p.lon, p.lat]);
  return { id: p.id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
});

// Sea labels, positioned by coordinates so they always land on water.
const seas = [{ text: 'Mare Adriatico', lat: 43.1, lon: 15.2 }].map((l) => {
  const [x, y] = projection([l.lon, l.lat]);
  return { text: l.text, x: Math.round(x), y: Math.round(y) };
});

// Great-circle distance Milan -> Grover Beach, for the story copy.
const km = Math.round(d3.geoDistance([9.19, 45.464], [-120.6083, 35.1295]) * 6371);

await writeFile(
  join(root, 'src/data/italy-map.json'),
  JSON.stringify({ width: W, height: H, italy: path(italy), neighbours: neighbours.map((f) => path(f)).filter(Boolean), pins, seas, milanToGroverKm: km }, null, 0),
);
console.log(`italy-map.json written: ${pins.length} pins, Milan to Grover Beach ≈ ${km} km`);
