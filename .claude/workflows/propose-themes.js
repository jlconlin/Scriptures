export const meta = {
  name: 'propose-themes',
  description: 'Fable reads a finished book (or several, read together) and proposes theme pages for the author to choose from: new connections, and known insights the site should explain',
  whenToUse: 'All chapters of a book have passed review. write-chapters runs it when called with lastBatch: true, beside the illustration; run it by name otherwise. args: { book, books, known, leads, model }',
  phases: [{ title: 'Propose' }],
}
// args:
//   book    the book's slug
//   books   instead of book: several slugs read in one pass (the four Gospels, GOSPELS.md), so that an arc can be judged
//           one book's own. The report goes to .cache/batch/<slugs joined by +>/reports/themes-fable.md.
//   known   true for a book whose new connections were already proposed: only the second list (known insights) is made,
//           and it goes to themes-known-fable.md, so the earlier report is kept.
//   leads   optional: the chapter reviewers' theme leads (an array of strings); write-chapters passes them. Without
//           them the agent reads .cache/batch/<book>/theme-leads.md if it exists.
//   model   optional; 'fable' by default (author, 2026-10-14: finding the candidates and setting the outline are the
//           steps that need the bigger thinking: “Let's set Fable for that task”)
// One agent reads the scripture text whole and proposes theme pages in the seven parts PAGES.md asks for (“Few, not
// many”). The prompt was rewritten on 2026-11-29, after the author found the written pages poor: the old one asked
// for connections resting on a shared Hebrew word and for a “semi-academic essay,” and the pages came out as chains of
// quotations. Since 2026-12-31 it makes two lists: new connections, and known insights, what others have already seen
// (author, 2026-12-31: “Set up the step that proposes essays to offer known insights in every book”); PAGES.md, “A page
// that explains a known insight,” has the four tests. Codex's independent list (scripts/codex-themes.mjs) comes afterwards; the coordinator shows the author
// one combined list (AUTHORING.md, “Theme candidates at the end of a book”), and only the author's choice goes into
// THEME-CANDIDATES.md.
const books = args.books?.length ? args.books : [args.book]
const many = books.length > 1
const key = books.join('+')
const knownOnly = args.known === true || args.known === 'true'
const file = (who) => `.cache/batch/${key}/reports/themes-${knownOnly ? 'known-' : ''}${who}.md`
const out = file('fable')
const leads = args.leads?.length ? args.leads.map((l) => `- ${l}`).join('\n') : `(read ${books.map((b) => `.cache/batch/${b}/theme-leads.md`).join(', ')} if ${many ? 'any exists' : 'it exists'})`
const list = books.join(', ')

// The first list: connections nobody has written down.
const fresh = `LIST ONE: NEW CONNECTIONS

What the author wants (2026-11-29). A theme page is the one place on the site where an AI reader may find a connection nobody has written down, one that helps a person understand the scriptures and draw closer to Jesus Christ. The author's words: “these themes is an opportunity for AI to find new connections”; “I don't want to replicate what other scholars/sources have done; we won't be adding anything new or helpful if we are just replicating what others have done”; “If there isn't anything new to add, we shouldn't try to force it just to create a theme.” So:

- New. If you know the connection as a commonplace of scholarship or of Church teaching (Mark's two healings of the blind around the disciples' failures, John's “hour,” Matthew's “God with us” at both ends), it does not belong in this list, however good (it may belong in the second). A new connection may stand on a known one, if what it adds is its own and is the point of the page. Say honestly what you know has been said before; search (WebSearch) for your best candidates before you rank them, and report what you found. “New” means not found in what you searched.
- Wider than words. The author: “It should be broader than just connecting the specific words used in the original language.” Look for what a person does or becomes across the book, a scene that answers an earlier scene, a question one passage asks and a later one answers, something the book tells in an order that changes how a passage reads, what the Savior does in one place seen beside what He does in another. A shared Greek or Hebrew word may support a connection (node scripts/greek.mjs or scripts/hebrew.mjs, scripts/occurrences.mjs); a candidate whose whole case is a shared word is not one.
- From a reader's question. Begin from something a person reading the book would actually ask, and make sure the answer can be said in two or three plain sentences with no Greek or Hebrew. A candidate that starts from “these passages share something” and has no question behind it is the weak kind.
- Told in scenes. The page that comes of it is short (about 1,500 to 2,000 words) and tells its passages as scenes. A candidate needs three to five scenes that can be told, in which something changes from the first to the last. An arc, not a list.
- About Christ Himself, and this is the test that ranks. The author: “how is this new theme or essay better connecting us to Jesus Christ Himself?” For each candidate you must be able to say, in one or two sentences that do not mention the arc, what the reader will know of Jesus Christ, or trust Him for, that they did not before. Being new is only a gate; rank by this. An arc that mostly shows how the author built his book leaves the reader admiring the author, and is the weak kind however new. In the essay He is the subject from the first paragraph.${many ? `\n- One book's own. An arc must be the shape one evangelist gives the story; say which book, and say why the same arc is not simply in all four. A subject that runs across all four is not a theme page.` : ''}
- No new doctrine, and nothing against what is revealed. Facts (what a word means, what a custom was) will be checked against sources later; mark any your candidate depends on.
- Not forced. Propose nothing${many ? ' for a book' : ''} if nothing there is both new and worth a reader's time, and say so.

1. The candidates, ranked${many ? ', each headed with its book' : ''}: as many as are truly earned, a few at most${many ? ' for each book' : ''}; one strong page beats several thin ones. Give each in these seven parts:
   1. What the reader will know of Jesus Christ, or trust Him for, that they did not before: one or two sentences that do not mention the arc.
   2. The reader's question, in plain words.
   3. The answer, in two or three plain sentences.
   4. The scenes, three to five, in order, each with its reference and a line on what happens, and what changes from the first to the last.
   5. Where the same thing reaches a disciple's life now, as scripture and the prophets state it (name the verse or the teaching; never a question to the reader).
   6. Who has made this connection before, as far as you know and as far as you searched, and exactly what in it is new.
   7. The opening paragraph the essay would have: about 120 words, in the voice of a believer explaining it to a friend (content/hebrews/themes/faith.md is the model), beginning from the question and with Him as its subject, with no citation and at most one short quotation. The author will judge the candidate largely by this paragraph, so write it as well as you can.
2. “Considered and set aside”: the other arcs you tested, one line each with the reason (already well known, and then whether it is in the second list; a word-link only; no development; lives in one chapter; the notes already carry it).`

// The second list: what others have already seen.
const known = `${knownOnly ? 'KNOWN INSIGHTS' : 'LIST TWO: KNOWN INSIGHTS'}

Read PAGES.md, "A page that explains a known insight": it is the standard for this list, with its four tests. The author wants the site to be "my primary repository for reference and learning", so this list is for what readers have long seen in ${many ? 'these books' : 'this book'} and a reader of this site should not have to go elsewhere for. Being well known is no objection here. content/hebrews/themes/ holds nine such pages, and content/hebrews/THEME-CANDIDATES.md shows how short their proposals were.
- Start from what ${many ? 'each book is' : 'the book is'} known for: the subjects that teachers, prophets and scholars turn to it for, and the questions readers bring to it. Then keep what changes how several chapters read, brings together what is scattered, and leaves the reader knowing the Savior better.
- Report overlap; do not reject for it. The author decides whether a subject the site or a manual partly covers still deserves one page that answers the reader's question whole, and has chosen such pages. Notes spread over several chapters are scattered material, which a page may gather; a teaching manual that covers the subject is no reason to leave it out. Set a candidate aside only if it belongs to one passage, if another essay or guide on this site already does the whole job, if a single article does it so well that a link is enough, or if it does not leave the reader knowing the Savior better. Rank those with heavy overlap lower and say so.
- Check each against the chapter notes, so that the author chooses knowing what is there: node scripts/occurrences.mjs <book> "<word>" --site lists every note and page that has a word. In Hebrews three of nine candidates turned out to be mostly in the notes already, and it was found only after the choice was made.
- Look through the theme pages and guides of the other books too (content/*/themes/, content/*/guides/, content/volumes/*/guides/): where one covers part of the ground, say so.
- Use WebSearch to find who has explained it, and open what you name (STANDARDS.md §9 says where things can be read; node scripts/source.mjs '<url>' --find "words"). A teaching manual is a finder and is never cited.
- As many as are worth a page, about ten at most${many ? ' for each book' : ''}, ranked by what the reader will know of Jesus Christ. A short book may have one or none; do not fill the list.
Give each candidate in six parts, a few lines in all, with no opening paragraph:
   1. A plain working title and the passages it covers, in order.
   2. The reader's question, in plain words.
   3. The answer, in two or three plain sentences, and what the reader will know of Jesus Christ, or trust Him for.
   4. How it changes the way those chapters read.
   5. Whose insight it is: the two or more sources it would bring together, each with its URL and whether you opened it or only know of it, and any condition or harder teaching in them that the page must keep.
   6. What already covers it: the chapter notes, the site's other pages and the Gospel Library, named, and what the page would add. Say plainly if that is little.
Then “Considered and set aside”: the others you tested, one line each with the reason.`

const prompt = `Propose theme pages for ${many ? `these books, read together: ${list}` : `the book ${list}`}, on this Latter-day Saint scripture study site. ${knownOnly ? 'The new connections in it were proposed earlier; this time propose only pages that explain a known insight.' : 'Make two separate lists: new connections, and known insights. Each has its own test; do not let a candidate of one kind crowd out the other.'} Write your proposal to ${out} and edit nothing else.

Read first: PAGES.md, “What earns a theme page” (with “A page that explains a known insight”) and “Where the meaning comes from”${many ? '; content/volumes/new-testament/GOSPELS.md, the two bullets on theme pages' : ''}; then the scripture text itself, whole and in order, before proposing anything: ${books.map((b) => `data/kjv/${b}.json`).join(', ')}. Read the text as a reader would, for what happens and what changes, not as a list of verses to mine. Skim ${books.map((b) => `content/${b}/BRIEF.md`).join(', ')} for the approach. Do not read every chapter's notes: once you have a candidate, read the notes of the chapters it touches (content/<book>/chapters/NN.yaml) to see what the site already says, and content/<book>/THEME-CANDIDATES.md and content/<book>/themes/ if they exist.

${knownOnly ? '' : `${fresh}

`}${known}

The chapter reviewers reported these leads; most are topics, not arcs, and you need not use any of them:
${leads}

Write plainly${knownOnly ? '' : ', list one and then list two'}. The report is markdown with no hard wrapping: each paragraph and list item on one line.

Your final response is a short summary: how many you propose${knownOnly ? '' : ' in each list'}, their titles${many ? ' by book' : ''}, and which you think strongest.`

const report = await agent(prompt, { label: `themes:${key}`, phase: 'Propose', model: args.model ?? 'fable' })
return { report, file: out, next: `Show the author one combined list from ${out} and Codex's ${file('codex')} (AUTHORING.md, “Theme candidates at the end of a book”).` }
