# Old Testament theme pages: the rewrite

A project note (the build ignores it). It holds the plan for rewriting the Old Testament's theme essays in the voice of `PAGES.md`, "How it reads." When the work is done, this file is deleted and what remains true is recorded where it applies (`DECISIONS.md`, "Process notes are temporary").

## Why

The author, 2026-12-03: the Old Testament's theme pages "are mostly very difficult and don't read like a cohesive essay. The themes and guides we've written for the New Testament are *much better* and I'd like to apply the same writing style to rewrite the themes in the Old Testament." `PAGES.md` already calls for this: pages written before 2026-11-30 are not models, and "each is rewritten this way when its turn comes." Their turn is now.

The model is Mark's *What He Could Not Do* (`content/mark/themes/what-he-could-not-do.md`), with Matthew's *The Price* as a second example. Read both before writing the first page of a session.

## Scope

- **In:** the 54 essays under `content/<book>/themes/`, outside the Gospels. Most run 2,300 to 4,200 words; the measure is 1,500 to 2,000 (`PAGES.md`, instruction 6).
- **Out:** the six reading paths (Genesis *The Covenant with Abraham*, Exodus *That I May Dwell among Them*, Joshua *Rest Round About*, Hosea *Keep Mercy and Judgment*, Jeremiah *Scattered and Gathered*, Daniel *The Kingdom That Shall Never Be Destroyed*), which are already in their short form.
- **Later, as a second phase:** the eleven Old Testament volume guides, all written before 2026-11-30, rewritten in the manner of the New Testament guides. Not part of this plan's order of work.

## What each page ends as

The Fable session that reads the page's dossier decides, under `PAGES.md` ("What earns a theme page," 2026-11-29 tests), and says which in the commit message and in the book's `BRIEF.md` ("Decided while writing"):

1. **Rewritten essay.** The insight holds, or a better one is found in the dossier. Written start to finish by that session, under the six instructions and "How it reads." The new page replaces the old in place, under the same file name so its address and the chapter links stand; if the title or thesis changes enough that the file name misleads, rename it and add the old address to `content/redirects.yaml`.
2. **Reading path.** A real thread, but one the Church's sources already make in full. Cut to the reading-path form (`PAGES.md`, "An old-form page").
3. **Deleted.** No insight survives, and the chapter notes already carry the thread. Move into a note any sentence or reference the page had that no note has, delete the page and its ledger, and add the address to `content/redirects.yaml`.

Not every page has to survive. Forcing an essay is worse than cutting one (2026-11-29: "If there isn't anything new to add, we shouldn't try to force it").

## The pipeline for one page

As `PAGES.md` ("One mind writes it") and `PROCESS.md` describe, with these choices for this rewrite:

1. **Dossier** (`theme-researcher`, Sonnet). Start it with `node scripts/theme-dossier.mjs`, writing to `.cache/dossiers/<book>-<file>.md` (git ignores `.cache/`). The researcher is given the old page as one of its starting points, so the dossier carries what the old page cited, but the old page is not a draft: the writer reads the dossier, not the old prose.
2. **Writing** (the coordinating Fable session). Reads the whole dossier, decides the outcome above, and for an essay writes the page and its ledger from a blank file. Delete the old page and ledger from the tree first so nothing of the old form is inherited.
3. **Checks.** `node scripts/check-page.mjs <book> <file>` passes.
4. **Two readers of the same draft, then one repair.** A cold reader (one Opus agent given only the page, no dossier, no ledger: where did it lose you, and did it leave you with the Savior or with an argument?) and the review (`theme-reviewer`, Opus) both read the draft that passed the checks. The writer repairs once, for both: what the reviewer found, and the cold reader's answer where it shows a real problem.
5. **Codex's reading** (`codex-read.mjs`) of the repaired page, applied by the writer only where it keeps the pace.
6. **Chapter notes.** Reword the notes that point to the page so they say what it now argues (`node scripts/occurrences.mjs` or a grep for the page's address finds them); run `merge-sources.mjs <book> <file> --write`.
7. **Commit.** One page, one commit, so a session can stop between pages. The page carries `review: unread` (`PAGES.md`, "Where a page stands").

**No step waits for another page** (the author, 2026-12-03: "I'd like the next step to start as soon as possible"; "I want Fable to start on the next one while waiting"). Each page goes straight on through its own steps, and each dossier finishes on its own; nothing collects a set before moving. While a page is with its readers (step 4) or with Codex (step 5), the Fable session starts the next page, and returns to repair the earlier one as soon as its readings arrive, before going further with the new one. No more than two pages are open at once. The aim is an even cadence of spending on both sides, Claude's and Codex's, in place of bursts. This is the exception to "One stage at a time" (`AUTHORING.md`, 2026-11-10) for this rewrite.

**Pushing** (the author, 2026-12-03: not one push per page, "that's too much work on the cloudflare side"). Commits gather on the local `main` and are pushed once when a book's pages are all done, or at the end of a session's work if that comes first.

## Two token pools

Fable has its own allowance, separate from the one the other models draw on, and each refreshes on its own schedule. The plan uses them separately:

- **This week, the shared allowance (Sonnet):** build the dossiers ahead of the writing, in the order below, as many as the week allows. A dossier does not go stale over a week or two. This is the step that makes the Fable week spend its tokens on writing alone.
- **This week, any Fable left:** the pilot (below).
- **The Fable refresh:** steps 2, 4's repair, 5 and 6, page after page in the order below, using the dossiers already built.
- **The shared allowance's refresh:** the cold readers, reviewers, and any dossiers not yet built.

Whether a subagent spawned from a Fable session counts against the Fable allowance or the shared one is to be checked on the pilot's `batch-usage.cjs` output, not assumed. If it counts against Fable, the reviewers are run from a separate, non-Fable session instead.

## The pilot

Two pages, through every step, before the rest (done; results below):

- **Job, *A Daysman Betwixt Us*** (4,120 words): one of the longest and hardest, the worst case.
- **Genesis, *"Forgive, I Pray Thee Now"*** (`brothers-reconciled`, 2,873 words): a typical page.

**Done 2026-12-03.** Both pages came out as rewritten essays and are committed on the local `main`, not pushed: Genesis at about 1,900 words (from 2,873), Job at 1,700 (from 4,120).

What it cost, from the transcripts (steps are model calls; "reread" is cached context sent again, charged at a fraction):

| Step | Model | Per page |
|---|---|---|
| Dossier | Sonnet | 51–58 steps, 36–54k written, 140–170k read fresh, 4–5M reread |
| Writing, repair, Codex's findings, notes, commit | Fable | about 25 steps, 42k written, 120k read fresh, 5.5M reread |
| Cold reader | Opus | 2 steps, 1–3k written, 26–58k read |
| Review | Opus | 16–18 steps, 29k written, 74–88k read fresh, about 1M reread |
| Codex's reading | Codex | one run of `codex-read.mjs` |

- **Each agent's transcript names its own model** (Sonnet for the researchers, Opus for the readers), so they are not charged as Fable. Whether the account's meters agree is the author's to confirm on the usage page.
- **How many pages a Fable refresh covers is not estimated yet**: the per-page figures above are known, the size of the allowance is not. The author reads the Fable meter before and after the next few pages and the line is drawn here.
- **Holding two pages open worked.** Job was drafted while Genesis was with its readers, and Genesis was repaired while Job was with its. The cost is in the "reread" column: the session carried both dossiers (about 850 lines) to the end. Clear the session between books, not between pages.

**The three readers found different things, so all three stay.** The cold reader found the shape (in Genesis the Savior was absent from the opening to the last third; in Job, where each plea was answered from the New Testament in its own section, He was not). The reviewer found the errors: twelve required fixes in Genesis and eleven in Job, among them four statements false to the text, a misread Hebrew word (the draft’s own mistake; the old page did not make it), and three doctrinally loose sentences. Codex, reading the repaired page, found sentences that claimed more than the paragraph before them had shown (seven and five; ten applied). Nothing one found was found by another. The cold reader is also the cheapest step by far.

**What the writer does differently from the first draft on:**

- The Savior is in every section, not only the opening and the end: each scene says what it shows of Him before the next begins.
- No teaching manual is cited, *Scripture Helps* included (`STANDARDS.md` §1). Both drafts cited it; the dossier's rows from a manual are finders. Say so in the researcher's brief.
- A Church footnote is credited by its citation mark, not announced in the sentence ("The Church's footnote says…"), and a scholar is not named unless the sentence needs the name.
- A claim about a word is a claim about the King James word unless the Hebrew has been checked across the book.
- Read the verses on either side of every verse the argument turns on (Job 9:34 before 9:35; Gen. 50:16 before 50:17; Gen. 36:6–7 after 33:17). Most of the reviewer's findings were of this kind.
- Ask for the dossier under 400 lines and say what to cut; Genesis came back at 539.

## Order of work

Pilot first. Then the books most read first, then the rest in canonical order. Within a book, the order on disk. Rewrite every page of a book before moving to the next, so the book's chapter notes are reworded in one pass.

1. **Pilot (done 2026-12-03):** Job *A Daysman Betwixt Us*; Genesis *"Forgive, I Pray Thee Now"*.
2. **Genesis:** *One in Another's Place*.
3. **Exodus** (4): *What Was Offered at Sinai*, *Speak Thou with Us*, *That Ye May Know That I Am the LORD*, *The Firstborn*.
4. **Psalms** (5): *My Portion for Ever*, *The Promised King and the Broken Crown*, *The Law and the Lost Sheep*, *The Savior Enters the Unanswered Prayer*, *Who Can Ransom a Life?*
5. **Job** (2 remaining): *He That Liveth, and Was Dead*, *My Servant Job*.
6. **Leviticus** (3), **Numbers** (3), **Deuteronomy** (4), **Joshua** (2), **Judges** (1), **Ruth** (1).
7. **2 Samuel** (1), **1 Kings** (1), **2 Kings** (2), **1 Chronicles** (1), **2 Chronicles** (2), **Ezra** (2), **Nehemiah** (1), **Esther** (1).
8. **Jeremiah** (1), **Lamentations** (1), **Ezekiel** (3), **Daniel** (2), **Hosea** (2), **Joel** (1), **Amos** (1), **Micah** (1), **Haggai** (1), **Zechariah** (2).

`node scripts/status.mjs` and `ls content/*/themes/` are the record of what is done; this list is not ticked.

## Done when

Every page in scope is a rewritten essay, a reading path, or deleted with a redirect; each essay passes `check-page.mjs`, has had its readers (step 4, as the pilot leaves it) and Codex's reading, runs about 1,500 to 2,000 words, and carries `review: unread`; the chapter notes that point to each page say what it argues; and this file is deleted, with anything that remains true moved to `PAGES.md` or `DECISIONS.md`.
