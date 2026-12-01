// Completion metadata shared by the chapter commit and status scripts.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Increment when the meaning of a completed prose check changes.
export const PROSE_REVIEW_VERSION = '1';
const sha = (data) => createHash('sha256').update(data).digest('hex');
// A linking sentence is what scripts/link-theme.mjs appends: a paragraph of its own, on one line, that points to a
// guide or a theme page and cites nothing. It is not prose the review judges, so adding or removing one does not
// make a recorded review stale (PROCESS.md, “A finished chapter that changes later”).
const LINKING = /^\s+(?!.*\[@)[^\n]{0,400}\]\(\/[a-z0-9-]+\/(?:guides|themes)\/[^)\s]*\)[^\n]{0,40}$/;
// Lines of `text` with the linking sentences picked by `drop` (all of them by default) and the blank line above each removed.
function strip(text, drop = () => true) {
  const out = [];
  let k = 0;
  for (const line of String(text).split('\n')) {
    if (LINKING.test(line) && out.length && !out.at(-1).trim()) { if (drop(k++)) out.pop(); else out.push(line); } else out.push(line);
  }
  return { text: out.join('\n'), count: k };
}
export const withoutLinkingSentences = (text) => strip(text).text;
export const proseSourceHash = (file) => sha(withoutLinkingSentences(readFileSync(file, 'utf8')));
// A review recorded before 2026-12-01 hashed the whole file, linking sentences and all. It is still current if the
// file differs from the reviewed one only by linking sentences added since, so every way of leaving some out is tried.
export function proseReviewCurrent(recorded, file) {
  const text = readFileSync(file, 'utf8');
  const { text: bare, count } = strip(text);
  if (recorded === sha(bare) || recorded === sha(text)) return true;
  if (count > 12) return false;
  for (let mask = 1; mask < (1 << count) - 1; mask++) if (recorded === sha(strip(text, (k) => mask & (1 << k)).text)) return true;
  return false;
}
export const proseReviewTrailers = (slug, chapter, file) =>
  `Prose-Review: ${PROSE_REVIEW_VERSION}\nReviewed-Chapter: ${slug}/${chapter}\nReviewed-Source: ${proseSourceHash(file)}`;

// git log is newest first. Include empty review commits: path-filtered history
// omits them, even though a chapter that needed no edits was still reviewed.
export function parseProseReviews(log) {
  const latest = new Map();
  for (const message of log.split('\0')) {
    const identity = message.match(/^Reviewed-Chapter: ([a-z0-9-]+)\/(\d+)$/m);
    const version = message.match(/^Prose-Review: (\S+)$/m);
    const source = message.match(/^Reviewed-Source: ([a-f0-9]{64})$/m);
    if (!identity || !version || !source) continue;
    const key = `${identity[1]}/${Number(identity[2])}`;
    if (!latest.has(key)) latest.set(key, { slug: identity[1], chapter: Number(identity[2]), version: version[1], source: source[1] });
  }
  return latest;
}
