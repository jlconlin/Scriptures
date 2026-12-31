export const meta = {
  name: 'propose-themes',
  description: 'Fable reads a finished book (or several, read together) and proposes new connections that would make theme pages, for the author to choose from',
  whenToUse: 'All chapters of a book have passed review. write-chapters runs it when called with lastBatch: true, beside the illustration; run it by name otherwise. args: { book, books, leads, model }',
  phases: [{ title: 'Propose' }],
}
// args:
//   book    the book's slug
//   books   instead of book: several slugs read in one pass (the four Gospels, GOSPELS.md), so that an arc can be judged
//           one book's own. The report goes to .cache/batch/<slugs joined by +>/reports/themes-fable.md.
//   leads   optional: the chapter reviewers' theme leads (an array of strings); write-chapters passes them. Without
//           them the agent reads .cache/batch/<book>/theme-leads.md if it exists.
//   model   optional; 'fable' by default (author, 2026-10-14: finding the candidates and setting the outline are the
//           steps that need the bigger thinking: “Let's set Fable for that task”)
// One agent reads the scripture text whole and proposes theme pages in the seven parts PAGES.md asks for (“Few, not
// many”). The prompt was rewritten on 2026-11-29, after the author found the written pages poor: the old one asked
// for connections resting on a shared Hebrew word and for a “semi-academic essay,” and the pages came out as chains of
// quotations. Codex's independent list (scripts/codex-themes.mjs) comes afterwards; the coordinator shows the author
// one combined list (AUTHORING.md, “Theme candidates at the end of a book”), and only the author's choice goes into
// THEME-CANDIDATES.md.
const books = args.books?.length ? args.books : [args.book]
const many = books.length > 1
const key = books.join('+')
const out = `.cache/batch/${key}/reports/themes-fable.md`
const leads = args.leads?.length ? args.leads.map((l) => `- ${l}`).join('\n') : `(read ${books.map((b) => `.cache/batch/${b}/theme-leads.md`).join(', ')} if ${many ? 'any exists' : 'it exists'})`
const list = books.join(', ')

const prompt = `Propose theme pages for ${many ? `these books, read together: ${list}` : `the book ${list}`}, on this Latter-day Saint scripture study site. Write your proposal to ${out} and edit nothing else.

Read first: PAGES.md, “What earns a theme page” and “Where the meaning comes from”${many ? '; content/volumes/new-testament/GOSPELS.md, the two bullets on theme pages' : ''}; then the scripture text itself, whole and in order, before proposing anything: ${books.map((b) => `data/kjv/${b}.json`).join(', ')}. Read the text as a reader would, for what happens and what changes, not as a list of verses to mine. Skim ${books.map((b) => `content/${b}/BRIEF.md`).join(', ')} for the approach. Do not read every chapter's notes: once you have a candidate, read the notes of the chapters it touches (content/<book>/chapters/NN.yaml) to see what the site already says, and content/<book>/THEME-CANDIDATES.md and content/<book>/themes/ if they exist.

What the author wants (2026-11-29). A theme page is the one place on the site where an AI reader may find a connection nobody has written down, one that helps a person understand the scriptures and draw closer to Jesus Christ. The author's words: “these themes is an opportunity for AI to find new connections”; “I don't want to replicate what other scholars/sources have done; we won't be adding anything new or helpful if we are just replicating what others have done”; “If there isn't anything new to add, we shouldn't try to force it just to create a theme.” So:

- New. If you know the connection as a commonplace of scholarship or of Church teaching (Mark's two healings of the blind around the disciples' failures, John's “hour,” Matthew's “God with us” at both ends), it is not a candidate, however good. A new connection may stand on a known one, if what it adds is its own and is the point of the page. Say honestly what you know has been said before; search (WebSearch) for your best candidates before you rank them, and report what you found. “New” means not found in what you searched.
- Wider than words. The author: “It should be broader than just connecting the specific words used in the original language.” Look for what a person does or becomes across the book, a scene that answers an earlier scene, a question one passage asks and a later one answers, something the book tells in an order that changes how a passage reads, what the Savior does in one place seen beside what He does in another. A shared Greek or Hebrew word may support a connection (node scripts/greek.mjs or scripts/hebrew.mjs, scripts/occurrences.mjs); a candidate whose whole case is a shared word is not one.
- From a reader's question. Begin from something a person reading the book would actually ask, and make sure the answer can be said in two or three plain sentences with no Greek or Hebrew. A candidate that starts from “these passages share something” and has no question behind it is the weak kind.
- Told in scenes. The page that comes of it is short (about 1,500 to 2,000 words) and tells its passages as scenes. A candidate needs three to five scenes that can be told, in which something changes from the first to the last. An arc, not a list.
- About Christ Himself, and this is the test that ranks. The author: “how is this new theme or essay better connecting us to Jesus Christ Himself?” For each candidate you must be able to say, in one or two sentences that do not mention the arc, what the reader will know of Jesus Christ, or trust Him for, that they did not before. Being new is only a gate; rank by this. An arc that mostly shows how the author built his book leaves the reader admiring the author, and is the weak kind however new. In the essay He is the subject from the first paragraph.${many ? `\n- One book's own. An arc must be the shape one evangelist gives the story; say which book, and say why the same arc is not simply in all four. A subject that runs across all four is not a theme page.` : ''}
- No new doctrine, and nothing against what is revealed. Facts (what a word means, what a custom was) will be checked against sources later; mark any your candidate depends on.
- Not forced. Propose nothing${many ? ' for a book' : ''} if nothing there is both new and worth a reader's time, and say so.

The chapter reviewers reported these leads; most are topics, not arcs, and you need not use any of them:
${leads}

Write, plainly:
1. Your proposals, ranked${many ? ', each headed with its book' : ''}: as many as are truly earned, a few at most${many ? ' for each book' : ''}; one strong page beats several thin ones. Give each in these seven parts:
   1. What the reader will know of Jesus Christ, or trust Him for, that they did not before: one or two sentences that do not mention the arc.
   2. The reader's question, in plain words.
   3. The answer, in two or three plain sentences.
   4. The scenes, three to five, in order, each with its reference and a line on what happens, and what changes from the first to the last.
   5. Where the same thing reaches a disciple's life now, as scripture and the prophets state it (name the verse or the teaching; never a question to the reader).
   6. Who has made this connection before, as far as you know and as far as you searched, and exactly what in it is new.
   7. The opening paragraph the essay would have: about 120 words, in the voice of a believer explaining it to a friend (content/hebrews/themes/faith.md is the model), beginning from the question and with Him as its subject, with no citation and at most one short quotation. The author will judge the candidate largely by this paragraph, so write it as well as you can.
2. “Considered and set aside”: the other arcs you tested, one line each with the reason (already well known; a word-link only; no development; lives in one chapter; the notes already carry it).

Your final response is a short summary: how many you propose, their titles${many ? ' by book' : ''}, and which you think strongest.`

const report = await agent(prompt, { label: `themes:${key}`, phase: 'Propose', model: args.model ?? 'fable' })
return { report, file: out, next: `Show the author one combined list from ${out} and Codex's .cache/batch/${key}/reports/themes-codex.md (AUTHORING.md, “Theme candidates at the end of a book”).` }
