/* navname.js — his name, and its place in the home page's nav (2026-10-03).

   This writes the two name presentations used by the CSS motion: the hero
   heading and the nav copy. Every pattern must match once. */

const H1 = '<h1><span>Haroon</span> <span>Parvaiz</span></h1>';
const MARK = /(<a class="mark" href="\/" aria-label="[^"]*">[\s\S]*?)(<\/a>)/;
const EYEBROW = /<p class="eyebrow">[^<]*<\/p>/g;

export function withNavName(page) {
  if (page.split(H1).length !== 2) throw new Error('navname: expected the hero\'s name once');
  page = page.replace(H1, '<h1><span><b class="hn hn1">Haroon</b></span> <span><b class="hn hn2">Parvaiz</b></span></h1>');
  if ((page.match(EYEBROW) || []).length !== 1) throw new Error('navname: expected the hero\'s eyebrow once');
  page = page.replace(EYEBROW, '<div class="eb">$&</div>');
  if (!MARK.test(page)) throw new Error('navname: no mark in the nav');
  return page.replace(MARK, '$1<span class="navname" aria-hidden="true">Haroon Parvaiz</span>$2');
}
