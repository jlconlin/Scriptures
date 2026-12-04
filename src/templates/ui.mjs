// Shared presentation components. Page content and book metadata stay with their existing sources.
import { esc } from '../lib/markdown.mjs';
import { bookAliases } from '../lib/refs.mjs';
import { VOLUMES } from '../lib/canon.mjs';
import { KINDS, LIBRARY, VOLUMES_WITH_GUIDES, sectionTitle } from '../site.mjs';
import { icon } from './layout.mjs';

export function sectionNav(items, after = '') {
  const links = items.filter(Boolean);
  if (!links.length) return '';
  // “Outline” names the bar so a reader knows what the line is (author, 2026-10-16). The inner box is nothing to
  // the bar (display: contents); on a wide screen it is the list that sits beside the text (site.css, “side outline”).
  return `<nav class="section-nav" aria-label="Outline of this page"><div class="section-nav-in"><span class="section-nav-label">Outline</span>${links.map(([id, label]) => `<a href="#${esc(id)}">${esc(label)}</a>`).join('')}${after}</div></nav>`;
}

// The same bar for a page whose sections are the <h2 id="…"> headings of rendered Markdown (guides, About).
// Labels are the headings' own text with any markup stripped, cut at a colon (“The first song: the gentle servant”
// is “The first song”) so the bar stays short (author, 2026-10-16); a heading without an id is left out.
export function headingNav(html, extra = []) {
  const items = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').split(':')[0].trim()]);
  return sectionNav([...items, ...extra]);
}

// Two labelled groups, so a reader can tell the filters from the view settings without hovering (iPad has no hover):
// “Notes” holds one chip per kind and a button that hides or shows them all; “View” holds the page's display settings.
export function readingTools(kinds, counts, { plain = true } = {}) {
  return `<div class="reader-bar" id="reading" role="toolbar" aria-label="Reading tools">
  <div class="tool-group" role="group" aria-labelledby="tools-notes"><span class="group-label" id="tools-notes">Notes</span>
    <div class="legend">${kinds.map((k) => `<button type="button" class="kind-chip k-${k} filter" aria-pressed="true" data-kind="${k}" title="${esc(KINDS[k].blurb)}">${icon(k)}${esc(KINDS[k].short)} <span class="count">${counts[k]}</span></button>`).join('')}<button type="button" class="tool tool-quiet" data-action="notes-reset"><span>Hide all</span></button></div>
  </div>
  <div class="tool-group" role="group" aria-labelledby="tools-view"><span class="group-label" id="tools-view">View</span>
    <div class="reader-actions">
    ${plain ? `<button type="button" class="tool" data-action="toggle-plain" aria-pressed="true" title="Show or hide the ${esc(sectionTitle('plain'))} summaries">${icon('check')}<span>Plain words</span></button>` : ''}
    <button type="button" class="tool" data-action="related" aria-pressed="false" title="Show every note as a card beside the text">${icon('check')}<span>Related</span></button>
    <button type="button" class="tool" data-action="font" title="Text size"><span class="aa" aria-hidden="true">Aa</span><span>Text size</span></button>
    </div>
  </div></div>`;
}

export function noteSources(sources) {
  return sources.length ? `<details class="note-sources"><summary>${esc(sectionTitle('cited'))}</summary><div>${sources.join(' ')}</div></details>` : '';
}

export function noteDialog() {
  return `<dialog class="note-dialog" aria-labelledby="expanded-note-title"><div class="note-dialog-bar"><span>Expanded note</span><button type="button" class="tool" data-dialog-close>Return to passage</button></div><div class="note-dialog-verse"></div><div class="note-dialog-content"></div></dialog>`;
}

export function searchScope() {
  const volumes = VOLUMES.map((v) => ({ name: v.name, key: v.key, slug: v.slug, hasGuides: VOLUMES_WITH_GUIDES.has(v.key), books: LIBRARY.filter((b) => b.vol === v.key).sort((a, b) => a.index - b.index).map((b) => ({ slug: b.slug, name: b.name, aliases: bookAliases(b.abbr), total: b.total })) }));
  return `<details class="search-scope" data-library="${esc(JSON.stringify(volumes))}" data-kinds="${esc(JSON.stringify(Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, { label: v.label, icon: icon(k) }]))))}"><summary>${icon('book')}<span class="scope-label">All scriptures</span>${icon('chevron')}</summary><div class="scope-panel"><div class="scope-column"><h2>Volume</h2><div class="scope-volumes"></div></div><div class="scope-column"><h2 class="scope-books-heading">Book</h2><div class="scope-books"></div></div><div class="scope-footer"><button type="button" class="scope-clear">Clear filter</button><button type="button" class="tool scope-done">Done</button></div></div></details>`;
}
