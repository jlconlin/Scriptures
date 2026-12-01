// Completion metadata shared by the chapter commit and status scripts.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Increment when the meaning of a completed prose check changes.
export const PROSE_REVIEW_VERSION = '1';
const sha = (data) => createHash('sha256').update(data).digest('hex');
// What the review judged: the chapter file without the two things that are not its prose (PROCESS.md, “A finished
// chapter whose prose changes later”).
// A linking sentence is what scripts/link-theme.mjs appends: a paragraph of its own, on one line, that points to a
// guide or a theme page and cites nothing. The `parallels:` list names where else a passage is told.
const LINKING = /^\s+(?!.*\[@)[^\n]{0,400}\]\(\/[a-z0-9-]+\/(?:guides|themes)\/[^)\s]*\)[^\n]{0,40}$/;
export function reviewedProse(text) {
  const out = [];
  let inParallels = false;
  for (const line of String(text).split('\n')) {
    if (/^\S/.test(line)) inParallels = /^parallels:/.test(line);
    if (inParallels) continue;
    if (LINKING.test(line) && out.length && !out.at(-1).trim()) out.pop();
    else out.push(line);
  }
  return `${out.join('\n').replace(/\n+$/, '')}\n`;
}
export const proseSourceHash = (file) => sha(reviewedProse(readFileSync(file, 'utf8')));
// A review recorded before 2026-12-01 hashed the whole file. `reviewedText` is the file as the commit that recorded
// the review held it: if that is the file the record names, the two are compared without links and parallels.
export function proseReviewCurrent(record, file, reviewedText) {
  if (record.source === proseSourceHash(file)) return true;
  const text = readFileSync(file, 'utf8');
  if (record.source === sha(text)) return true;
  return reviewedText != null && record.source === sha(reviewedText) && reviewedProse(reviewedText) === reviewedProse(text);
}
export const proseReviewTrailers = (slug, chapter, file) =>
  `Prose-Review: ${PROSE_REVIEW_VERSION}\nReviewed-Chapter: ${slug}/${chapter}\nReviewed-Source: ${proseSourceHash(file)}`;

// git log is newest first. Include empty review commits: path-filtered history
// omits them, even though a chapter that needed no edits was still reviewed.
export function parseProseReviews(log) {
  const latest = new Map();
  for (const message of log.split('\0')) {
    const commit = message.match(/^\n?([a-f0-9]{40})$/m);
    const identity = message.match(/^Reviewed-Chapter: ([a-z0-9-]+)\/(\d+)$/m);
    const version = message.match(/^Prose-Review: (\S+)$/m);
    const source = message.match(/^Reviewed-Source: ([a-f0-9]{64})$/m);
    if (!identity || !version || !source) continue;
    const key = `${identity[1]}/${Number(identity[2])}`;
    if (!latest.has(key)) latest.set(key, { slug: identity[1], chapter: Number(identity[2]), version: version[1], source: source[1], commit: commit?.[1] });
  }
  return latest;
}
