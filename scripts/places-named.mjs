// Every place each chapter of the Bible names, from OpenBible.info's ancient places (CC BY 4.0): writes
// data/places-named.json, { "Gen.19": { "Sodom": [24, 28], … }, … }, the King James verses where OpenBible says the
// text means that place, by its OpenBible name. The build compares it with a map's places (<name>.places.json, whose
// `ids` are the same names) so a chapter's Context map can say which places the chapter names that the map doesn't
// show (site.js “chapter map”). Run it after fetching a new openbible-ancient.jsonl into .cache/geo/ (scripts/map.mjs).
//
//   node scripts/places-named.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ancient = (await readFile(path.join(ROOT, '.cache/geo/openbible-ancient.jsonl'), 'utf8')).trim().split('\n').map((l) => JSON.parse(l));
const named = {};
for (const a of ancient) for (const v of a.verses ?? []) {
  if (!(v.translations ?? []).includes('kjv')) continue;
  const [b, c, n] = v.osis.split('.');
  const ch = (named[`${b}.${c}`] ??= {});
  const list = (ch[a.friendly_id] ??= []);
  if (!list.includes(Number(n))) list.push(Number(n));
}
// Sorted, so a fresh run of the same data writes the same file.
const out = Object.fromEntries(Object.keys(named).sort().map((k) => [k, Object.fromEntries(Object.entries(named[k]).sort(([x], [y]) => x.localeCompare(y)).map(([id, vs]) => [id, vs.sort((x, y) => x - y)]))]));
const text = JSON.stringify(out) + '\n';
await writeFile(path.join(ROOT, 'data/places-named.json'), text);
console.log(`data/places-named.json: ${Object.keys(out).length} chapters, ${(text.length / 1024).toFixed(0)} KB`);
