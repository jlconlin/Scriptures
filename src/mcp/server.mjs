// The site's MCP server: a read-only way for an AI assistant (Claude, Codex, any MCP client) to look up what the site
// says, the sources behind it and the scripture text (DEVELOPMENT.md, “The MCP server”). It speaks MCP's Streamable
// HTTP transport without sessions: every POST is one JSON-RPC message (or a batch) answered with JSON.
//
// It reads only the files the build writes to dist/mcp-data/ (src/lib/corpus.mjs), through `load(path)`, which gives
// a file's parsed JSON or null. The Worker loads from its static assets (src/worker.mjs), the local preview from
// dist/ (scripts/dev.mjs) and the tests from a build. No Node APIs here: the Worker bundles this file.
import { tokens, bucketOf, letters, CHUNK_BITS } from '../lib/corpus-search.mjs';

const DATA = 'mcp-data';
const SERVER = { name: 'line-upon-line', title: 'Line upon Line', version: '0.1.0' };
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

// ---------- tools ----------

const TOOLS = [
  {
    name: 'search',
    title: 'Search the site',
    description:
      'Search Line upon Line, a Latter-day Saint scripture study site, for what it says about a topic, person, place, word or phrase. ' +
      'By default it searches the commentary (verse notes, chapter introductions, guides and theme pages); set scope to "scripture" to find verses of the King James text instead. ' +
      'It matches words, not meanings, so try the scripture\'s own wording or a synonym if a search finds nothing. Put a phrase in double quotes to require all its words (in verses, in that order). ' +
      'Each result names its book and chapter: follow up with get_verses or get_chapter for the full text and sources.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to look for, e.g. almond tree Jeremiah, or "fountain of living waters".' },
        book: { type: 'string', description: 'Limit the search to one book: its name, slug or abbreviation (Jeremiah, 1-samuel, Matt.). Optional.' },
        scope: { type: 'string', enum: ['commentary', 'scripture', 'all'], description: 'commentary (default), scripture (King James verses), or all.' },
        limit: { type: 'integer', minimum: 1, maximum: 25, description: 'How many results (default 8).' },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_verses',
    title: 'Verses with their notes',
    description:
      'The King James text of one verse or a range of verses in a chapter, the site\'s plain-words paraphrase of the passage, and every note the site has on those verses, ' +
      'each with its sources and the exact quotations (with the address of the page they were read from) that the note rests on. Use this for a question about particular verses.',
    inputSchema: {
      type: 'object',
      properties: {
        book: { type: 'string', description: 'The book: name, slug or abbreviation (Jeremiah, 1-samuel, Matt.).' },
        chapter: { type: 'integer', minimum: 1, description: 'The chapter (or psalm, or section). May be left out for a book of one chapter.' },
        verses: { type: 'string', description: 'A verse or a range: "5" or "4-10". Leave out for the whole chapter.' },
      },
      required: ['book'],
    },
  },
  {
    name: 'get_chapter',
    title: 'A chapter\'s commentary',
    description:
      'Everything the site says about one chapter: when it is set, its historical setting, the thread that ties it together, a paraphrase of each section, every note, how the chapter points to Christ, and where to read further, with the sources cited. ' +
      'Set evidence to true to also get, under each part, the quotations from its sources that it rests on.',
    inputSchema: {
      type: 'object',
      properties: {
        book: { type: 'string', description: 'The book: name, slug or abbreviation.' },
        chapter: { type: 'integer', minimum: 1, description: 'The chapter. May be left out for a book of one chapter.' },
        scripture: { type: 'boolean', description: 'Include the King James text of the chapter (default false).' },
        evidence: { type: 'boolean', description: 'Include the supporting quotations for each part (default false).' },
      },
      required: ['book'],
    },
  },
  {
    name: 'list_books',
    title: 'What is on the site',
    description: 'The books on the site by volume, which chapters of each have commentary, and the guides and theme pages (essays on a topic that runs across chapters) each book and volume has. Give a book to see only that one.',
    inputSchema: { type: 'object', properties: { book: { type: 'string', description: 'One book, to see only its chapters and pages. Optional.' } } },
  },
  {
    name: 'get_page',
    title: 'A guide or theme page',
    description: 'The full text of one guide or theme page, with its sources and supporting quotations. list_books gives each page\'s slug and its owner (a book, or a volume such as old-testament).',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'The page\'s slug, e.g. cup-of-fury.' },
        owner: { type: 'string', description: 'The book or volume it belongs to. Needed only when two pages share a slug.' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'get_unanswered',
    title: 'Questions no source answered',
    description: 'For one book, the questions a reader might ask that were looked into when the book was written and that no source read then answered. Check here before researching a question the site does not answer: it may already be known to be open.',
    inputSchema: { type: 'object', properties: { book: { type: 'string', description: 'The book: name, slug or abbreviation.' } }, required: ['book'] },
  },
  {
    name: 'get_answering_guide',
    title: 'How to answer',
    description: 'How to answer a question with this server, and the site\'s rules for going beyond what it already says (which sources, in what order, and what must be recorded for each claim). Read it once before answering a question the site does not answer.',
    inputSchema: { type: 'object', properties: {} },
  },
].map((t) => ({ ...t, annotations: { title: t.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } }));

/** A mistake in what was asked for, told to the assistant as the tool's result so it can try again. */
class Wrong extends Error {}

const norm = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
function findBook(index, name) {
  const want = norm(name);
  if (!want) throw new Wrong('Give a book.');
  const names = (b) => [b.slug, b.name, b.abbr, b.unit].filter(Boolean).map(norm);
  const exact = index.books.filter((b) => names(b).includes(want));
  const hits = exact.length ? exact : index.books.filter((b) => names(b).some((n) => n.startsWith(want)));
  if (hits.length === 1) return hits[0];
  if (hits.length > 1) throw new Wrong(`“${name}” could be ${hits.map((b) => b.name).join(' or ')}. Give the slug: ${hits.map((b) => b.slug).join(', ')}.`);
  throw new Wrong(`The site has no book “${name}”. Its books: ${index.books.map((b) => b.name).join(', ')}.`);
}
function chapterOf(book, chapter) {
  const n = chapter === undefined || chapter === null || chapter === '' ? (book.chapters === 1 ? 1 : NaN) : Number(chapter);
  if (!Number.isInteger(n)) throw new Wrong(`Give a chapter of ${book.name} (1–${book.chapters}).`);
  if (n < 1 || n > book.chapters) throw new Wrong(`${book.name} has ${book.chapters} chapter${book.chapters === 1 ? '' : 's'}.`);
  return n;
}
/** 1, 2, 3, 7, 8 → “1–3, 7–8”. */
const spans = (list) => {
  const out = [];
  for (let i = 0; i < list.length; i++) {
    let j = i;
    while (list[j + 1] === list[j] + 1) j++;
    out.push(j > i ? `${list[i]}–${list[j]}` : `${list[i]}`);
    i = j;
  }
  return out.join(', ');
};
const cite = (key, entries) => {
  const [k, ...loc] = String(key).split(/,\s*/);
  const e = entries[k];
  if (!e) return String(key);
  const quoted = ['article', 'talk', 'entry'].includes(e.type);
  return [e.author, quoted ? `“${e.title}”` : `*${e.title}*`, e.pub, ...loc].filter(Boolean).join(', ') + (e.url ? ` <${e.url}>` : '');
};
const evidenceLines = (rows) => rows.map((r) => `- ${r.claim}${r.quote ? ` — “${String(r.quote).trim()}”` : ''} (${r.key}${r.url ? `, <${r.url}>` : ''})`).join('\n');

async function tool(name, args, { load, origin }) {
  const index = await load(`${DATA}/index.json`);
  if (!index) throw new Error('The site\'s data is not there. The build writes it (npm run build).');
  const abs = (u) => (u ? origin + u : '');

  if (name === 'get_answering_guide') return index.guide || 'No guide has been written.';

  if (name === 'list_books') {
    const only = args.book ? findBook(index, args.book) : null;
    const pages = (owner, list, kind) => list.map((p) => `  - ${kind}: ${p.title} (slug ${p.slug}) ${abs(p.url)}${only && p.blurb ? `\n    ${p.blurb}` : ''}`);
    const bookLines = (b) => [
      `- ${b.name} (slug ${b.slug}): ${b.written.length === b.chapters ? `all ${b.chapters} chapter${b.chapters === 1 ? '' : 's'}` : b.written.length ? `chapters ${spans(b.written)} of ${b.chapters}` : `no chapters yet of ${b.chapters}`} ${abs(b.url)}`,
      ...pages(b, b.guides, 'Guide'), ...pages(b, b.themes, 'Theme'),
      ...(b.unanswered ? ['  - has a list of unanswered questions (get_unanswered)'] : []),
    ];
    if (only) return bookLines(only).join('\n');
    const out = [`Line upon Line (${origin}): books with commentary, by volume. Data built ${index.built}.`];
    const volumeNames = { ot: 'Old Testament', nt: 'New Testament', bofm: 'Book of Mormon', 'dc-testament': 'Doctrine and Covenants', pgp: 'Pearl of Great Price' };
    for (const [key, title] of Object.entries(volumeNames)) {
      const books = index.books.filter((b) => b.volume === key);
      const volume = index.volumes.find((v) => v.key === key);
      if (!books.length && !volume) continue;
      out.push('', `## ${title}${volume ? ` (owner slug ${volume.slug})` : ''}`);
      if (volume) out.push(...pages(volume, volume.guides, 'Guide'));
      for (const b of books) out.push(...bookLines(b));
    }
    return out.join('\n');
  }

  if (name === 'get_unanswered') {
    const book = findBook(index, args.book);
    const file = book.unanswered ? await load(`${DATA}/${book.slug}/unanswered.json`) : null;
    return file ? file.text : `${book.name} has no list of unanswered questions.`;
  }

  if (name === 'get_page') {
    const want = norm(args.slug);
    const owners = [...index.books, ...index.volumes];
    const scope = args.owner ? owners.filter((o) => norm(o.slug) === norm(args.owner) || norm(o.name) === norm(args.owner)) : owners;
    if (args.owner && !scope.length) throw new Wrong(`No book or volume “${args.owner}”.`);
    const found = scope.flatMap((o) => [...(o.guides ?? []).map((p) => ({ o, p, dir: 'guides' })), ...(o.themes ?? []).map((p) => ({ o, p, dir: 'themes' }))]).filter((x) => norm(x.p.slug) === want);
    if (!found.length) throw new Wrong(`No guide or theme page “${args.slug}”${args.owner ? ` in ${args.owner}` : ''}. list_books gives every page's slug.`);
    if (found.length > 1) throw new Wrong(`More than one page has the slug “${args.slug}”: give owner as one of ${found.map((x) => x.o.slug).join(', ')}.`);
    const { o, p, dir } = found[0];
    const page = await load(`${DATA}/${o.slug}/${dir}/${p.slug}.json`);
    if (!page) throw new Error(`The page's data is missing: ${o.slug}/${dir}/${p.slug}`);
    const out = [`# ${page.title}`, `${page.kind === 'theme' ? 'Theme page' : 'Guide'} of ${o.name}. ${abs(page.url)}`];
    if (page.blurb) out.push('', page.blurb);
    out.push('', page.body);
    const keys = Object.keys(page.sources);
    if (keys.length) out.push('', '## Sources', 'A marker such as [@key] in the text cites one of these.', ...keys.map((k) => `- ${k}: ${cite(k, page.sources)}`));
    if (page.evidence.length) out.push('', '## The quotations the page rests on', ...page.evidence.map((r) => `- (${r.where}) ${evidenceLines([r]).slice(2)}`));
    return out.join('\n');
  }

  if (name === 'get_verses' || name === 'get_chapter') {
    const book = findBook(index, args.book);
    const n = chapterOf(book, args.chapter);
    const ch = await load(`${DATA}/${book.slug}/${n}.json`);
    if (!ch) throw new Error(`The chapter's data is missing: ${book.slug} ${n}`);
    const total = ch.verses.length;
    const verseLines = (a, b) => ch.verses.slice(a - 1, b).map((v, i) => `${a + i} ${v}`).join('\n');
    const noteBlock = (note, withEvidence, fullSources) => [
      `### ${ch.chapter}:${note.ref}${note.phrase ? ` “${note.phrase}”` : ''} — ${note.title} (${note.kind})`,
      abs(note.url), '', note.body,
      ...(note.sources.length ? ['', fullSources ? `Sources:\n${note.sources.map((s) => `- ${cite(s, ch.sources)}`).join('\n')}` : `Sources: ${note.sources.join('; ')}`] : []),
      ...(withEvidence && note.evidence.length ? ['', `Quotations this note rests on:\n${evidenceLines(note.evidence)}`] : []),
    ].join('\n');

    if (name === 'get_verses') {
      let a = 1, b = total;
      if (args.verses !== undefined && String(args.verses).trim()) {
        const m = String(args.verses).match(/^\s*(\d+)\s*(?:[-–—]\s*(\d+))?\s*$/);
        if (!m) throw new Wrong('Give verses as one verse ("5") or a range ("4-10").');
        a = +m[1]; b = +(m[2] ?? m[1]);
        if (a < 1 || a > total || b < a) throw new Wrong(`${ch.label} has verses 1–${total}.`);
        b = Math.min(b, total);
      }
      const out = [`# ${ch.label}${a === 1 && b === total ? '' : `:${a === b ? a : `${a}–${b}`}`} (King James Version)`, verseLines(a, b)];
      if (ch.draft) return [...out, '', `The site has no commentary on ${ch.label} yet.`].join('\n');
      out.push('', `From “${ch.title}”, the site's commentary on ${ch.label}: ${abs(ch.url)}`);
      const sections = ch.sections.filter((s) => { const [x, y = x] = s.range.split(/[-–]/).map(Number); return x <= b && y >= a && s.plain; });
      if (sections.length) out.push('', '## In plain words (the site\'s paraphrase)', ...sections.map((s) => `Verses ${s.range}${s.heading ? `, ${s.heading}` : ''}: ${s.plain}`));
      const notes = ch.notes.filter((x) => x.verses[0] <= b && x.verses[1] >= a);
      out.push('', notes.length ? `## Notes on ${a === b ? `verse ${a}` : `verses ${a}–${b}`}` : `The site has no note on ${a === b ? `verse ${a}` : `verses ${a}–${b}`}. get_chapter gives the rest of its commentary on the chapter.`);
      out.push(...notes.map((x) => `\n${noteBlock(x, true, true)}`));
      return out.join('\n');
    }

    if (ch.draft) return `The site has no commentary on ${ch.label} yet.${args.scripture ? `\n\n${verseLines(1, total)}` : ''}`;
    const ev = (id) => (args.evidence && ch.evidence[id]?.length ? `\n\nQuotations this rests on:\n${evidenceLines(ch.evidence[id])}` : '');
    const out = [`# ${ch.label}: ${ch.title}`, abs(ch.url)];
    if (ch.tagline) out.push('', ch.tagline);
    if (ch.when) out.push('', `**When:** ${ch.when}${ev('when')}`);
    if (ch.setting) out.push('', `## Setting\n${ch.setting}${ev('setting')}`);
    if (ch.thread) out.push('', `## The thread\n${ch.thread}${ev('thread')}`);
    if (args.scripture) out.push('', `## The text (King James Version)\n${verseLines(1, total)}`);
    if (ch.sections.some((s) => s.plain)) out.push('', '## In plain words', ...ch.sections.filter((s) => s.plain).map((s, i) => `Verses ${s.range}${s.heading ? `, ${s.heading}` : ''}: ${s.plain}${ev(`section ${i + 1}`)}`));
    if (ch.notes.length) out.push('', '## Notes', ...ch.notes.map((x) => `\n${noteBlock(x, args.evidence, false)}`));
    if (ch.christ) out.push('', `## How the chapter points to Christ\n${ch.christ}${ev('christ')}`);
    if (ch.parallels?.length) out.push('', '## Told elsewhere', ...ch.parallels.map((p) => `- ${p.ref}${p.note ? `: ${p.note}` : ''}`));
    if (ch.explore) out.push('', `## Explore further\n${ch.explore}${ev('explore')}`);
    const keys = Object.keys(ch.sources);
    if (keys.length) out.push('', '## Sources', ...keys.map((k) => `- ${k}: ${cite(k, ch.sources)}`));
    if (!args.evidence) out.push('', 'For the quotations each part rests on, ask again with evidence: true, or use get_verses for particular verses.');
    return out.join('\n');
  }

  if (name === 'search') {
    const query = String(args.query ?? '');
    const phrases = [...query.matchAll(/"([^"]+)"|“([^”]+)”/g)].map((m) => m[1] ?? m[2]);
    const terms = [...new Set(tokens(query))].slice(0, 12);
    if (!terms.length) throw new Wrong('Give words to search for (very common words such as “the” and “unto” are not searched on their own).');
    const scope = ['commentary', 'scripture', 'all'].includes(args.scope) ? args.scope : 'commentary';
    const limit = Math.min(25, Math.max(1, Number.isInteger(args.limit) ? args.limit : 8));
    const book = args.book ? findBook(index, args.book) : null;
    const types = scope === 'scripture' ? ['verse'] : scope === 'all' ? ['chapter', 'note', 'verse', 'page'] : ['chapter', 'note', 'page'];
    // The stretches of the index to look in, in order: document ids are grouped by owner and then by type.
    const allowed = Object.entries(index.ranges).filter(([owner]) => !book || owner === book.slug)
      .flatMap(([, byType]) => types.map((t) => byType[t]).filter((r) => r && r[1] > r[0])).sort((x, y) => x[0] - y[0]);

    const lists = await Promise.all(terms.map(async (t) => (await load(`${DATA}/search/w/${bucketOf(t)}.json`))?.[t] ?? []));
    const scores = new Map();
    lists.forEach((list) => {
      const df = list.length / 2;
      if (!df) return;
      const idf = Math.log(1 + (index.documents - df + 0.5) / (df + 0.5));
      let id = 0, r = 0;
      for (let i = 0; i < list.length; i += 2) {
        id += list[i];
        while (r < allowed.length && allowed[r][1] <= id) r++;
        if (r === allowed.length) break;
        if (id < allowed[r][0]) continue;
        const s = scores.get(id);
        if (s) { s[0] += idf * list[i + 1]; s[1]++; } else scores.set(id, [idf * list[i + 1], 1]);
      }
    });
    // A document with every word outranks one with some; a quoted phrase requires all of them.
    const found = lists.filter((l) => l.length).length;
    let ranked = [...scores].map(([id, [s, matched]]) => ({ id, matched, score: s * (matched / terms.length) ** 2 }));
    if (phrases.length) ranked = ranked.filter((x) => x.matched === terms.length);
    ranked.sort((x, y) => y.score - x.score);
    const candidates = ranked.slice(0, phrases.length ? limit * 4 : limit);
    const chunks = new Map();
    await Promise.all([...new Set(candidates.map((c) => c.id >> CHUNK_BITS))].map(async (c) => chunks.set(c, await load(`${DATA}/search/docs/${c}.json`))));
    const wanted = phrases.map(letters).filter(Boolean);
    const results = candidates.map((c) => ({ ...c, doc: chunks.get(c.id >> CHUNK_BITS)?.[c.id & ((1 << CHUNK_BITS) - 1)] }))
      .filter((c) => c.doc && (c.doc.t !== 'verse' || wanted.every((p) => letters(c.doc.x).includes(p)))).slice(0, limit);

    const where = `${scope === 'scripture' ? 'the King James text' : scope === 'all' ? 'the commentary and the King James text' : 'the commentary'}${book ? ` of ${book.name}` : ''}`;
    if (!results.length) {
      const missing = terms.filter((_, i) => !lists[i].length);
      return `Nothing in ${where} matches ${JSON.stringify(query)}.${missing.length && found ? ` (Not found anywhere: ${missing.join(', ')}.)` : ''} The search matches words, not meanings: try the scripture's own wording or a synonym${scope === 'commentary' ? ', or scope "scripture" to find the verses first' : ''}.`;
    }
    const slugOf = Object.fromEntries(index.books.map((b) => [b.slug, b.name]));
    const kinds = { note: 'Note', chapter: 'Chapter', page: 'Page', verse: 'Verse' };
    const lines = results.map(({ doc }, i) => [
      `${i + 1}. ${doc.t === 'page' ? `${doc.r}: ${doc.h}` : doc.t === 'verse' ? doc.r : `${kinds[doc.t]}, ${doc.r}${doc.h ? ` — ${doc.h}` : ''}`}${doc.k ? ` (${doc.k})` : ''}${slugOf[doc.b] ? '' : ` [${doc.b}]`}`,
      ...(doc.u ? [`   ${abs(doc.u)}`] : doc.t === 'verse' ? ['   (no commentary on this chapter yet)'] : []),
      `   ${doc.x}`,
    ].join('\n'));
    return [`${results.length} result${results.length === 1 ? '' : 's'} in ${where} for ${JSON.stringify(query)}${ranked.length > results.length ? ` (best of ${ranked.length})` : ''}:`, '', ...lines, '',
      'An excerpt is the opening of the note or section. For the whole of it, its sources and the quotations behind it, use get_verses (book, chapter, verses) or get_chapter; for a guide or theme page, get_page.'].join('\n');
  }

  throw new Wrong(`No tool “${name}”.`);
}

// ---------- the protocol ----------

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, authorization, mcp-protocol-version, mcp-session-id, last-event-id',
  'access-control-max-age': '86400',
};
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });
const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

async function answer(msg, ctx) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return rpcError(msg?.id, -32600, 'Not a JSON-RPC 2.0 request.');
  const isRequest = msg.id !== undefined && msg.id !== null;
  if (!isRequest) return null; // a notification (notifications/initialized, a cancellation): nothing to say
  const ok = (result) => ({ jsonrpc: '2.0', id: msg.id, result });
  try {
    switch (msg.method) {
      case 'initialize': {
        const asked = msg.params?.protocolVersion;
        const index = await ctx.load(`${DATA}/index.json`);
        return ok({
          protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions: index?.guide || undefined,
        });
      }
      case 'ping': return ok({});
      case 'tools/list': return ok({ tools: TOOLS });
      case 'tools/call': {
        const name = msg.params?.name;
        if (!TOOLS.some((t) => t.name === name)) return rpcError(msg.id, -32602, `Unknown tool: ${name}`);
        try {
          return ok({ content: [{ type: 'text', text: await tool(name, msg.params?.arguments ?? {}, ctx) }] });
        } catch (e) {
          return ok({ content: [{ type: 'text', text: e instanceof Wrong ? e.message : `The server could not do that: ${e.message}` }], isError: true });
        }
      }
      default: return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
    }
  } catch (e) {
    return rpcError(msg.id, -32603, `Internal error: ${e.message}`);
  }
}

/**
 * Answer a request to /mcp. `load(path)` gives a file under dist/ as parsed JSON, or null if it is not there;
 * `origin` is the site's address (https://scriptures.conlin.io), for the links in what the tools return.
 */
export async function handleMcp(request, { load, origin }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'POST') {
    // No server-to-client stream is offered, so a GET is refused, as the transport says; a person who opens the address is told what it is.
    return new Response(`This is the MCP server of Line upon Line (${origin}): a read-only way for an AI assistant to look up the site's commentary and its sources. Add ${origin}/mcp to an MCP client as a remote (Streamable HTTP) server; ${origin}/connect/ explains how.\n`, { status: 405, headers: { allow: 'POST, OPTIONS', 'content-type': 'text/plain; charset=utf-8', ...CORS } });
  }
  let body;
  try { body = await request.json(); } catch { return json(rpcError(null, -32700, 'Parse error: the body is not JSON.'), 400); }
  const ctx = { load, origin };
  if (Array.isArray(body)) {
    if (!body.length) return json(rpcError(null, -32600, 'An empty batch.'), 400);
    const out = (await Promise.all(body.map((m) => answer(m, ctx)))).filter(Boolean);
    return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
  }
  const out = await answer(body, ctx);
  return out ? json(out) : new Response(null, { status: 202, headers: CORS });
}
