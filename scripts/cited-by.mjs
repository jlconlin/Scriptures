// Lists the talks and sermons that cite each verse of a chapter, from BYU's Scripture Citation Index (scriptures.byu.edu):
// general conference, the Journal of Discourses, and Teachings of the Prophet Joseph Smith. It finds what prophets and apostles
// said about a verse, which a word search misses (STANDARDS.md §9). The index is a finder: a quotation is read and copied from
// the talk's own page (churchofjesuschrist.org for a conference talk), and an index footnote may be the editor's link and not the
// speaker's. Teachings of the Prophet Joseph Smith holds some letters and articles the Joseph Smith Papers does not give to him:
// look the passage up there before calling it his. Answers are kept for 30 days in .cache/cited-by/.
// Usage: node scripts/cited-by.mjs <book> <chapter>              every cited verse, with its talks
//        node scripts/cited-by.mjs <book> <chapter> <verse>      the talks that cite the verse, each with the words around it
//        --fresh fetches again
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { findBook } from '../src/lib/books.mjs';
import { placeOf } from '../src/lib/canon.mjs';
import { decode } from '../src/lib/pages.mjs';
import { SCRIPT_ROOT as ROOT } from '../src/lib/ledger.mjs';

process.stdout.on('error', () => process.exit(0)); // the reader closed the pipe (| head)
const args = process.argv.slice(2);
const fresh = args.includes('--fresh');
const [slug, chapterArg, verseArg] = args.filter((a) => !a.startsWith('--'));
if (!slug || !/^\d+$/.test(chapterArg ?? '')) { console.error('Usage: node scripts/cited-by.mjs <book> <chapter> [verse] [--fresh]'); process.exit(1); }
const chapter = +chapterArg, verse = verseArg ? +verseArg : null;

// The index numbers each volume's books in canonical order from these.
const FIRST = { ot: 101, nt: 140, bofm: 205, pgp: 401 };
const book = await findBook(ROOT, slug);
const place = placeOf(String(book?.abbr ?? book?.meta?.abbr ?? ''));
if (!place) { console.error(`No place in the canon found for ${slug}.`); process.exit(1); }
const id = place.vol === 'dc-testament' ? 302 : FIRST[place.vol] + place.index;

const BASE = 'https://scriptures.byu.edu/';
const DIR = path.join(ROOT, '.cache/cited-by');
await mkdir(DIR, { recursive: true });
async function get(p) {
  const file = path.join(DIR, `${p.replace(/[^\w]+/g, '_')}.html`);
  if (!fresh && existsSync(file) && Date.now() - statSync(file).mtimeMs < 30 * 86400e3) return readFile(file, 'utf8');
  const r = await fetch(BASE + p, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${r.status} for ${BASE + p}`);
  const t = (await r.text()).replace(/&#x27;/g, "'").replace(/<!--[\s\S]*?-->/g, '');
  await writeFile(file, t);
  return t;
}
const pool = async (items, fn, size = 5) => {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
};
const text = (h) => decode(String(h).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const list = (v) => get(`citation_index/citation_ajax/Any/1830/${new Date().getFullYear()}/all/s/f/${id}/${chapter}?verses=${v}`);
const covers = (label, v) => label.split(',').some((p) => { const [a, b] = p.split('-').map((x) => parseInt(x, 10)); return v >= a && v <= (b || a); });

const page = await list('');
const labels = [...new Set([...page.matchAll(/getSci\('\d+', '\d+', '([^']+)'/g)].map((m) => m[1]))].filter((l) => !verse || covers(l, verse));
if (!labels.length) { console.log(`The index lists no talk that cites ${slug} ${chapter}${verse ? `:${verse}` : ''}.`); process.exit(0); }

const found = await pool(labels, async (label) => {
  const h = await list(label);
  const talks = new Map();
  for (const m of h.matchAll(/getTalk\('(\d+)',\s*'(\d+)'\);?">([\s\S]*?)<\/a>/g)) talks.set(m[2], { talk: m[1], mark: m[2], name: text(m[3]) });
  return { label, talks: [...talks.values()] };
});

for (const { label, talks } of found.sort((a, b) => parseInt(a.label, 10) - parseInt(b.label, 10))) {
  console.log(`\n${slug} ${chapter}:${label}  (${talks.length})`);
  if (!verse) { for (const t of talks) console.log(`  ${t.name}`); continue; }
  const shown = await pool(talks, async (t) => {
    const raw = await get(`content/talks_ajax/${t.talk}/${t.mark}`);
    // The citation's own marker carries its number; the words before it are what the speaker said.
    const at = raw.search(new RegExp(`(?:id|name)="?'?${t.mark}\\b`));
    const near = at < 0 ? '' : `${text(raw.slice(Math.max(0, at - 1400), at).replace(/^[^<]*>/, '').replace(/<[^>]*$/, '')).slice(-420)} ⟦here⟧ ${text(raw.slice(at, at + 900).replace(/^[^>]*>/, '')).slice(0, 220)}`;
    return `  ${t.name}\n      ${near || 'The place was not found; open the talk.'}`;
  });
  for (const s of shown) console.log(s);
}
