// Codex's own list of theme candidates for a finished book, or for several read together (author, 2026-10-13: “Send the
// list of Theme candidates to Codex. Ask it to review the list, propose some ideas of its own then return that list. I
// will review and approve the final list”; and “We should make this an automatic step at the end of a book
// generation”). batch-finish.mjs runs it once every chapter of the book is written; it can also be run by hand.
// The prompt was rewritten on 2026-11-29 with propose-themes' (the author found the written pages poor): a candidate
// is a new connection, wider than a shared word, that begins from a reader's question, and is given in the seven parts
// PAGES.md asks for (“Few, not many”). Codex reads the scripture text whole and the notes only where a candidate
// touches them, read-only, and judges any candidates already in THEME-CANDIDATES.md. Nothing is chosen until the
// author approves: the coordinator shows one combined list, and only the author's choice goes into THEME-CANDIDATES.md.
// With several books (the four Gospels, GOSPELS.md) the list goes to .cache/batch/<slugs joined by +>/reports/.
// Writes .cache/batch/<book>/reports/themes-codex.md; skipped if that file exists (--force to run again).
// Usage: node scripts/codex-themes.mjs <book> [<book>...] [--model <codex model>] [--force] [--print]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { findBook } from '../src/lib/books.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(n); return i < 0 ? false : (argv.splice(i, 1), true); };
const value = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const force = flag('--force'), print = flag('--print'), model = value('--model');
if (argv.length < 1) { console.error('Usage: node scripts/codex-themes.mjs <book> [<book>...] [--model <codex model>] [--force] [--print]'); process.exit(1); }
const books = [];
for (const a of argv) books.push(await findBook(ROOT, a));
const many = books.length > 1;
const key = books.map((b) => b.slug).join('+');
const names = books.map((b) => b.name).join(', ');
const scratch = path.join(ROOT, '.cache/batch', key);
const out = path.join(scratch, 'reports/themes-codex.md');
if (fs.existsSync(out) && !force && !print) { console.log(`Already written: ${path.relative(ROOT, out)} (--force to run again)`); process.exit(0); }
const leads = books.map((b) => path.join(ROOT, '.cache/batch', b.slug, 'theme-leads.md')).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8').trim()).join('\n') || '(none were reported)';
const each = (f) => books.map((b) => f(b.slug)).join(', ');
// The text as plain files, a chapter each: Codex's shell cuts long output short, and its first run on the Gospels
// (2026-11-29) read a truncated JSON file and rightly declined to propose anything.
const textDir = path.join(scratch, 'text');
for (const b of books) {
  const kjv = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/kjv', `${b.slug}.json`), 'utf8'));
  fs.mkdirSync(path.join(textDir, b.slug), { recursive: true });
  kjv.chapters.forEach((verses, i) => fs.writeFileSync(path.join(textDir, b.slug, `${String(i + 1).padStart(2, '0')}.txt`),
    `${b.name} ${i + 1}\n\n${verses.map((v, j) => `${j + 1} ${v}`).join('\n')}\n`));
}
const textRel = path.relative(ROOT, textDir);

const prompt = `You are helping choose theme pages for ${many ? `these books, read together: ${names}` : `the book of ${names}`}, on a Latter-day Saint scripture study site. You are working read-only in the site's repository. Edit nothing.

Read first:
- PAGES.md, "What earns a theme page" and "Where the meaning comes from".${many ? ' And content/volumes/new-testament/GOSPELS.md, the two bullets on theme pages.' : ''}
- The scripture text itself, whole and in order, before proposing anything: ${each((s) => `${textRel}/${s}/`)}, one plain-text file a chapter (01.txt, 02.txt, ...). Your shell cuts long output short, so read two or three chapters to a command and check that each chapter's last verse arrived; do not propose from a partial reading. Read it as a reader would, for what happens and what changes.
- Skim ${each((s) => `content/${s}/BRIEF.md`)} for the approach.
- Do not read every chapter's notes. Once you have a candidate, read the notes of the chapters it touches (content/<book>/chapters/NN.yaml) to see what the site already says. The chapters are written even if a brief's "State of the book" says otherwise.
- content/<book>/THEME-CANDIDATES.md and content/<book>/themes/, where they exist: candidates already proposed, chosen or written (don't propose those again; say briefly whether each earns a page).

What the author wants (2026-11-29). A theme page is the one place on the site where an AI reader may find a connection nobody has written down, one that helps a person understand the scriptures and draw closer to Jesus Christ. The author's words: "these themes is an opportunity for AI to find new connections"; "I don't want to replicate what other scholars/sources have done; we won't be adding anything new or helpful if we are just replicating what others have done"; "If there isn't anything new to add, we shouldn't try to force it just to create a theme." So:
- New. A connection you know as a commonplace of scholarship or of Church teaching is not a candidate, however good (Mark's two healings of the blind around the disciples' failures, John's "hour", Matthew's "God with us" at both ends). A new connection may stand on a known one if what it adds is its own and is the point of the page. Say honestly what you know has been said before.
- Wider than words. The author: "It should be broader than just connecting the specific words used in the original language." Look for what a person does or becomes across the book, a scene that answers an earlier scene, a question one passage asks and a later one answers, an order of telling that changes how a passage reads, what the Savior does in one place seen beside what He does in another. A shared Greek or Hebrew word may support a connection; a candidate whose whole case is a shared word is not one.
- From a reader's question. Begin from something a person reading the book would actually ask; the answer must be sayable in two or three plain sentences with no Greek or Hebrew.
- Told in scenes. The page is short (about 1,500 to 2,000 words) and tells its passages as scenes: three to five scenes in which something changes from the first to the last. An arc, not a list.
- About Christ Himself, and this is the test that ranks. The author: "how is this new theme or essay better connecting us to Jesus Christ Himself?" For each candidate you must be able to say, in one or two sentences that do not mention the arc, what the reader will know of Jesus Christ, or trust Him for, that they did not before. Being new is only a gate; rank by this. An arc that mostly shows how the author built his book leaves the reader admiring the author, and is the weak kind however new. In the essay He is the subject from the first paragraph.${many ? `
- One book's own: the shape one evangelist gives the story. Say which book and why the arc is not simply in all four. A subject that runs across all four is not a theme page.` : ''}
- No new doctrine, and nothing against what is revealed.
- Not forced. Propose nothing${many ? ' for a book' : ''} if nothing there is both new and worth a reader's time, and say so.

Leads the chapter reviewers reported (unsorted; most are topics, not arcs; use none unless it meets the tests above):
${leads}

Return, plainly:
1. Your proposals, ranked${many ? ', each headed with its book' : ''}: as many as are truly earned, a few at most${many ? ' for each book' : ''}. Give each in these seven parts:
   1. What the reader will know of Jesus Christ, or trust Him for, that they did not before: one or two sentences that do not mention the arc.
   2. The reader's question, in plain words.
   3. The answer, in two or three plain sentences.
   4. The scenes, three to five, in order, each with its reference and a line on what happens, and what changes from the first to the last.
   5. Where the same thing reaches a disciple's life now, as scripture and the prophets state it (name the verse or the teaching; never a question to the reader).
   6. Who has made this connection before, as far as you know and as far as you searched, and exactly what in it is new.
   7. The opening paragraph the essay would have: about 120 words, in the voice of a believer explaining it to a friend (content/hebrews/themes/faith.md is the model), beginning from the question and with Him as its subject, with no citation and at most one short quotation. The author will judge the candidate largely by this paragraph.
2. "Not recommended": the other arcs and leads you tested, one line each with the reason (already well known; a word-link only; no development; lives in one chapter; the notes already carry it).

The author will read your list and choose.`;

if (print) { console.log(prompt); process.exit(0); }
fs.mkdirSync(path.dirname(out), { recursive: true });
const run = spawnSync('codex', ['exec', ...(model ? ['-m', model] : []), '--sandbox', 'read-only', '--ephemeral', '-C', ROOT, '-o', out, '-'],
  { input: prompt, encoding: 'utf8', stdio: ['pipe', 'ignore', 'pipe'], maxBuffer: 64e6, timeout: 1800e3 });
if (run.status !== 0 || !fs.existsSync(out) || fs.statSync(out).size < 1500) { console.error(`codex exec ended with status ${run.status} and ${fs.existsSync(out) ? 'a' : 'no'} list`); process.exit(1); }
console.log(`Codex's theme list for ${names}: ${path.relative(ROOT, out)} (${fs.statSync(out).size} characters). Show it to the author; only their choice goes into THEME-CANDIDATES.md.`);
