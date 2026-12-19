// The site's content as data, written by the build into dist/mcp-data/ for the MCP server (src/mcp/server.mjs;
// DEVELOPMENT.md, “The MCP server”). Everything here comes from this repository: the commentary, the King James text,
// the bibliography, the evidence ledgers and each book's list of unanswered questions. Nothing is fetched.
//
//   index.json                        the books and volumes, their pages, where each one's documents are in the search
//                                     index, and the guide an assistant is given (content/answering-guide.md)
//   <book>/<n>.json                   one chapter: verses, commentary, notes, sources, and the ledger rows under each part
//   <book>/unanswered.json            content/<book>/UNANSWERED.md
//   <owner>/<guides|themes>/<slug>.json   one guide or theme page, as its Markdown
//   search/w/<bucket>.json            the inverted index: stem → [document, weight, …] (src/lib/corpus-search.mjs)
//   search/docs/<chunk>.json          what a search result shows for each document
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { partsOfWhere, versesOf } from './ledger.mjs';
import { plain } from './markdown.mjs';
import { stripCitations } from './citations.mjs';
import { tokens, bucketOf, BUCKETS, CHUNK_BITS } from './corpus-search.mjs';
import { chapterPath, chapterLabel } from '../templates/chapter.mjs';

export const CORPUS_DIR = 'mcp-data';

/** [[Jer. 1:5]] and [[Jer. 1:5|verse 5]] as their words; the rest of the Markdown is left for the reader. */
const unref = (s) => String(s ?? '').replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (_, a, b) => b || a).trim();
/** A heading's id on the page, as src/lib/markdown.mjs makes it. */
const headingId = (text) => plain(text).toLowerCase().replace(/&[a-z]+;|[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const readYamlIf = async (file) => (existsSync(file) ? YAML.parse(await readFile(file, 'utf8')) : null);
const row = (c) => ({ claim: c.claim, key: c.key, url: c.url, quote: c.quote });

/** The sources.yaml entries for a list of keys (a key may carry a locator: “ludlow, 142”). */
function sourceEntries(specs, registry) {
  const out = {};
  for (const spec of specs) {
    const key = String(spec).split(/,\s*/)[0];
    const e = registry[key];
    if (e && !out[key]) out[key] = { type: e.type, author: e.author, title: e.title, pub: e.pub ? plain(e.pub) : undefined, url: e.url };
  }
  return out;
}

/** A chapter's evidence ledger, by the number in its file name (01.yaml, 119.yaml). */
async function ledgers(dir) {
  const byNumber = new Map();
  if (!existsSync(dir)) return byNumber;
  for (const f of await readdir(dir)) if (/^\d+\.yaml$/.test(f)) byNumber.set(parseInt(f, 10), path.join(dir, f));
  return byNumber;
}

/**
 * Write the corpus. `books` are the build's (chapters read, notes given their ids by the chapter template), `built` its
 * `{ book, guides, themes }` for each book and `volumeGuides` its `{ volume, guides }`; a page carries `source` (its
 * Markdown before maps are embedded) and `file` (its file name). `write(rel, content)` writes under dist/.
 */
export async function writeCorpus({ root, books, built, volumeGuides, sources, write, warn = () => {} }) {
  const docs = []; // { t, b, r, h, u, k, x, title, text } in index order
  const ranges = {}; // owner slug → { chapter: [from, to), note, verse, page }
  const add = (owner, type, list) => {
    (ranges[owner] ??= {})[type] = [docs.length, docs.length + list.length];
    docs.push(...list);
  };

  const pageData = async (owner, ownerDir, collection, g) => {
    const url = `/${owner.slug}/${collection}/${g.slug}/`;
    const body = unref(g.source ?? g.body);
    const ledger = await readYamlIf(path.join(ownerDir, 'evidence', collection, g.file.replace(/\.md$/, '.yaml')));
    const cited = [...(g.sources ?? []), ...[...body.matchAll(/\[@([a-z0-9-]+)/g)].map((m) => m[1])];
    await write(`${CORPUS_DIR}/${owner.slug}/${collection}/${g.slug}.json`, JSON.stringify({
      owner: owner.slug, kind: collection === 'themes' ? 'theme' : 'guide', slug: g.slug, title: plain(g.title), blurb: g.blurb ? plain(g.blurb) : undefined,
      url, updated: g.updated, body, sources: sourceEntries(cited, sources), evidence: (ledger?.claims ?? []).map((c) => ({ where: c.where, ...row(c) })),
    }));
    // One search document for each section of the page, so a result opens at its heading.
    const parts = stripCitations(body).split(/^(?=##\s)/m);
    return parts.map((part, i) => {
      const heading = i || /^##\s/.test(part) ? part.match(/^##\s+(.*)$/m)?.[1] : null;
      const text = plain(heading ? part.replace(/^##\s+.*$/m, '') : part);
      const title = plain(g.title) + (heading ? `: ${plain(heading)}` : '');
      return { t: 'page', b: owner.slug, r: collection === 'themes' ? 'Theme' : 'Guide', h: title, u: heading ? `${url}#${headingId(heading)}` : url, title, text: `${i ? '' : `${g.blurb ?? ''} `}${text}` };
    }).filter((d) => d.text.trim());
  };
  const summary = (owner, collection) => (g) => ({ slug: g.slug, title: plain(g.title), blurb: g.blurb ? plain(g.blurb) : undefined, url: `/${owner.slug}/${collection}/${g.slug}/` });

  const manifestBooks = [];
  for (const { book, guides, themes } of built) {
    const { slug, kjv } = book;
    const ledgerOf = await ledgers(path.join(book.dir, 'evidence'));
    const chapterDocs = [], noteDocs = [], verseDocs = [];

    for (const ch of book.written) {
      const n = ch.chapter, url = chapterPath(book, n), label = chapterLabel(book, n);
      const verses = kjv.chapters[n - 1];
      // The ledger rows, under the part of the chapter each supports.
      const fields = {}, forNote = new Map(), unplaced = [];
      const ledgerFile = ledgerOf.get(n);
      if (ledgerFile) {
        for (const c of (YAML.parse(await readFile(ledgerFile, 'utf8'))?.claims ?? [])) {
          const { ids } = partsOfWhere(c.where, ch);
          if (!ids.length) unplaced.push({ where: c.where, ...row(c) });
          for (const id of ids) {
            if (id.startsWith('note:')) { const i = +id.slice(5); forNote.set(i, [...(forNote.get(i) ?? []), row(c)]); }
            else (fields[id] ??= []).push(row(c));
          }
        }
      }
      const notes = (ch.notes ?? []).map((note, i) => ({
        id: note.id, ref: String(note.ref), verses: versesOf(note.ref) ?? [0, 0], phrase: note.phrase, kind: note.kind, title: plain(note.title ?? ''),
        body: unref(note.body), sources: note.sources ?? [], url: `${url}#${note.id}`, evidence: forNote.get(i) ?? [],
      }));
      const text = (k) => (ch[k] ? unref(ch[k]) : undefined);
      await write(`${CORPUS_DIR}/${slug}/${n}.json`, JSON.stringify({
        book: slug, bookName: book.name, chapter: n, label, url, updated: ch.updated,
        title: plain(ch.title ?? ''), tagline: text('tagline'), when: text('when'), setting: text('setting'), thread: text('thread'),
        sections: (ch.sections ?? []).map((s) => ({ range: String(s.range), heading: s.heading ? plain(s.heading) : undefined, plain: s.plain ? unref(s.plain) : undefined })),
        verseTitle: kjv.titles?.[n], verses, notes, christ: text('christ'), explore: text('explore'),
        parallels: ch.parallels?.map((p) => ({ ref: p.ref, note: p.note })),
        sources: sourceEntries([...(ch.sources ?? []), ...notes.flatMap((x) => x.sources)], sources),
        evidence: { ...fields, ...(unplaced.length ? { other: unplaced } : {}) },
      }));

      chapterDocs.push({ t: 'chapter', b: slug, r: label, h: plain(ch.title ?? ''), u: url, title: `${label} ${plain(ch.title ?? '')}`, text: plain([ch.tagline, ch.when, ch.setting, ch.thread, ch.christ, ch.explore].filter(Boolean).join(' ')) });
      for (const note of notes) {
        noteDocs.push({ t: 'note', b: slug, r: note.ref === '0' ? `${label}, title` : `${label}:${note.ref}`, h: note.title || note.phrase, k: note.kind, u: note.url, title: `${note.title} ${note.phrase ?? ''}`, text: plain(note.body) });
      }
    }
    // An unwritten chapter still has its text, so a question about its verses can be answered from scripture.
    for (const ch of book.chapters.filter((c) => c.draft)) {
      await write(`${CORPUS_DIR}/${slug}/${ch.chapter}.json`, JSON.stringify({ book: slug, bookName: book.name, chapter: ch.chapter, label: chapterLabel(book, ch.chapter), draft: true, verses: kjv.chapters[ch.chapter - 1] }));
    }
    // Every verse of the book is searchable, whether or not its chapter has commentary yet.
    kjv.chapters.forEach((verses, i) => {
      const written = !book.chapters[i]?.draft, label = chapterLabel(book, i + 1);
      verses.forEach((v, j) => verseDocs.push({ t: 'verse', b: slug, r: `${label}:${j + 1}`, u: written ? `${chapterPath(book, i + 1)}#v${j + 1}` : undefined, title: '', text: v, full: true }));
    });

    const pageDocs = [];
    for (const g of guides) pageDocs.push(...(await pageData(book, book.dir, 'guides', g)));
    for (const g of themes) pageDocs.push(...(await pageData(book, book.dir, 'themes', g)));
    add(slug, 'chapter', chapterDocs); add(slug, 'note', noteDocs); add(slug, 'verse', verseDocs); add(slug, 'page', pageDocs);

    const unanswered = path.join(book.dir, 'UNANSWERED.md');
    if (existsSync(unanswered)) await write(`${CORPUS_DIR}/${slug}/unanswered.json`, JSON.stringify({ book: slug, text: await readFile(unanswered, 'utf8') }));
    manifestBooks.push({
      slug, name: book.name, abbr: book.abbr, unit: book.unit?.singular, volume: book.place.vol, url: `/${slug}/`,
      chapters: book.chapters.length, written: book.written.map((c) => c.chapter), verses: kjv.chapters.map((c) => c.length),
      guides: guides.map(summary(book, 'guides')), themes: themes.map(summary(book, 'themes')), unanswered: existsSync(unanswered),
    });
  }
  const manifestVolumes = [];
  for (const { volume, guides } of volumeGuides) {
    const pageDocs = [];
    for (const g of guides) pageDocs.push(...(await pageData(volume, volume.dir, 'guides', g)));
    add(volume.slug, 'page', pageDocs);
    manifestVolumes.push({ slug: volume.slug, name: volume.name, key: volume.key, url: `/${volume.slug}/`, guides: guides.map(summary(volume, 'guides')) });
  }

  // The inverted index. A document's weight for a stem is the term-frequency part of BM25 (a word in the title counts
  // three times; length is measured against documents of the same type), kept as a small whole number.
  const K1 = 1.2, B = 0.75;
  const counted = docs.map((d) => {
    const tf = new Map();
    const body = tokens(d.text), title = tokens(d.title);
    for (const t of body) tf.set(t, (tf.get(t) ?? 0) + 1);
    for (const t of title) tf.set(t, (tf.get(t) ?? 0) + 3);
    return { tf, len: body.length + 3 * title.length };
  });
  const average = {};
  for (const type of ['chapter', 'note', 'verse', 'page']) {
    const of = counted.filter((_, i) => docs[i].t === type);
    average[type] = of.reduce((a, c) => a + c.len, 0) / (of.length || 1) || 1;
  }
  const buckets = Array.from({ length: BUCKETS }, () => ({}));
  const last = new Map(); // stem → the last document written, for the gaps
  counted.forEach(({ tf, len }, id) => {
    const norm = K1 * (1 - B + (B * len) / average[docs[id].t]);
    for (const [t, f] of tf) {
      const list = (buckets[bucketOf(t)][t] ??= []);
      list.push(id - (last.get(t) ?? 0), Math.max(1, Math.round((40 * f * (K1 + 1)) / (f + norm))));
      last.set(t, id);
    }
  });
  await Promise.all(buckets.map((b, i) => write(`${CORPUS_DIR}/search/w/${i}.json`, JSON.stringify(b))));
  // What a result shows: a verse whole, anything else by its opening (the chapter or page file has the rest).
  const size = 1 << CHUNK_BITS;
  for (let i = 0; i < docs.length; i += size) {
    const chunk = docs.slice(i, i + size).map((d) => ({ t: d.t, b: d.b, r: d.r, h: d.h || undefined, k: d.k, u: d.u, x: d.full || d.text.length <= 420 ? d.text : `${d.text.slice(0, 400).replace(/\s+\S*$/, '')}…` }));
    await write(`${CORPUS_DIR}/search/docs/${i >> CHUNK_BITS}.json`, JSON.stringify(chunk));
  }

  const guideFile = path.join(root, 'content/answering-guide.md');
  if (!existsSync(guideFile)) warn('content/answering-guide.md is missing: the MCP server has no instructions to give an assistant');
  await write(`${CORPUS_DIR}/index.json`, JSON.stringify({
    built: new Date().toISOString().slice(0, 10), documents: docs.length, ranges,
    books: manifestBooks, volumes: manifestVolumes,
    guide: existsSync(guideFile) ? (await readFile(guideFile, 'utf8')).trim() : '',
  }));
  return { documents: docs.length };
}
