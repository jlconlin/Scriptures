// The MCP server (src/mcp/server.mjs) against a build: `npm run build` (or PREVIEW=1 npm run build) first, then
// `node --test tests/mcp.test.mjs`. It talks to the server as a client does, one JSON-RPC message a request.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { handleMcp } from '../src/mcp/server.mjs';
import { stem, tokens, bucketOf, BUCKETS } from '../src/lib/corpus-search.mjs';

const DIST = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const ORIGIN = 'https://example.test';
const ctx = { origin: ORIGIN, load: (f) => readFile(path.join(DIST, f), 'utf8').then(JSON.parse, () => null) };
let id = 0;
const send = (body, method = 'POST') => handleMcp(new Request(`${ORIGIN}/mcp`, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' ? JSON.stringify(body) : undefined }), ctx);
const rpc = async (method, params) => (await send({ jsonrpc: '2.0', id: ++id, method, params })).json();
const call = async (name, args = {}) => {
  const out = await rpc('tools/call', { name, arguments: args });
  assert.ok(out.result, JSON.stringify(out));
  return { text: out.result.content[0].text, isError: out.result.isError === true };
};

test('stems agree across the King James endings', () => {
  for (const group of [['remember', 'remembereth', 'remembered', 'remembering', 'remembers'], ['love', 'loved', 'loving', 'loveth'], ['city', 'cities'], ['bless', 'blessed', 'blessing']]) {
    assert.equal(new Set(group.map(stem)).size, 1, group.join(' '));
  }
  assert.deepEqual(tokens('The LORD’s word unto Jeremiah'), ['lord', 'word', 'jeremiah']);
  assert.ok(bucketOf('lord') >= 0 && bucketOf('lord') < BUCKETS);
});

test('initialize, tools/list and notifications', async () => {
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } });
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.equal(init.result.serverInfo.name, 'line-upon-line');
  assert.match(init.result.instructions, /Answering from Line upon Line/);
  assert.equal((await rpc('initialize', { protocolVersion: '1999-01-01' })).result.protocolVersion, '2025-11-25');
  const list = await rpc('tools/list');
  assert.deepEqual(list.result.tools.map((t) => t.name).sort(), ['get_answering_guide', 'get_chapter', 'get_page', 'get_unanswered', 'get_verses', 'list_books', 'search']);
  for (const t of list.result.tools) assert.equal(t.annotations.readOnlyHint, true);
  assert.equal((await send({ jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202);
  assert.equal((await send(null, 'GET')).status, 405);
  assert.equal((await rpc('nope')).error.code, -32601);
  assert.equal((await rpc('tools/call', { name: 'nope' })).error.code, -32602);
  const batch = await (await send([{ jsonrpc: '2.0', id: 1, method: 'ping' }, { jsonrpc: '2.0', method: 'notifications/initialized' }])).json();
  assert.equal(batch.length, 1);
});

test('get_verses gives the text, the notes and their quotations', async () => {
  const { text } = await call('get_verses', { book: 'Jer.', chapter: 1, verses: '5' });
  assert.match(text, /^# Jeremiah 1:5 \(King James Version\)\n5 Before I formed thee in the belly I knew thee/);
  assert.match(text, /Foreknown and foreordained/);
  assert.match(text, /Quotations this note rests on:\n- .+ — “.+” \(.+https:\/\//);
  assert.match(text, new RegExp(`${ORIGIN}/jeremiah/1/#n1-`));
  assert.doesNotMatch(text, /A priest from Anathoth/); // a note on verse 1
  assert.equal((await call('get_verses', { book: 'jeremiah', chapter: 1, verses: '99' })).isError, true);
  assert.equal((await call('get_verses', { book: 'nowhere', chapter: 1 })).isError, true);
});

test('get_chapter gives the commentary, with quotations when asked', async () => {
  const plain = (await call('get_chapter', { book: 'jeremiah', chapter: 1 })).text;
  assert.match(plain, /^# Jeremiah 1: Before I Formed Thee/);
  for (const part of ['## Setting', '## The thread', '## In plain words', '## Notes', '## How the chapter points to Christ', '## Sources']) assert.ok(plain.includes(part), part);
  assert.doesNotMatch(plain, /Quotations this/);
  assert.doesNotMatch(plain, /\[\[/);
  const full = (await call('get_chapter', { book: 'jeremiah', chapter: 1, evidence: true, scripture: true })).text;
  assert.match(full, /Quotations this rests on:/);
  assert.match(full, /\n1 The words of Jeremiah the son of Hilkiah/);
});

test('search finds notes, verses and pages', async () => {
  const notes = (await call('search', { query: 'almond tree watching', book: 'jeremiah' })).text;
  assert.match(notes, /Note, Jeremiah 1:11/);
  const verses = (await call('search', { query: '"fountain of living waters"', scope: 'scripture' })).text;
  assert.match(verses, /Jeremiah 2:13/);
  assert.doesNotMatch(verses, /Note,/);
  const stemmed = (await call('search', { query: 'remembereth covenant', scope: 'scripture', limit: 3 })).text;
  assert.match(stemmed, /^3 results/);
  assert.match((await call('search', { query: 'cup fury drink nations' })).text, /Theme: /);
  assert.match((await call('search', { query: 'zzzqqq' })).text, /^Nothing in the commentary matches/);
  assert.equal((await call('search', { query: 'the unto' })).isError, true);
});

test('list_books, get_page, get_unanswered, get_answering_guide', async () => {
  const books = (await call('list_books')).text;
  assert.match(books, /## Old Testament \(owner slug old-testament\)/);
  assert.match(books, /- Jeremiah \(slug jeremiah\): all 52 chapters/);
  const page = (await call('get_page', { slug: 'cup-of-fury' })).text;
  assert.match(page, /^# “Ye Shall Certainly Drink”/);
  assert.match(page, /## Sources/);
  assert.match(page, /## The quotations the page rests on/);
  assert.equal((await call('get_page', { slug: 'no-such-page' })).isError, true);
  assert.match((await call('get_unanswered', { book: 'jeremiah' })).text, /reader questions no source answered/);
  assert.match((await call('get_answering_guide')).text, /Memory is not a source/);
});

test('every search file is small enough for a free Worker', async () => {
  const { readdir, stat } = await import('node:fs/promises');
  for (const dir of ['mcp-data/search/w', 'mcp-data/search/docs']) {
    for (const f of await readdir(path.join(DIST, dir))) assert.ok((await stat(path.join(DIST, dir, f))).size < 400_000, `${dir}/${f}`);
  }
});
