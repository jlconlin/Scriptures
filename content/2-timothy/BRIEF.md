# 2 Timothy brief

Book-level decisions for the Second Epistle to Timothy. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. Read `content/1-timothy/BRIEF.md` beside it: its conventions hold here, and what the first letter explains is linked and not explained again.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Let's work on Timothy, Titus, and Philemon”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 2-timothy` prints what the repository shows; the history is `git log -- content/2-timothy`. What a script can't see:

- **The text.** `data/kjv/2-timothy.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ, after two spellings were added to `fetch-kjv.mjs`).
- **All 4 chapters are written and reviewed** (2026-12-29), in one batch with nothing left open.
- **Its guide** is the volume's *Paul's Journeys and Letters*, section “After Acts” (`content/volumes/new-testament/guides/07-pauls-journeys.md`).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” This is a man's last letter, to someone he calls his son. Its best-known lines are quoted without their setting, and the setting is most of their force. A reader's questions (a start, not a limit):

- *What was happening to Paul?* Say what the text shows (1:8, 15–17; 2:9; 4:6, 9–18), and where it stops.
- *What does this word mean?* “Stir up the gift,” “a sound mind,” “that good thing which was committed unto thee,” “entangleth himself,” “rightly dividing,” “form of godliness,” “silly women,” “given by inspiration of God,” “throughly furnished,” “itching ears,” “ready to be offered.”
- *How is this about Christ?* 1:9–10; 2:8–13; 3:15; 4:8, 17–18. He is the one who stayed when the others left (4:16–17).
- *What does this have to do with me?* 1:5–8; 2:2, 15, 22–25; 3:14–17; 4:2–8.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11), John S. Thompson's *New Testament Minute* chapter on Scripture Central among them. If nothing else answers a question and no reader would stop to ask it, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `timunashamed` | 1–2 | Be Not Ashamed |
| `timfinished` | 3–4 | The Course Finished |

## Where each shared thing is explained in full

| Thing | Place |
|---|---|
| Paul's last imprisonment | 1 (`setting`), with the guide's “After Acts” linked |
| Did Paul write it? | [[1 Tim. 1:1]]; not reopened here |
| Lois and Eunice; faith handed down in a family | 1:5 (3:14–15 links back); [[Acts 16:1]] |
| Stirring up the gift; the laying on of hands | 1:6; [[1 Tim. 4:14]] |
| The spirit of fear | 1:7 |
| Not ashamed | 1:8, 12, 16 |
| Called “before the world began” | 1:9; [[Eph. 1:4]], [[Titus 1:2]] |
| Christ “hath abolished death” | 1:10 |
| “All they which are in Asia” turned away | 1:15; [[Acts 20:29]] |
| Onesiphorus | 1:16–18 |
| Faithful men who teach others | 2:2 |
| Soldier, athlete, farmer | 2:3–6 |
| “If we be dead with him”: the faithful saying; “he cannot deny himself” | 2:11–13; [[1 Tim. 1:15]] for the formula |
| “Study to shew thyself approved”; “rightly dividing the word of truth” | 2:15 |
| Hymenæus and Philetus: “the resurrection is past already” | 2:17–18; [[1 Cor. 15:12]] |
| Vessels of honor | 2:20–21; [[Rom. 9:21]] |
| Correcting gently; “recover themselves out of the snare” | 2:24–26 |
| “In the last days perilous times shall come” | 3:1–5; [[1 Tim. 4:1]] |
| “A form of godliness” | 3:5; [[JS—H 1:19]] |
| “Silly women”; “ever learning” | 3:6–7 |
| Jannes and Jambres | 3:8; [[Ex. 7:11]] |
| What Paul suffered at Antioch, Iconium and Lystra | 3:11, in a sentence; [[Acts 14:19]] |
| “All scripture is given by inspiration of God” | 3:15–17 (with the JST) |
| “Itching ears” | 4:3–4; [[Isa. 30:10]] |
| “Do the work of an evangelist” | 4:5; [[Acts 21:8]], [[Eph. 4:11]] |
| “Ready to be offered”; the good fight; the crown | 4:6–8; [[Philip. 2:17]], [[1 Cor. 9:24]]–25 |
| Demas, Luke, Mark | 4:10–11; [[Col. 4:10]], [[Col. 4:14]] |
| The cloak, the books and the parchments | 4:13 |
| Alone at the first hearing; the Lord stood with him; the lion | 4:16–18; [[Acts 28:30]] |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** From Rome, in prison (1:17): `bd-pauline-epistles` [92], “written during Paul's second imprisonment, shortly before his martyrdom.” Judd heads the letters “ca. AD 60–64” and says that the setting “seems to be Paul's second imprisonment in Rome” (`judd-epistles-paul` [82], [91]). **Proposed:** every chapter carries the same `when`: “Written from prison in Rome, shortly before Paul's death, about A.D. 64–65.”
- **Paul's death** is told by tradition, not by the New Testament. The guide's “After Acts” has it: link it, and say no more than one clause.
- **The last letter.** `judd-epistles-paul` [91], “probably the last letter we have from the apostle.” Keep the *probably*.
- **Spelling of the reference.** `[[2 Tim. 4:7]]`.
- **The Joseph Smith Translation** in the Church's edition: 3:16 and 4:2 (footnotes).
- **Greek** only where it pays off (`STANDARDS.md` §3). It may pay off at 1:7 (“sound mind”), 2:15 (“study,” “rightly dividing”) and 3:16 (*theopneustos*).
- **Long chapters: save in pieces.** Every writer saves the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then adds two or three notes at a time by Edit.

## Contested and sensitive questions

- **1:7, fear.** Paul doesn't say that a fearful person lacks faith, and an anxious reader shouldn't be told so: “a sound mind” isn't a promise about mental illness. `uchtdorf-perfect-love`† [43]; `scott-live-by-faith`† (check the speaker) [10]–[11].
- **1:9, “not according to our works.”** Grace, as at [[Eph. 2:8]] and [[Titus 3:5]]: link, and don't argue it again. “Before the world began” is premortal: Alma 13:3; D&C 138:53–56; [[Eph. 1:4]].
- **1:12, “against that day.”** What was committed: Paul's own soul, or the gospel entrusted to him (1:14). Say both, and prefer one with a reason.
- **1:16–18.** Whether Onesiphorus had died isn't said. A Latter-day Saint reader may think of prayer for the dead; the text doesn't settle it, so say no more than that.
- **2:11–13.** “If we deny him, he also will deny us” beside “if we believe not, yet he abideth faithful.” The second is about what He is, not a promise that nothing matters. [[Matt. 10:33]]; D&C 82:10; Peter denied Him and was forgiven ([[Luke 22:61]]).
- **2:19, 20–21.** A person can “purge himself.” Vessels aren't fixed from birth: agree with [[Rom. 9:21]].
- **3:1–7, the last days.** `jackson-nt-prophecies-apostasy` [26], [30]–[32]: the last days had begun for Paul, who tells Timothy to turn away from such people (3:5), and apostles have read the verses of our own time too (`farnsworth-prophetic-use-pauline`). Say both. Don't list modern examples for each vice, and don't aim any at a group of people.
- **3:5** is quoted by the Lord in the First Vision ([[JS—H 1:19]]). **No church is named or blamed.** The JS—H note has what was meant.
- **3:6, “silly women.”** Paul is naming people the teachers preyed on, not describing women: 1:5 has just praised two. `taylor-women-nt-world` [64]–[65] is frank about the word. Say it kindly.
- **3:16, “all scripture.”** The scriptures Timothy knew “from a child” were the Old Testament. The verse doesn't say that the Bible is without error or complete: JST “given by inspiration of God, is profitable”; the eighth article of faith; 2 Ne. 29:10–14; D&C 68:4. State it without scoring a point against other Christians.
- **4:6–8.** Joseph Smith and other Latter-day Saints have loved these verses; don't collect who quoted them. The crown isn't for Paul alone (4:8): “all them also that love his appearing.”
- **4:14, Alexander.** “The Lord reward him according to his works”: Paul leaves him to God, and in 4:16 he asks that the others be forgiven. Whether he is the Alexander of [[Acts 19:33]] or [[1 Tim. 1:20]] isn't known.

## Restoration connections

Use each where the verse really meets it. Enos 1:1, Alma 56:47–48 or 1 Ne. 1:1 with 1:5 and 3:15; D&C 60:2–3 or 88:81–82 with 1:6; Moro. 8:16 and D&C 50:41 or 6:36 with 1:7; Mosiah 18:9 or 1 Ne. 8:26–28 with 1:8; Alma 13:3 with 1:9; Mosiah 16:7–9 and Morm. 7:5 with 1:10; Mosiah 18:18–20 or Alma 17:2–3 with 2:2; D&C 121:7–8 or Alma 36:3 with 2:3, 10; Alma 17:2 and D&C 11:21–22 with 2:15; Mosiah 5:7–8 with 2:19; D&C 38:42 with 2:21; D&C 121:41–44 and Alma 36:24 with 2:24–26; D&C 45:26–35 or Morm. 8:26–41 with 3:1–5; 2 Ne. 9:28–29 with 3:7; 2 Ne. 25:23–26 and Alma 37:8 with 3:15–17; D&C 68:4 with 3:16; Hel. 13:26–28 with 4:3–4; Enos 1:27, 2 Ne. 33:6–7 or Moro. 10:34 with 4:6–8 (other men's last words); Alma 26:11–12 or 1 Ne. 17:3 with 4:17.

**The site's own notes to read, agree with and link:** those in the table above, and [[Acts 14:22]], [[Acts 15:38]], [[Acts 18:2]] (Prisca and Aquila), [[Acts 28:20]], [[Ps. 142:4]], [[Rom. 8:15]], [[Luke 5:10]] (taken alive, with 2:26). Search the chapter files for `2 Tim` and the verse before writing its note.

## Sources for 2 Timothy

What was searched is in `content/1-timothy/BRIEF.md`; the four letters were surveyed together. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/44-1-and-2-timothy-titus-philemon`.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; [82]–[85], [91]–[92], the lion at [168]).
  - `new-testament-history-culture-society/life-apostle-paul` (`frederick-life-of-paul`; the end of Paul's life at [70]–[72]).
  - `sperry-symposium-classics-new-testament/new-testament-prophecies-apostasy` (`jackson-nt-prophecies-apostasy`; [26], [30]–[33]).
  - `new-testament-history-culture-society/women-world-new-testament` (`taylor-women-nt-world`; Prisca [38]–[39], Lois and Eunice [41], 3:6 at [65]).
  - `new-testament-history-culture-society/nonverbal-communication-new-testament` (`calabro-nonverbal`; laying on of hands [64]–[67]).
  - `learn-me/church-first-century` (`strathearn-sears-first-century`; evangelist [35]) and `go-ye-all-world/same-organization-existed-primitive-church` (`underwood-same-organization`; evangelist [38]).
  - `go-ye-all-world/paul-witness-work-god` (`gibbons-paul-witness`).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; “the servant of the Lord,” 2:24, at [46]).
  - `vol-16-no-1-2015/prophetic-use-pauline-epistles-1970-2013` (`farnsworth-prophetic-use-pauline`; 3:1–7 in general conference).
  - `vol-11-no-1-2010/latter-day-saint-perspective-biblical-inerrancy` (found, not opened; for 3:16).
- **Talks opened:** Uchtdorf, “Perfect Love Casteth Out Fear” (`uchtdorf-perfect-love`†, 2017/04/perfect-love-casteth-out-fear; 1:7 at [43]); “Live by Faith and Not by Fear” (2007/10/live-by-faith-and-not-by-fear; [10]–[11]; read the speaker's name from the page). Find more by the verse with `search-lds.mjs` and WebSearch: Holland or Nelson on enduring for 4:7, and a talk on the scriptures for 3:15–17.
- **The Church's reference works:** `bd-pauline-epistles` [92]–[100]; `bd-timothy`; Bible Dictionary, “Jannes,” “Evangelist,” “Mark,” “Luke” (check that the heading exists).
- **Greek:** `node scripts/greek.mjs 2-timothy <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/2_timothy/<c>-<v>.htm`.
- **Verse by verse, opened last:** Thompson (`thompson-2-timothy`†, `"verseByVerse": true`; John S. Thompson, *New Testament Minute: 2 Timothy*, ed. Taylor Halverson, Scripture Central, 2023; `https://scripturecentral.org/archive/books/book-chapter/2-timothy`); the *Expositor's Greek Testament* (`egt-2-timothy`†), the *Cambridge Bible* (`cambridge-2-timothy`†), Ellicott (`ellicott-2-timothy`†) and Meyer (`meyer-2-timothy`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/2_timothy/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

No theme page (author, 2026-12-29: “No themes”). The one shown was “The Judge Who Stood in the Dock” (Christ the judge of 4:1 and 4:8 is the one who stood beside Paul in court, 4:17, and had been tried Himself, 1 Tim. 6:13). A check of the commentaries first found most of its steps already made: Maclaren (1:12; 4:17), Ellicott (4:8), the *Pulpit Commentary* and Plummer (4:16–17). Not found: the letter read whole as one court speaking toward another. Stott, Towner, Marshall, Knight, Mounce and Kelly could not be opened. What was worth keeping is in chapter 4's note on verse 17 and its `christ`.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 2-timothy`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 2-timothy <n>` for each chapter.
- **One batch:** 1–4 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `2TI`), `sole-commentary.mjs 2-timothy 1 2 3 4 --quiet` and `check-content.mjs 2-timothy --repeats`.
- Look for these across chapters: the same `when`; Paul's imprisonment told once; Lois and Eunice explained once; the last days read both ways; no church named at 3:5; 3:16 with nothing said against anyone's Bible.
