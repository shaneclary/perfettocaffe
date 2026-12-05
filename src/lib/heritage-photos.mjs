import { html } from './util.mjs';

// Owner-supplied JPEGs. The storefront retains its entire original poster composition.
// Only the floral image uses a crop window.
export const storefront = () => html`<span class="heritage-portrait"><img class="heritage-photo" src="/assets/img/IMG_6582.jpeg" width="1320" height="1859" alt="Perfetto Caffe Italian Coffee House &amp; Bistro poster featuring its sign, tiled roof and vine-covered storefront in Grover Beach" loading="lazy" decoding="async"></span>`;
export const flowers = () => html`<span class="heritage-crop heritage-crop--flowers"><img class="heritage-photo" src="/assets/img/IMG_6585.jpeg" width="1320" height="1653" alt="A richly colored arrangement of red roses and cream blossoms" fetchpriority="high" decoding="async"></span>`;
