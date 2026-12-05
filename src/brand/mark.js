/* mark.js — the portrait in every page's nav. The ported pages keep their
   "Parvaiz" mark; this swaps it for the portrait, throwing unless it finds it
   once. */

const GILANI = '<a class="mark" href="/"><i aria-hidden="true"></i><b>Parvaiz</b></a>';
const PHOTO = '<img class="me" src="/photos/haroon-96.jpg" srcset="/photos/haroon-96.jpg 96w, /photos/haroon-144.jpg 144w" '
  + 'sizes="(max-width: 719px) 42px, 48px" width="48" height="48" alt="" decoding="async">';

export function withBrandMark(page) {
  const found = page.split(GILANI).length - 1;
  if (found !== 1) throw new Error(`mark: expected the Parvaiz mark once, found ${found}`);
  return page.replace(GILANI, `<a class="mark" href="/" aria-label="Haroon Parvaiz, home">${PHOTO}</a>`);
}
