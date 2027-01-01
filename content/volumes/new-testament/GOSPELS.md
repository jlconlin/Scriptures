# The four Gospels: what their briefs share

A project note (the build ignores it). It holds what the author has decided about Matthew, Mark, Luke and John together; each Gospel's `BRIEF.md` points here for these and keeps only its own questions. All four are written and live; this file governs any later change to them. The guides are in `GUIDES.md` beside this file.

## What the author decided

- **Every chapter answers its own reader's questions** (2026-11-20: “the purpose is to anticipate questions a reader might have, and answer those questions”). A story told in more than one Gospel is explained in each of them, in that Gospel's wording: a reader in Matthew 14 finds what the feeding of the five thousand means in Matthew 14, not a link to Mark 6. This is not how Chronicles is written beside Samuel and Kings, where a parallel passage points to the earlier note. Some repetition between the Gospels is accepted.
- **Organized by book and chapter, as every New Testament book is.** A harmony is a guide (`GUIDES.md`), never the way the text is arranged.
- **Each account also answers what only its reader would ask:** what this evangelist adds, leaves out or places differently, where a source says what it means (why John alone has the boy with the loaves; why Matthew counts the men “beside women and children”).
- **A link is for going further, never for the answer.** Each section names the other tellings of its story. Background too long for a note is in a volume guide.
- **The research is shared; the answers are not** (“How a story's research is shared,” below). When a story's file changes, the notes written from it are repaired: `node scripts/stories.mjs --stale` lists them.
- **The table of parallels is the author's own chronology, not the Church's:** `Appendices/Chronology.tex` in the author's repository `jlconlin/WitnessesofChrist` (naming it here is the author's choice), converted by `scripts/chronology.mjs` (`DEVELOPMENT.md`). The original stays the master, and nothing in it is changed before the author has seen the list. It may appear on the site, but **never at the original's level of detail**: the harmony guide shows the consolidated stories and nothing finer.
- **Anticipate the reader's questions, find answers to them, and cite what answers** (2026-11-20). A note that retells the verse, or passes on what a source happens to say about it, is cut.
  - **Any source that answers the question is cited,** for history as well as doctrine: Talmage, the Bible Dictionary and Ellicott included. Where a newer study corrects an older work, the newer leads and the note says so; where sources disagree, the note says that plainly and still gives one clear answer.
  - **Not every source for every chapter.** Don't hunt for more to add to a note that is answered, and don't open a work because it covers the chapter.
  - **Don't always go to the same source first.** Take the question to where it is best answered; for most, that is the Latter-day Saint studies or the ancient source. The Bible Dictionary is not the first place to look, and a brief to a writer never names one work first.
  - **Talmage was opened last,** for what he says that the others do not. Since 2026-12-29 the rule for every book is a variety of sources, not an order for commentaries; and **a source is cited for what it adds:** `STANDARDS.md` §4 rules 11 and 12, which came from these books.
  - **No count of any source in the rules or the checks** (“I hate adding a count as it feels artificial”). After a batch the coordinator looks at how often each source appears and tells the author if one dominates: a measurement, never a target given to a writer.
  - **Matthew stays as written,** though Talmage is its only outside source in 36 notes (2026-11-21).
- **Why one source keeps coming to carry a book** (2026-11-22). It was Talmage in Matthew, Brown in Luke, Ellicott in John: each fix named the work, and the pull moved to the next of its kind, because such a commentary answers any question in one call while the studies take searching. So what is watched is how much a book leans on any one work, while it is being written (`scripts/source-spread.mjs`), not after the book.
- **The outside commentary of last resort is Ellicott's *Commentary for English Readers*,** in Keil's place: last, one voice, where nothing nearer answers. The *Expositor's Greek Testament* is a second voice on a point of wording. Meyer is allowed but is mostly argument with other critics. Edersheim's *Life and Times of Jesus the Messiah* may be used for a Jewish custom, with the caution stated that it leans on rabbinic writings later than Jesus's day.
- **A theme page follows an arc that is this Gospel's own.** `PAGES.md` (“What earns a theme page”) holds in full, but its two tests about Christ pass every candidate here, so the others do the sorting: a connection the reader would not see chapter by chapter, something that changes from the first passage to the last, a thesis argued from the text. The arc is the shape this evangelist gives the story (examples of the kind, not proposals: “God with us” at [[Matt. 1:23]] and “I am with you alway” at [[Matt. 28:20]]; Mark's two healings of blind men on either side of the disciples' failures to understand, [[Mark 8:22]] to [[Mark 10:52]]; John's “hour,” not yet come from Cana until [[John 12:23]]). These three are well known to scholars, so they are not new connections; one could be proposed as a page that explains a known insight, if it passes the four tests for those (`PAGES.md`, 2026-12-31). A subject that runs across all four is not a theme page: it would be a doctrinal harmony, a volume page that is not planned (`GUIDES.md`).
- **Theme candidates are proposed once, after all four are written,** in one pass that reads all four, since only then can an arc be judged a Gospel's own. `propose-themes` and Codex's review of candidates do not run at the end of each of these books; each is run once with all four named (`books: ['matthew', 'mark', 'luke', 'john']`; `codex-themes.mjs matthew mark luke john`). The pass reads the scripture text of all four whole and the notes only for the chapters a candidate touches: the four books' notes together are too long for one reader, and an arc is found in the text.
- **The four images are one set** (approved 2026-11-25). No one is drawn, Christ included: each shows a place just after He has been there, by what He left or changed, at an hour from its own verses. All four briefs carry the same `look:` word for word, Exodus's realistic gouache, so the New Testament leaves the Old Testament's house style. What each shows is in its `visual.yaml`.
- **A saying Jesus gave on more than one occasion stays two stories** (2026-11-20). Luke has sayings of the Sermon on the Mount in later chapters (the Lord’s Prayer in Luke 11, “consider the lilies” in Luke 12, and others), and the author’s chronology has each as its own event. They are not joined to Matthew 5–7 in `stories.yaml`, they share no research file, and the harmony shows them apart. Each chapter’s `parallels` lists the other place by hand, with a note ending “said on another occasion” (`stories.mjs` does not print these lines); Matthew 5–7 have them, and Luke’s chapters get the matching lines when they are written.

## How a story's research is shared

For the writer, the checker and the reviewer of a Gospel chapter. Where this differs from an agent's own instructions, this holds: a writer may write the research files named here, and “say a thing once” does not apply between two Gospels' accounts of one story.

- **The stories** are `stories.yaml` beside this file: the author's chronology gathered into 165 stories, each with its verses in each Gospel. `node scripts/stories.mjs <gospel> <chapter>` prints a chapter's stories, where else each is told, its research file, and the `parallels` lines for the chapter file.
- **Read every account before writing your questions:** `node scripts/stories.mjs <id> --text` prints them all. What a reader of your chapter asks often comes from what the other accounts have and yours does not.
- **A story told in more than one Gospel has a research file,** `stories/<id>.yaml` beside this file. A story told in one Gospel has none: its research is the chapter's own ledger.
- **If the file exists, read it before you research.** Its findings are another writer's reading and save you the search, not the reading: a finding you use is opened again with `source.mjs` (the page is cached) and goes into your chapter's own ledger as a row of yours, as `STANDARDS.md` §5 requires. A finding you find wrong or thin you correct in the file, with your chapter in its `by`, and say so in your report; the notes already written from it are then repaired by the coordinator (`node scripts/stories.mjs --stale`).
- **If the file does not exist, you write it** once your research is done: what you read that bears on the story in any Gospel, not what is only your own chapter's wording.
- **The file holds findings and quotations, never prose for a note.** Each writer writes from their own Gospel's wording, so that a later note is not a copy of an earlier one.
- **Your chapter answers its own reader in full.** Explain the story in your notes even where another Gospel's chapter already has; a `[[reference]]` to the other account is for going further. Then answer what only your reader would ask: what this evangelist adds, leaves out or places differently. That an account has or lacks a detail is what the verses say and needs no row; what the difference means needs a source, or is left unsaid.
- **Fill the chapter's `parallels`** with the other tellings of its stories, from the lines `stories.mjs` prints.
- **Where the story falls in the author's chronology** (its `period`) may be said in `setting` or `when` as the order this site follows, never as settled fact where the Gospels differ.

```yaml
# content/volumes/new-testament/stories/<id>.yaml
story: the-feeding-of-the-five-thousand
differences:   # what the accounts themselves show, each with its verses; the text is the evidence
  - 'Only John says the loaves were a lad’s ([[John 6:9]]) and that the crowd would have made Jesus a king ([[John 6:15]]).'
findings:      # what was read: a ledger row (STANDARDS.md §5) without `where`, and who added or last corrected it
  - claim: 'Short statement of the fact'
    key: a-key-in-sources-yaml
    url: 'https://…'
    quote: 'Verbatim, about 40 words at most'
    by: matthew 14
open:          # questions a reader of another account will ask that you did not research
  - 'Why does Mark say the people sat down in ranks, by hundreds and by fifties ([[Mark 6:40]])?'
```

## State

`node scripts/status.mjs` prints where each Gospel stands. What it can't see:

- **The grouping into 165 stories** (`stories.yaml`) is written by hand from here on, and the author has not read it (`OPEN-QUESTIONS.md`, N6). Every event lies whole inside one story. Where the grouping took a side: the Sermon on the Mount is six stories, and Luke's sermon on the plain a seventh; a story follows the author's placement where the Gospels differ (two rejections at Nazareth; the anointing at Bethany in the last week, with John 12:1–11); what the chronology gives twice is in two stories (Matthew 11:25–30, Matthew 10:1–4).
- **`chronology.yaml`,** the full detail, is on disk and ignored by git until the author answers N8. `chronology.mjs` writes it and no script reads it; the site and the writers use `stories.yaml`.
- **Two gaps in the tooling.** `batch-commit.mjs` does not commit the story files, so the coordinator commits `content/volumes/new-testament/stories/` after a batch. And no script confirms a story file's quotations on their pages: a finding is confirmed only when a chapter uses it, in that chapter's own ledger.
- **Long chapters are saved in pieces:** seven of Matthew's writers were stopped with “Output blocked by content filtering policy” before saving. The remedy is in `.claude/agents/chapter-writer.md` (“Work in few steps”).
- **Not written:** guide 3 (daily life) and the harmony (`GUIDES.md`).
