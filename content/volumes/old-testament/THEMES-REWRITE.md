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

The Fable session decides at the page's first reading (below), and again on reading the dossier if the page is to be rewritten, under `PAGES.md` ("What earns a theme page," 2026-11-29 tests), and says which in the commit message and in the book's `BRIEF.md` ("Decided while writing"):

1. **Edited essay.** The page already reads as an essay about the Savior and its trouble is in a few stretches. It is edited in place and keeps every point it makes ("An edit," below).
2. **Rewritten essay.** The insight holds, or a better one is found in the dossier. Written start to finish by that session, under the six instructions and "How it reads." The new page replaces the old in place, under the same file name so its address and the chapter links stand; if the title or thesis changes enough that the file name misleads, rename it and add the old address to `content/redirects.yaml`.
3. **Reading path.** A real thread, but one the Church's sources already make in full. Cut to the reading-path form (`PAGES.md`, "An old-form page").
4. **Deleted.** No insight survives, and the chapter notes already carry the thread. **That no source joins the passages is never the reason** (`PAGES.md`, “A theme page may make connections of its own”: the connection needs no source, only the facts do). Numbers’ *Seek Not after Your Own Eyes* was deleted on that ground on 2026-12-03 and the author had it restored the same day (“these themes don't have to have external sources. These are opportunities to make new connections”; a chapter note cannot carry a thread that runs through five chapters). A page whose own connection is argued badly is rewritten, not deleted. Move into a note any sentence or reference the page had that no note has, delete the page and its ledger, and add the address to `content/redirects.yaml`.

Not every page has to survive. Forcing an essay is worse than cutting one (2026-11-29: "If there isn't anything new to add, we shouldn't try to force it").

## The pipeline for one page

Not every page needs writing again (the author, 2026-12-03, after the pilot's blind comparison preferred the old Job page for substance: "When each page's turn comes up for rewrite, we should make a pass and determine if it needs a rewrite from scratch or an update"). The pages are not sorted ahead of time; each is judged when its turn comes. **This section governs only this rewrite.** How a new theme page is written is `PAGES.md` and `PROCESS.md`, unchanged.

**The first reading.** One Opus agent is given the existing page and nothing else, and answers: the essay's one claim in a sentence; whether it left the reader with the Savior or with an argument, and where He goes missing; each stretch where it lost them, quoted; and whether the hard places are a few stretches or the whole page. The Fable session reads the page and the answers and decides:

- **Edit** when the reader can state the claim, the claim is about the Savior, and the trouble is in how the page speaks (hedges, first-person asides, Hebrew and lexicon detail, scholars named, pointers to other pages), however many stretches have it. A Savior who arrives late is mended in an edit by opening with Him and by moving each New Testament line up beside the passage it answers.
- **Rewrite** when the reader cannot state one claim, or the claim is about a pattern in the text and not about the Savior, or the argument itself does not hold once the manner is taken away.

The author accepted this rule on 2026-12-03, after the Job edit (“Yes, keep it”).
- **Reading path or deletion** as "What each page ends as" says.

**An edit** (no dossier):

1. **Editing** (the Fable session), on the existing page and ledger: cut or put in plain words the stretches the first reading named, move proof out of the prose into the ledger, drop hedges and first-person asides, replace any teaching manual cited (`STANDARDS.md` §1), and bring the page toward 2,000 words. It keeps every point the page makes; a point is cut only when the first reading shows a reader cannot follow it and no plainer wording saves it.
2. **Checks.** `node scripts/check-page.mjs <book> <file>` passes.
3. **The pair reader, and the review of what changed.** One Opus agent is given the old page and the edited one as A and B in random order, footnote marks removed, not told which is which (`git show <commit>:<path>` gives the old one): where each would lose a listener, what each leaves of the Savior, what each has that the other lacks, which is better and why. A `theme-reviewer` is given only the sentences whose claims changed and any new ledger rows. The editor repairs once, for both, restoring anything the pair reader shows was lost and matters.
4. **Codex's reading**, **chapter notes** and **commit**, as steps 5 to 7 of a rewrite.

**A rewrite**, as `PAGES.md` ("One mind writes it") and `PROCESS.md` describe, with these choices:

1. **Dossier** (`theme-researcher`, Sonnet). Start it with `node scripts/theme-dossier.mjs`, writing to `.cache/dossiers/<book>-<file>.md` (git ignores `.cache/`). The researcher is given the old page as one of its starting points, so the dossier carries what the old page cited, but the old page is not a draft: the writer reads the dossier, not the old prose.
2. **Writing** (the coordinating Fable session). Reads the whole dossier, confirms the outcome, and writes the page and its ledger from a blank file. Delete the old page and ledger from the tree first so nothing of the old form is inherited.
3. **Checks.** `node scripts/check-page.mjs <book> <file>` passes.
4. **Two readers of the same draft, then one repair.** The pair reader (as in an edit, step 3: old and new as A and B; it does the cold reader's work and the comparison in one reading) and the review (`theme-reviewer`, Opus, the whole page) both read the draft that passed the checks. The writer repairs once, for both: what the reviewer found, the places the pair reader was lost, and anything of the old page it shows was lost and matters. If a repair removes a whole section, the pair reading is run again.
5. **Codex's reading** (`codex-read.mjs`) of the repaired page, applied by the writer only where it keeps the pace.
6. **Chapter notes.** Reword the notes that point to the page so they say what it now argues (`node scripts/occurrences.mjs` or a grep for the page's address finds them); run `merge-sources.mjs <book> <file> --write`.
7. **Commit.** One page, one commit, so a session can stop between pages. The page carries `review: unread` (`PAGES.md`, "Where a page stands").

**What the readers are given.** These are the briefs used on the pilot; give them as they stand, changing only the paths.

*The first reader* (`general-purpose`, Opus; the existing page's path and nothing else):

> You are a reader, not an editor. Read one essay from a Latter-day Saint scripture study site, written to be understood by an ordinary adult member of the Church reading (or hearing) it once: `<path>`. Read only that file; open nothing else. Ignore the front matter and the `[@…]` citation marks. Report, plainly and briefly: (1) The essay's one claim, in a sentence. If you cannot state one claim, say so. (2) Did it leave you with the Savior, or with an argument about a text? What do you now know about Jesus Christ that you could tell someone else? Where does He first appear, and where does He go missing? (3) Every stretch that would lose a listener: the section heading and the first few words, and why (hedge, first-person aside, Hebrew or lexicon detail, a scholar named, a pointer to another page, a list where a scene should be, abstraction, repetition). (4) Are the faults ones of manner (how it speaks) or of matter (the argument does not hold together, or is about a pattern in the text and not about the Savior)? Say which, and why. (5) The three or four points that most deserve to survive any shortening.

*The pair reader* (`general-purpose`, Opus; the two blind copies and nothing else). Make the copies in the session's scratchpad, never in the repository: take the old page from `git show <commit>:content/<book>/themes/<file>.md` and the new one from the tree; from each remove the front matter (the first `---` block) and every `[@…]` mark; write them as `A.md` and `B.md` in an order chosen at random; write which is which to a key file outside the folder the reader is pointed at; and read the key only after the report is in.

> You are a reader, not an editor. Read two versions of one essay from a Latter-day Saint scripture study site, written to be understood by an ordinary adult member of the Church reading (or hearing) it once: `<A path>` and `<B path>`. Read only those two files; open nothing else. You are not told which is earlier or who wrote either. Footnote marks have been removed from both, so do not judge sourcing. Length by itself is neither a virtue nor a fault. Report, plainly and briefly: (1) For each version: after one reading, what do you know about Jesus Christ that you could tell someone else? Where does the Savior first appear, and are there long stretches without Him? (2) For each version: every place a listener would lose the thread (the section heading and the first few words, and why), including hedges, apologies, first-person asides and scholarly apparatus. (3) Anything of substance (a point, a scene, an argument, an answer to an objection) that one version has and the other lacks; say which has it. (4) Anything in either version that seems wrong, overstated, or not supported by the scripture it quotes; quote the sentence. (5) Which version would you rather be given to read, and how confident are you (low, medium, high)? One sentence why. (6) For the version you prefer: the three changes that would most improve it.

*The review of what changed* (`theme-reviewer`; an edit only). Tell it: the book, the page and the ledger; that this is not a full review, that the page was reviewed when it was first written and has now been edited in place; that `check-page.mjs` already passes and the build is not to be run again; that `git diff HEAD -- <page> <ledger>` shows what changed; and that it is to review only the sentences whose claim changed and the new or altered ledger rows. Then list those sentences yourself, each quoted, with what the old page said where a hedge or an attribution was dropped (the editor knows which sentences now say more than they did; the reviewer should not have to find them). Ask also for any ledger row that no longer matches a sentence, any citation mark with no row in its section, and any doctrinal misstatement the edit introduced (the roles of the Father and the Son; Jehovah as the premortal Christ; who pleads with whom). Ask for a short list of fixes only: the sentence, what is wrong, and the smallest rewording that makes it true; “fine” for the rest. It edits no file.

**No step waits for another page** (the author, 2026-12-03: "I'd like the next step to start as soon as possible"; "I want Fable to start on the next one while waiting"). Each page goes straight on through its own steps, and each dossier finishes on its own; nothing collects a set before moving. While a page is with its readers (step 4) or with Codex (step 5), the Fable session starts the next page, and returns to repair the earlier one as soon as its readings arrive, before going further with the new one. No more than two pages are open at once. The aim is an even cadence of spending on both sides, Claude's and Codex's, in place of bursts. This is the exception to "One stage at a time" (`AUTHORING.md`, 2026-11-10) for this rewrite.

**Pushing** (the author, 2026-12-03: not one push per page, "that's too much work on the cloudflare side"). Commits gather on the local `main` and are pushed once when a book's pages are all done, or at the end of a session's work if that comes first.

## Two token pools

Fable has its own allowance, separate from the one the other models draw on, and each refreshes on its own schedule. The plan uses them separately:

- **The shared allowance (Sonnet and Opus):** the first reading of each page in the book being worked on, and the dossier for each page it sends to a rewrite, a few pages ahead of the writing and no further. The pages are not sorted ahead of time.
- **The Fable refresh:** the decision at the first reading, the editing or writing, the one repair, Codex's findings and the notes, page after page in the order below, using the dossiers already built.
- **The shared allowance's refresh:** the first readings, pair readers, reviewers, and any dossiers not yet built. A dossier is built only once a page's first reading has said rewrite, so dossiers are no longer built far ahead.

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

**The blind comparison** (2026-12-03; old and new as A and B, one Opus and one Codex reader a pair, and an Opus and a Sonnet reader stating each essay's claim). Genesis: both preferred the rewrite, and both claim readers said the old page told them little of the Savior directly. Job: both found the rewrite easier to follow and the old page fuller; Opus preferred the old page, Codex the new. What the Job rewrite lost: that the reader stands where Eliphaz stood, spared because the Lord accepts another; that Job cannot save himself (40:14); and an answer to the objection that no mediator arrives in the book. The old Job page read as an essay already (written by Fable start to finish, 2026-11-11) and needed an edit, not a blank file. So the Job rewrite was set aside (it is commit `948627ca`), the old page restored and edited, and the first reading above added. Shorter is not better by itself (the author: "shortening an essay alone doesn't make it better"). The Genesis rewrite also dropped the duty to forgive others (D&C 64:10), which both blind readers missed; it was put back (commit `4c7fdd24`).

**The Job edit** (2026-12-03). The first reading of the old Job page said the hard places ran through every section and that the Savior was absent for two thirds of it, which by the rule as first written meant a rewrite. It was edited all the same, because every fault named was of manner, and the rule above was reworded from the result. The edit took the page from 4,120 words to 2,900 and kept every point; it did not reach 2,000, and was not forced to. The blind pair reader preferred the edited page to the old one (medium-high) and named what the edit had flattened: the reason behind “it is God he asks” at 16:21, the other sense of the word at 40:2, who finds Elihu’s ransom, and Job’s charge of injustice (9:22–24). All four were put back in the one repair. The changed-claims review found four overstatements and three stale ledger rows; Codex found fifteen points, most of them sources announced in the running text. The pair reader asked for a speaker for each quotation and Codex asked that sources not be announced; the answer to both is to say the thing in the page’s own words with the citation mark, and keep quotation marks for scripture. Cost: one Fable pass to edit and one to repair, with no dossier; first reading, Opus, 1 step; pair reader, Opus, 2 steps; changed-claims review, Opus, 10 steps; Codex, 19,000 tokens. That is about half the Fable work of a rewrite and none of the Sonnet research.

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

**Pages in hand when a session ended** (remove each line when its page is committed):

- **Numbers is done** (2026-12-03): *Between the Dead and the Living* edited, *Pray unto the LORD* rewritten, *Seek Not after Your Own Eyes* deleted in error (`f39c0299`), then restored at the author's word and rewritten from a blank page around the three things the Lord gave Israel to look at (the fringe, the serpent, the Star); the redirect is removed. **Deuteronomy** (four pages; first readings and verdicts at `.cache/dossiers/deuteronomy-first-readings.md`): done and pushed (2026-12-03): *Let It Suffice Thee*, *For He Is Thy Life* and *Speak Not Thou in Thine Heart* edited, *He Turned the Curse into a Blessing* rewritten. **Joshua and Ruth are done and pushed** (2026-12-03): *In the Midst of Israel* and *Ye Have No Part in the LORD* rewritten, *Thou Art a Near Kinsman* edited; *Rest Round About* is already a reading path and was left. **Judges is done and pushed** (2026-12-03): *Right in His Own Eyes* rewritten around the eyes thread. That finishes step 6 of the order. **Step 7 is under way** (2026-12-03): **2 Samuel, 1 Kings and 2 Kings are done**: *Would God I Had Died for Thee* and *Innocent Blood* edited, *A Hearing Heart* and *Out of His Sight* rewritten. **1 Chronicles is done**: *A Man of Rest* rewritten. **2 Chronicles is done**: *Seek My Face* and *With Him* edited, deeply. **Ezra is done**: both pages edited. **Nehemiah and Esther are done** (2026-12-03): *And Forsookest Them Not* rewritten from blank (the God of the prayer named as Christ from the opening; the thief’s “Lord, remember me” beside Nehemiah’s last prayer), *I and My People* edited (ends on the Advocate). **That finishes step 7 of the order; step 8 (the prophets, Jeremiah to Zechariah) is under way.** Fifteen essays are in it (*Scattered and Gathered*, *A Kingdom Never Destroyed* and *Mercy, Not Sacrifice* are already reading paths and are left). First readings are done for all thirteen (2026-12-03), each at `.cache/dossiers/<book>-<file>-first-reading.md`, and every one recommends a **rewrite**: in each the essay follows a word, a count or a pattern through the book and the Savior first becomes its subject in the last sections. **Jeremiah and Lamentations are done and pushed** (*Ye Shall Certainly Drink*, *Three Things Asked of the Lord*). **Ezekiel and Daniel are done and pushed** (*A Little Sanctuary*, *A New Heart and a New Spirit*, *A Man to Stand in the Gap*; *But If Not*, *Secrets Revealed, Words Sealed*). **Hosea, Joel, Amos, Micah, Haggai and Zechariah are done and pushed** (2026-12-04: *I Will Heal Their Backsliding*, *Out of Egypt Have I Called My Son*; *The Press Is Full*, formerly *Overflowing Vats*; *By Whom Shall Jacob Arise?*; *Until He Plead My Cause*; *Shall It Be Holy?*; *Every Pot in Jerusalem*, *I Am Returned with Mercies*). **Step 8 is finished, and with it every step in “Order of work”; no page is in hand.** What is left is “Done when” below: check each book's pages against it, move what remains true in this file to `PAGES.md`, and delete this file. Lessons from the last six pages: when the LORD of hosts speaks of another (“my servant the BRANCH,” Zech. 3:8; “my shepherd … my fellow,” 13:7), name the servant or shepherd as Christ and do not say the speaker there is Christ, so that no sentence makes one person both sender and sent; an unnamed speaker (Micah 7:7–10) is not made one man; a rule a priest states is not widened (Hag. 2:12 against Lev. 6:27); do not say the Lord acted before His people turned when the text shows they had begun (Hag. 1:12 before Zech. 1:1), only what He did not wait for; an arc that rests on a promise says whether it was kept (Matt. 28:16–17); an old proposed-sources file in `.cache/batch/<book>/proposed/` fails `check-sources` and is moved aside before the checks. Lessons from Daniel: “God” in a verse is not carried by the Bible Dictionary's Jehovah entry alone (find the verse's own tie, as Dan. 2:23 with 1 Ne. 19:10); do not make the Lord's right to do in the Old Testament what He did there rest on His later death; Codex cut a conference quotation that only restated the verses just quoted. Lessons from Ezekiel: commit a page with its own paths only (`git add content/<book>/…`) while another page of the same book is open; a first-reading batch of ten ran as one workflow of ten Opus readers in about two minutes. Lessons from Nehemiah and Esther: a reviewer told to read the verses on either side caught a posture (Esther stands to speak 8:5–6), an order of events (the thief before the sixth hour, the cry at the ninth) and a word the text never uses of Israel (“forsake”); a page built on one English word must check whom the text says it of. A Joseph Smith Papers page passes `check-sources` only with no `author` in its entry and `verseByVerse: false`. Earlier lessons from this step: the reviewer caught a page blurring the universal return for judgment with dwelling in God's presence (Hel. 14:17–18), saying we “begin” outside His presence, and saying more than a conference talk says; read the paragraph around every quotation from a talk. A stale file in `.cache/batch/<book>/proposed/` from a page's first writing can fail `check-sources` for a source the page no longer cites; set it aside.
- **A dossier is started without `--site all`** (2026-12-03): with it the Psalms dossier ran to 3,750 lines, most of them every use of “ransom” on the site. Tell the researcher to add under 300 lines and that it is the only researcher on the file; two wrote into the Psalms one at once.


## Done when

Every page in scope is an edited or rewritten essay, a reading path, or deleted with a redirect; each essay passes `check-page.mjs`, has had its first reading, its pair reader, its review and Codex's reading, runs about 1,500 to 2,000 words, and carries `review: unread`; the chapter notes that point to each page say what it argues; and this file is deleted, with anything that remains true moved to `PAGES.md` or `DECISIONS.md`.
