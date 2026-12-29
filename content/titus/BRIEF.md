# Titus brief

Book-level decisions for the Epistle to Titus. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. Read `content/1-timothy/BRIEF.md` beside it: its conventions hold here, and what 1 Timothy explains is linked and not explained again.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Let's work on Timothy, Titus, and Philemon”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs titus` prints what the repository shows; the history is `git log -- content/titus`. What a script can't see:

- **The text.** `data/kjv/titus.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 3 chapters are written and reviewed** (2026-12-29), in one batch with nothing left open.
- **Its guide** is the volume's *Paul's Journeys and Letters*, section “After Acts” (`content/volumes/new-testament/guides/07-pauls-journeys.md`).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” The letter is short and looks like a list of duties. What a reader may miss is that each list is followed by its reason, and the reason is grace (2:11–14; 3:4–7). A reader's questions (a start, not a limit):

- *Who was Titus, and what was he doing in Crete?*
- *What does this word mean?* “Not accused of riot,” *gainsayers*, “the circumcision,” “a peculiar people,” “the washing of regeneration,” *heretick*.
- *Does Paul insult a whole people?* 1:12–13.
- *If works don't save us, why does he keep asking for them?* 2:14; 3:5, 8, 14. The letter's own question, and the thread of chapter 3.
- *How is this about Christ?* 2:11–14 and 3:4–7, two of the finest short summaries of the gospel in Paul's letters.
- *What does this have to do with me?* 1:15; 2:7–8, 11–12; 3:1–3, 8–9.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11), John S. Thompson's *New Testament Minute* chapter on Scripture Central among them. Few Latter-day Saint studies treat this letter alone. If nothing else answers a question and no reader would stop to ask it, leave the note out.

**A lesson from the two letters to Timothy** (2026-12-29): in 1 Timothy 15 of 123 parts, and in 2 Timothy 11 of 81, had only verse-by-verse commentaries behind them besides scripture, and nearly always the *Expositor's Greek Testament*. Most were notes on a Greek phrase or on what a word covers. For such a question open the lexicon (`thayer`), the Bible Dictionary, a Religious Studies Center or BYU study of the subject (not only of this letter), and a prophet's words on the principle before any of these commentaries. A note that then has only the commentary is kept if a reader would stop to ask its question, and otherwise left out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `titusorder` | 1 | Set in Order |
| `titusgrace` | 2–3 | The Grace That Teaches |

## Where each shared thing is explained in full

| Thing | Place |
|---|---|
| Who Titus was; Crete | 1 (`setting`) and 1:4–5; [[Gal. 2:3]], [[2 Cor. 7:6]] |
| Did Paul write it? | [[1 Tim. 1:1]]; not reopened here |
| Eternal life promised “before the world began”; God “that cannot lie” | 1:2; [[2 Tim. 1:9]], [[Eph. 1:4]] |
| “God our Saviour” | [[1 Tim. 1:1]]; here the title passes between the Father and the Son (1:3–4; 2:10, 13; 3:4, 6), said once at 1:3–4 |
| Elders “in every city”; elder and bishop | 1:5–7; [[1 Tim. 3:1]], [[Acts 20:28]] |
| “The husband of one wife” | [[1 Tim. 3:2]] |
| “They of the circumcision”; teaching for money | 1:10–11; [[Gal. 2:4]] |
| The Cretan prophet | 1:12–13 |
| Jewish fables; genealogies | [[1 Tim. 1:4]] (1:14 and 3:9 link there) |
| “Unto the pure all things are pure” | 1:15 (with the JST) |
| Older and younger, women and men | 2:1–8 |
| Servants who “adorn the doctrine” | 2:9–10; [[Eph. 6:5]] |
| Grace “hath appeared to all men,” and teaches | 2:11–12 (with the JST) |
| “That blessed hope”; “the great God and our Saviour Jesus Christ” | 2:13 |
| “A peculiar people” | 2:14; [[Ex. 19:5]], [[Deut. 14:2]] |
| Rulers and magistrates | 3:1; [[Rom. 13:1]] |
| “We ourselves also were sometimes foolish” | 3:3 |
| Mercy, “the washing of regeneration,” renewing by the Holy Ghost, justified by grace | 3:4–7 |
| “Careful to maintain good works” | 3:8, 14 |
| “A man that is an heretick” | 3:10 |
| Nicopolis; Zenas, Apollos | 3:12–13, only if a reader would ask |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** `bd-pauline-epistles` [75] puts it with 1 Timothy in an “interval of freedom” after the first imprisonment; `bd-titus` has Titus and Paul going together to Crete; Judd gives “ca. AD 60–64” (`judd-epistles-paul` [82], [84]). Acts tells of Paul at Crete only as a prisoner in a passing ship ([[Acts 27:8]]). **Proposed:** every chapter carries the same `when`: “Written about A.D. 60–65, near the time of 1 Timothy; the year and place are uncertain.”
- **Spelling of the reference.** `[[Titus 3:5]]`.
- **The Joseph Smith Translation** in the Church's edition: 1:15 (“let all things be pure”) and 2:11 (“which bringeth salvation to all men, hath appeared”), which the Greek supports (`williams-jst-epistles` [113]).
- **Greek** only where it pays off (`STANDARDS.md` §3). It may pay off at 2:11, 2:14 (“peculiar”) and 3:5 (“regeneration”).

## Contested and sensitive questions

- **1:12–13, “The Cretians are alway liars.”** Paul quotes one of their own poets. The question a reader asks is whether a prophet may speak so of a people. Say what the line is and who may have written it only if a source is read for it; say that Paul's purpose is that they “may be sound in the faith,” that he is ordaining Cretans to lead, and that 2:11 follows. Don't defend the insult and don't enlarge on it. 2 Ne. 26:33.
- **1:10, 14, “they of the circumcision,” “Jewish fables.”** Named teachers in the Church, not Jews. The convention is Acts' (`content/acts/BRIEF.md`, “‘The Jews,’ the Pharisees, the council”).
- **1:15.** Not a license: the verse is about people who called clean things unclean ([[1 Tim. 4:4]]; [[Mark 7:15]]; [[Rom. 14:14]]), and the JST's “let all things be pure” closes the other reading.
- **2:3–5, women.** “Teachers of good things” (2:3) belongs beside [[1 Tim. 2:12]]. “Obedient to their own husbands”: [[Eph. 5:22]] has the site's note; link it, and say in a sentence what prophets now teach (equal partners). “Keepers at home”: say what it meant, and don't turn it into a rule about work.
- **2:9–10, slaves.** As at [[Eph. 6:5]] and [[1 Tim. 6:1]]: two or three sentences and the links. `mickelson-slavery-nt` [30]–[31]. D&C 101:79.
- **2:13.** One person or two: “the great God and our Saviour Jesus Christ” can be read either way. Latter-day Saints have no difficulty with either (title page of the Book of Mormon; 2 Ne. 26:12). Say it in a sentence or two.
- **3:5–8, grace and works.** Both are in the same paragraph, and Paul sees no conflict. Agree with [[Eph. 2:8]]–10; 2 Ne. 25:23; Moro. 10:32–33. State it as the letter does; don't argue with other Christians.
- **3:5, “the washing of regeneration.”** Baptism, and the gift of the Holy Ghost: `larsen-baptism-nt`; Moses 6:59–60, 65; Mosiah 27:25; 3 Ne. 27:20; [[John 3:5]].
- **3:10, “reject.”** A divisive person, after two warnings, by way of [[Matt. 18:15]]–17. It licenses no one to shun family who have left the Church ([[2 Thes. 3:15]]).

## Restoration connections

Use each where the verse really meets it. Ether 3:12 and Enos 1:6 with 1:2; Alma 13:3 with 1:2; D&C 20:38–45 and 107:12 with 1:5; Alma 1:3–6, 20 with 1:11; 2 Ne. 26:29–31 with 1:11; D&C 121:45 with 1:15; Alma 34:33 or Moro. 10:32 with 2:11–12; 2 Ne. 31:20 with 2:13; Mosiah 18:23–24 or 1 Pet. 2:9 with 2:14; D&C 58:21–22 and the twelfth article of faith with 3:1; Mosiah 4:2, 11 or 3:19 with 3:3–4; Moses 6:59–60 and Mosiah 27:25 with 3:5; D&C 20:30–31 with 3:7; 2 Ne. 25:23 and Mosiah 5:2 with 3:8; 3 Ne. 11:29–30 with 3:9; D&C 20:80 or 42:88–89 with 3:10.

**The site's own notes to read, agree with and link:** those in the table above, and [[Luke 24:21]] and [[Ps. 135:4]] (which cite 2:14), [[Philip. 4:5]], [[Eph. 5:26]] (washing), [[A of F 1:12]]. Search the chapter files for `Titus` and the verse before writing its note.

## Sources for Titus

What was searched is in `content/1-timothy/BRIEF.md`; the four letters were surveyed together. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/44-1-and-2-timothy-titus-philemon`.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Titus at [84]; [85]–[88]).
  - `learn-me/church-first-century` (`strathearn-sears-first-century`; elders [41]–[42], bishops [45], women as teachers [39]).
  - `go-ye-all-world/same-organization-existed-primitive-church` (`underwood-same-organization`; Titus 1:5–7, elder and bishop, at [29]–[31]).
  - `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (`ellison-family-celibacy`; household codes [50], [53]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; [30]–[31]).
  - `new-testament-history-culture-society/baptism-new-testament` (`larsen-baptism-nt`; for 3:5).
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`; [113]).
- **Talks:** find them by the verse with `search-lds.mjs` and WebSearch: Uchtdorf, “The Gift of Grace” (Apr. 2015), for 2:11 and 3:5–8; one on being born again (Bednar, “Ye Must Be Born Again,” Apr. 2007) for 3:5.
- **The Church's reference works:** `bd-pauline-epistles` [75], [85]–[91], [100]; `bd-titus`; Bible Dictionary, “Crete,” “Grace,” “Peculiar” (check that the heading exists).
- **Greek:** `node scripts/greek.mjs titus <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/titus/<c>-<v>.htm`.
- **Verse by verse, opened last:** Thompson (`thompson-titus`†, `"verseByVerse": true`; John S. Thompson, *New Testament Minute: Titus*, ed. Taylor Halverson, Scripture Central, 2023; `https://scripturecentral.org/archive/books/book-chapter/titus`); the *Expositor's Greek Testament* (`egt-titus`†), the *Cambridge Bible* (`cambridge-titus`†), Ellicott (`ellicott-titus`†) and Meyer (`meyer-titus`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/titus/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

No theme page (author, 2026-12-29: “No themes”). The one shown was “A People of His Own” (1:12 answered by 2:14, 3:3 and 3:14). Momberg and Kok, “Constructing a Christ-centred identity” (*HTS Teologiese Studies* 81, 2025), already argues most of it.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs titus`; `PREVIEW=1` build with no warnings; `check-chapter.mjs titus <n>` for each chapter.
- **One batch:** 1–3 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `TIT`), `sole-commentary.mjs titus 1 2 3 --quiet` and `check-content.mjs titus --repeats`.
- Look for these across chapters: the same `when`; elder and bishop as 1 Timothy 3 has them; 1:12 neither defended nor enlarged on; grace and works held together the same way in 2 and 3.
