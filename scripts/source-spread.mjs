// Shows which outside works a book leans on, so that a book resting on one or two of them is seen while it is being written
// (STANDARDS.md §4 rule 11). A commentary is an ordinary source; what this looks for is too few of them (author, 2026-12-29:
// “Using the commentaries is appropriate,” but not “only a small handful of commentaries instead of a variety of sources”).
// It prints each outside work with the number of parts of a chapter (a note, `setting`, `thread`, `christ`, a section's plain
// words) that cite it, most cited first; then the parts whose only outside source is one commentary. It never fails, and no
// number in it is a target: a small book has fewer studies to draw on (author, 2026-12-29), so name its neighbours with --with
// and they are read as one. A commentary is any address under biblehub.com/commentaries/ and any entry in content/sources.yaml
// or a chapter's proposed file marked "verseByVerse": true; check-sources.mjs asks for the mark when an entry is proposed.
// The volumes of one series (egt-1-timothy, egt-titus) are counted as one work. Scripture, the JST, the Greek and Hebrew
// texts and lexicons, and the Bible Dictionary are not counted as outside sources.
// Usage: node scripts/source-spread.mjs <book> [chapter ...] [--with <book>,<book>] [--quiet]
//   --with adds whole books to the count (the chapters named apply to the first book only)
//   --quiet leaves out the list of parts that rest on one commentary
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { SCRIPT_ROOT as ROOT, pad, readProposed } from '../src/lib/ledger.mjs';

const VERSE_BY_VERSE_URL = /biblehub\.com\/commentaries\//;
const isVerseByVerse = (entry, url) => Boolean(entry?.verseByVerse) || VERSE_BY_VERSE_URL.test(String(url ?? '')) || VERSE_BY_VERSE_URL.test(String(entry?.url ?? ''));
// Not outside sources: the text itself and the tools for reading it (check-content.mjs's REFERENCE_KEY, with the Bible Dictionary).
const REFERENCE_KEY = /^(?:lds-scriptures|greek-nt|biblehub-interlinear|lxx-|nrsv|niv$|esv$|kjv|oshb|tahot|bdb|halot|strongs|webster|thayer|jst-|mt-sefaria|bd-|.*-heading$)/;

process.stdout.on('error', () => process.exit(0)); // the reader closed the pipe (| head)
const argv = process.argv.slice(2);
const withAt = argv.indexOf('--with');
const others = withAt < 0 ? [] : (argv.splice(withAt, 2)[1] ?? '').split(',').filter(Boolean);
const quiet = argv.includes('--quiet');
const [book, ...rest] = argv.filter((a) => !a.startsWith('--'));
if (!book) { console.error('Usage: node scripts/source-spread.mjs <book> [chapter ...] [--with <book>,<book>] [--quiet]'); process.exit(1); }

const sources = YAML.parse(await readFile(path.join(ROOT, 'content/sources.yaml'), 'utf8')) ?? {};
// The volumes of a commentary series differ only in the book's name: “The Expositor’s Greek Testament: Titus”. One titled only
// by the book it covers (“Titus”) goes by its author.
const workOf = (key, entry, commentary) => {
  if (!commentary || !entry?.title) return key;
  const [series, volume] = String(entry.title).replace(/[*“”]/g, '').split(':').map((x) => x.trim());
  return volume || !entry.author ? series : entry.author;
};

const works = new Map(); // work -> { parts, commentary }
const single = [];
let parts = 0, withOutside = 0, chaptersRead = 0;
for (const b of [book, ...others]) {
  const dir = path.join(ROOT, 'content', b, 'evidence');
  if (!existsSync(dir)) { console.error(`No ledgers in content/${b}/evidence.`); process.exit(1); }
  let chapters = b === book ? rest.map(Number).filter(Boolean) : [];
  if (!chapters.length) chapters = (await readdir(dir)).map((f) => f.match(/^(\d+)\.yaml$/)?.[1]).filter(Boolean).map(Number).sort((x, y) => x - y);
  for (const n of chapters) {
    const file = path.join(dir, `${pad(n)}.yaml`);
    if (!existsSync(file)) continue;
    chaptersRead++;
    const doc = YAML.parse(await readFile(file, 'utf8')) ?? {};
    let proposed = {};
    try { proposed = await readProposed(b, n); } catch {}
    const byWhere = new Map();
    for (const r of Array.isArray(doc) ? doc : (doc.claims ?? [])) {
      const w = String(r.where ?? '?');
      if (!byWhere.has(w)) byWhere.set(w, []);
      byWhere.get(w).push(r);
    }
    for (const [where, rows] of byWhere) {
      parts++;
      const cited = new Map();
      for (const r of rows) {
        const key = String(r.key ?? '');
        if (REFERENCE_KEY.test(key)) continue;
        const entry = proposed[key] ?? sources[key], commentary = isVerseByVerse(entry, r.url);
        cited.set(workOf(key, entry, commentary), commentary);
      }
      if (cited.size) withOutside++;
      for (const [work, commentary] of cited) {
        const w = works.get(work) ?? { parts: 0, commentary };
        w.parts++;
        works.set(work, w);
      }
      if (cited.size === 1 && [...cited.values()][0]) single.push(`${b} ${n}: ${where}  [${[...cited.keys()][0]}]`);
    }
  }
}

const ranked = [...works].sort((a, b) => b[1].parts - a[1].parts);
const commentaries = ranked.filter(([, w]) => w.commentary);
console.log(`${[book, ...others].join(' + ')}: ${ranked.length} outside work(s), ${commentaries.length} of them commentaries, behind ${withOutside} of ${parts} part(s) in ${chaptersRead} chapter(s)`);
console.log('Most cited (parts that cite it):');
for (const [work, w] of ranked.slice(0, 8)) console.log(`  ${String(w.parts).padStart(4)}  ${Math.round((100 * w.parts) / withOutside)}%  ${work}${w.commentary ? '  (commentary)' : ''}`);
if (!quiet && single.length) {
  console.log('Parts whose only outside source is one commentary:');
  for (const s of single) console.log(`  ${s}`);
}
console.log(`${single.length} part(s) have one commentary as their only outside source.`);
