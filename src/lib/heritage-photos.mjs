import { existsSync } from 'node:fs';
import { html } from './util.mjs';

// Only emit image markup when the owner-supplied asset is in the repository.
const has = file => existsSync(new URL('../assets/img/' + file, import.meta.url));
export const storefront = () => has('perfetto-storefront.webp') ? html`<img class="heritage-photo" src="/assets/img/perfetto-storefront.webp" width="1290" height="650" alt="The Perfetto Caffe sign above the tiled roof and vine-covered storefront in Grover Beach" loading="lazy" decoding="async">` : '';
export const flowers = () => has('perfetto-flowers.webp') ? html`<img class="heritage-photo" src="/assets/img/perfetto-flowers.webp" width="1320" height="708" alt="A richly colored arrangement of red roses and cream blossoms" fetchpriority="high" decoding="async">` : '';
