// The search index's words, shared by the build that writes the index (src/lib/corpus.mjs) and the Worker that reads it
// (src/mcp/server.mjs), so a query is cut into the same words as the text was. No Node APIs: the Worker bundles this file.
//
// The index is an inverted one, split into BUCKETS files by a hash of the word, so a query reads one small file per word
// and the Worker never holds the whole index (a free Worker has 10 ms of CPU a request).

export const BUCKETS = 1024;
/** Documents to a file of mcp-data/search/docs/: document `id` is in file `id >> CHUNK_BITS`. */
export const CHUNK_BITS = 6;

const STOP = new Set(
  ('a an and are as at be been but by did do does for from had has have he her him his i if in into is it its me my no nor not of on or our out ' +
    'she so than that the their them then there these they this those to up us was we were what when which who whom will with would you your ' +
    'thou thee thy thine ye unto shall shalt hath hast upon also am').split(' '),
);

/**
 * A word's stem: plurals and the King James endings come off (remembereth, remembered, remembering, remembers all
 * give “remember”), a final e goes and a final y becomes i, so that love, loved and loving agree, and city and cities.
 * It is rough, and only has to be the same for the index and the query.
 */
export function stem(word) {
  let w = word;
  const cut = (suffix, min) => {
    if (w.length - suffix.length >= min && w.endsWith(suffix)) { w = w.slice(0, -suffix.length); return true; }
    return false;
  };
  if (w.length > 4 && w.endsWith('ies')) w = `${w.slice(0, -3)}y`;
  else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us')) w = w.slice(0, -1);
  cut('eth', 3) || cut('ing', 3) || cut('ed', 3);
  if (w.length > 3 && w.endsWith('e')) w = w.slice(0, -1);
  if (w.length > 3 && w.endsWith('y')) w = `${w.slice(0, -1)}i`;
  if (w.length > 3 && w.at(-1) === w.at(-2) && !/[aeiou]/.test(w.at(-1))) w = w.slice(0, -1);
  return w;
}

/** The words of a text, lower-cased and without accents or possessives, numbers included. */
export const words = (text) =>
  String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']s\b/g, '')
    .match(/[a-z0-9]+/g) ?? [];

/** The stems a text is indexed and searched by: its words without the commonest, stemmed. */
export const tokens = (text) => words(text).filter((w) => !STOP.has(w) && (w.length > 1 || /\d/.test(w))).map(stem);

/** The file a stem's entries are in (FNV-1a). */
export function bucketOf(token) {
  let h = 0x811c9dc5;
  for (let i = 0; i < token.length; i++) { h ^= token.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0) % BUCKETS;
}

/** A text as its letters and digits with single spaces, for finding a quoted phrase in a verse whatever its punctuation. */
export const letters = (text) => words(text).join(' ');
