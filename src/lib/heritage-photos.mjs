import { html } from './util.mjs';

// Owner-supplied JPEGs. The crop windows omit screenshot chrome and old title lettering;
// the original pixels remain unchanged. Width/height describe the full source.
export const storefront = () => html`<span class="heritage-crop heritage-crop--storefront"><img class="heritage-photo" src="/assets/img/IMG_6582.jpeg" width="1320" height="1859" alt="The Perfetto Caffe sign above the tiled roof and vine-covered storefront in Grover Beach" loading="lazy" decoding="async"></span>`;
export const flowers = () => html`<span class="heritage-crop heritage-crop--flowers"><img class="heritage-photo" src="/assets/img/IMG_6585.jpeg" width="1320" height="1653" alt="A richly colored arrangement of red roses and cream blossoms" fetchpriority="high" decoding="async"></span>`;
