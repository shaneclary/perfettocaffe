// Responsive <picture> markup from the files in src/assets/img.
// Naming convention: <name>-<width>.webp. Width/height come from a tiny header read,
// so every image gets real dimensions (no layout shift) without an image library.

import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { html, esc } from './util.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../assets/img');

// Minimal WebP (VP8 / VP8L / VP8X) dimension reader.
function webpSize(buf) {
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') {
    const b = buf.readUInt32LE(21);
    return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  throw new Error('Unknown WebP chunk ' + chunk);
}

const variants = {};
for (const f of readdirSync(dir)) {
  const m = f.match(/^(.+)-(\d+)\.webp$/);
  if (!m) continue;
  const { w, h } = webpSize(readFileSync(join(dir, f)));
  (variants[m[1]] ||= []).push({ file: `/assets/img/${f}`, w, h });
}
for (const v of Object.values(variants)) v.sort((a, b) => a.w - b.w);

function pick(name) {
  const v = variants[name];
  if (!v) throw new Error(`No image variants for "${name}"`);
  const largest = v[v.length - 1];
  const fallback = v.find((x) => x.w >= 960) || largest;
  const srcset = v.map((x) => `${x.file} ${x.w}w`).join(', ');
  return { largest, fallback, srcset };
}

// <img> with srcset, real dimensions, lazy unless eager.
export function picture(name, { alt, sizes = '100vw', eager = false, cls = '' }) {
  const { largest, fallback, srcset } = pick(name);
  return html`<img class="${cls}" src="${fallback.file}" srcset="${srcset}" sizes="${sizes}" width="${largest.w}" height="${largest.h}" alt="${esc(alt)}"${
    eager ? ' fetchpriority="high"' : ' loading="lazy"'
  } decoding="async">`;
}

// For <link rel="preload"> of the LCP image.
export function preloadFor(name, sizes) {
  const { fallback, srcset } = pick(name);
  return { src: fallback.file, srcset, sizes };
}

export const imageNames = () => Object.keys(variants);
