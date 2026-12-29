# 1 Timothy brief

Book-level decisions for the First Epistle to Timothy, and for what the three letters to Timothy and Titus share. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. `content/2-timothy/BRIEF.md` and `content/titus/BRIEF.md` hold what is their own and point here for the rest.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Let's work on Timothy, Titus, and Philemon”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 1-timothy` prints what the repository shows; the history is `git log -- content/1-timothy`. What a script can't see:

- **The text.** `data/kjv/1-timothy.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ, after one spelling was added to `fetch-kjv.mjs`).
- **All 6 chapters are written and reviewed** (2026-12-29), in one batch with nothing left open.
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose section “After Acts” tells what is and isn't known of Paul's last years.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” This is a letter of instructions from a senior leader to a younger one, and a Latter-day Saint reader meets familiar words in it (bishop, deacon, elder, the laying on of hands) that don't always mean what they mean now. It also holds the hardest verses about women in the New Testament. A reader's questions (a start, not a limit):

- *What was going wrong at Ephesus?* Say what the text shows (1:3–7; 4:1–3; 6:3–5, 20), and where it stops.
- *What does this word mean?* “Endless genealogies,” “the end of the commandment,” *shamefacedness*, *usurp authority*, “given to filthy lucre,” “the mystery of godliness,” *presbytery*, “widows indeed,” “double honour,” “science falsely so called.”
- *Is this how the Church is organized now?* Chapters 3 and 5. Say what was the same, what was different, and what isn't known.
- *How is this about Christ?* 1:12–17, 2:3–6, 3:16 and 6:13–16 are the letter's high points. `christ` takes each chapter's own words; 4 and 5 have less, and shouldn't be padded.
- *What does this have to do with me?* 1:5, 15–16; 2:1–4; 4:7–16; 5:1–8; 6:6–12, 17–19.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). **John S. Thompson's *New Testament Minute* chapters on Scripture Central are a verse-by-verse commentary**: they answer almost any question here in one call, and for that reason they are opened last, with the rest of that class. If nothing else answers a question and no reader would stop to ask it, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `timhouse` | 1–3 | The House of God |
| `timgodliness` | 4–6 | Exercise unto Godliness |

Chapter 3 ends with the reason for the letter (3:14–16), and 4:1 turns to what is coming and to Timothy himself.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The place named here explains the thing; every other chapter, in this letter and in 2 Timothy and Titus, says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Who Timothy was | 1:2; [[Acts 16:1]], [[Acts 16:3]]. His mother and grandmother are at [[2 Tim. 1:5]] |
| Why Paul wrote; the false teachers | 1 (`setting`), 1:3–4 |
| Did Paul write these letters? | 1:1, for all three |
| “God our Saviour” | 1:1 (2:3 and Titus link back) |
| Fables and endless genealogies | 1:4 ([[Titus 1:14]] and 3:9 link back) |
| “The end of the commandment is charity” | 1:5 |
| The law “not made for a righteous man” | 1:8–10; [[Gal. 3:24]] |
| Paul the chief of sinners | 1:13–16; [[Acts 9:1]] has the story |
| “This is a faithful saying” | 1:15 (3:1; 4:9; 2 Timothy and Titus link back) |
| Hymenæus and Alexander, “delivered unto Satan” | 1:20; [[1 Cor. 5:5]] |
| Prayer for kings | 2:1–2; [[Rom. 13:1]] |
| God's will to save everyone; the one Mediator; a ransom for all | 2:4–6 (with the JST) |
| Women's dress, learning “in silence,” authority; Adam and Eve; “saved in childbearing” | 2:9–15 |
| Bishops | 3:1–7; [[Philip. 1:1]] and [[Acts 20:28]] have the word and its history. [[Titus 1:7]] links here |
| “The husband of one wife” | 3:2 (3:12, 5:9 and [[Titus 1:6]] link back) |
| Deacons, and the women of 3:11 | 3:8–13; [[Acts 6:3]] |
| “The pillar and ground of the truth” | 3:15 (with the JST) |
| “The mystery of godliness” | 3:16 |
| “In the latter times some shall depart”; forbidding to marry; meats | 4:1–5; [[2 Thes. 2:3]] has the site's fullest note on the Apostasy |
| “Bodily exercise profiteth little” | 4:8 |
| “The Saviour of all men” | 4:10 |
| “Let no man despise thy youth” | 4:12 |
| The gift, prophecy, and the laying on of hands | 4:14 ([[2 Tim. 1:6]] links back) |
| Widows | 5:3–16 |
| Providing for one's own | 5:8 |
| Elders, “double honour,” accusations | 5:17–20; [[Deut. 25:4]] |
| “Use a little wine” | 5:23 |
| Servants and masters | 6:1–2, in brief; [[Eph. 6:5]] has the full note |
| Contentment; the love of money; the rich | 6:6–10, 17–19 |
| “A good confession” before Pilate | 6:13 |
| “Whom no man hath seen, nor can see” | 6:16 (with the JST) |
| “Science falsely so called” | 6:20 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** `bd-pauline-epistles` [75]–[76]: Paul “was set free from his first imprisonment in Rome,” and during “this interval of freedom 1 Tim. and the epistle to Titus were written,” this one “perhaps from Macedonia (1:3).” Judd heads all three letters “ca. AD 60–64” (`judd-epistles-paul` [82]); the Church's table has 64–65. **Proposed:** every chapter carries the same `when`: “Written about A.D. 60–65, perhaps from Macedonia; the year and place are uncertain.” The release from Rome is inference and tradition, not something the New Testament tells; say it that way, once, in chapter 1's `setting`, and link the guide's “After Acts.”
- **Did Paul write it?** Many scholars say that someone wrote these three letters in Paul's name, because of their vocabulary, their interest in Church offices, and journeys that don't fit Acts. `judd-epistles-paul` [85] answers that Paul used scribes and was writing late in life about new problems; `blumell-scribes` on scribes; `huntsman-embracing-paul`† [6], [10] on the assumption that the Church had no organization until after Paul. **Proposed:** one note at 1:1 states the question fairly and gives the site's reading, that the letters are Paul's; nowhere else is it reopened, and 2 Timothy and Titus link to it.
- **Offices then and now.** The convention is the one already on the site ([[Philip. 1:1]], [[Acts 20:28]]): the titles bishop and elder weren't sharply divided in these years, and the first clear evidence of one bishop over a congregation is early in the second century. Don't say that Timothy was “the bishop of Ephesus” as a fact; the New Testament never calls him that. The restored offices are described from the Doctrine and Covenants (D&C 20:38–67; 84:29–30; 107:68–74), beside Paul's and not read back into him.
- **Spelling of the reference.** `[[1 Tim. 2:5]]`, `[[2 Tim. 4:7]]`, `[[Titus 3:5]]`, `[[Philem. 1:16]]`, as the Church's edition has them.
- **The Joseph Smith Translation** has 2:4 and 2:15; 3:15–16; 5:10; 6:15–16 in the Church's edition (footnotes and appendix). `footnotes.mjs` for the chapter gives them; `williams-jst-epistles` [113], [160], [168], [178] discusses several. They matter at 2:4 (the Son “ordained to be a Mediator”), 2:15 (“they” for “she”), 3:15–16 and 6:16.
- **Greek** only where it pays off (`STANDARDS.md` §3). It pays off at 2:11–12 (*hēsuchia*, *authentein*), 3:11 (“wives” or “women”) and 6:20 (*gnōsis*).
- **Long chapters: save in pieces.** Every writer saves the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then adds two or three notes at a time by Edit.

## Contested and sensitive questions

- **2:9–15, women.** The most sensitive passage in these letters. Write it with the care the site has already used at [[1 Cor. 14:34]], [[1 Cor. 11:3]] and [[Eph. 5:22]], and agree with those notes.
  - *Silence* is *hēsuchia*, quietness; the same family of words is used of everyone in 2:2 (“a quiet and peaceable life”) and of idle workers in [[2 Thes. 3:12]]. `olson-submit-yourselves` [43].
  - Paul knew and praised women who prayed and prophesied, taught and labored ([[1 Cor. 11:5]]; [[Acts 18:26]]; [[Rom. 16:1]]–3; Titus 2:3). What prompted this instruction isn't known; something at Ephesus is likely (5:13; 2 Tim. 3:6), and say *likely*.
  - `ellison-family-celibacy` [10], [75]: Church leaders have lately chosen not to quote the verses, and some New Testament statements about family may reflect ancient attitudes. The JST changes “speak” to “rule” in 1 Corinthians and makes no such change here; don't claim it does.
  - What the Church teaches now is stated plainly from a prophet or apostle or Topics and Questions, “Women in the Church”; President Nelson, “A Plea to My Sisters” (opened). It isn't softened into “Paul didn't mean it,” and Paul isn't scolded.
  - **2:13–14, Eve.** Restoration scripture does not blame her: 2 Ne. 2:22–25; Moses 5:10–11; D&C 138:39; `oaks-plan-1993`. The note at [[Gen. 3:6]] has the full account: link it, and don't repeat it.
  - **2:15, “saved in childbearing.”** No one is saved or lost by whether she bears children. Give the two or three readings that matter in a sentence each (through the birth of the Child; brought safely through childbirth; saved in the calling the false teachers despised, 4:3), say that the sense is uncertain, and note the JST's “they.” Write it so that a woman who has no children isn't hurt by it.
- **2:4–6.** God wants everyone saved. He compels no one. “Ransom for all” has the site's notes at [[Job 33:24]] and the theme pages that cite 1 Tim. 2:5; `millet-mediator-new-covenant`. The JST distinguishes the Father and the Son; “one God” in 2:5 isn't a denial of it.
- **3:2, “the husband of one wife.”** Faithful in marriage. `judd-epistles-paul` [87] ties it to divorce and remarriage; `ellison-family-celibacy` [53] reads married “only once.” It isn't about the Church's own plural marriage, and one clause may say so.
- **3:11.** The Greek has no “their,” and the word means women or wives. Phebe at [[Rom. 16:1]]. Say what is open; claim no office.
- **4:1–5.** `jackson-nt-prophecies-apostasy` [24]–[29]: “the latter times” began in Paul's own generation. Judd [89] says the same. Paul's target is teachers who called marriage and food unclean. **No church is named or blamed**, and nothing is said that a Catholic friend would read as an insult. D&C 49:15–21 answers the same two errors nearly word for word, and is the best Restoration text for it. “Commanding to abstain from meats” and the Word of Wisdom: a reader will ask; D&C 89:12–13 and 49:18–19 settle it in a sentence.
- **4:10, “specially of those that believe.”** All are raised, and all are offered salvation; it is received by faith. 2 Ne. 9:21–22; D&C 76:40–44.
- **5:3–16, widows.** Paul sets out who the Church supports and who a family supports. `judd-epistles-paul` [90] and [166]; `frederick-divorce` [41], [145]; [[Acts 6:1]]; D&C 83:1–6 (“widows and orphans shall be provided for”) is the closest Restoration text. 5:11–13 is sharp about younger widows: say what worried Paul, and that it was these women in this place.
- **5:8** is often quoted. D&C 75:28; 83:2, 4; Mosiah 4:14. It isn't a verdict on a parent who can't find work.
- **5:23, wine.** Medicine in the ancient world; Timothy seems to have been drinking only water. The Word of Wisdom was given later, for this dispensation (D&C 89). Don't argue that the wine was grape juice.
- **6:1–2, slaves.** [[Eph. 6:5]] has the full note and [[Philem. 1:16]] the nearest thing to an answer. In two or three sentences: Paul doesn't defend it, the reason he gives is the Church's name, and D&C 101:79 says that it isn't right. Don't smooth it over.
- **6:10, money.** The *love* of money, and in Greek “a root of all kinds of evil.” `oaks-spirituality`† [41]. Jacob 2:17–19 with 6:17–19.
- **6:16.** People have seen God. The JST answers the difficulty: only one who has “the light and the hope of immortality dwelling in him.” `williams-jst-epistles` [168]; D&C 67:11; Moses 1:11.
- **6:20, “science.”** The word is *knowledge* in the English of 1611. It says nothing about modern science. `judd-epistles-paul` [86] on *gnosis*.

## Restoration connections

Use each where the verse really meets it. Moro. 7:47–48 with 1:5; Alma 36:12–21 or Mosiah 27:28–31 with 1:13–16; D&C 134 or the twelfth article of faith with 2:1–2; 2 Ne. 26:24–33 and Moses 1:39 with 2:4; 2 Ne. 2:27 and Alma 42:15 with 2:5–6; Moses 5:10–11 with 2:14; D&C 20:38–60 and 107:68–74 with 3:1–13; D&C 123:12 or 84:19–21 with 3:15–16; Mosiah 3:5–10 with 3:16; D&C 49:15–21 with 4:1–5; 1 Ne. 8:37 or 2 Ne. 31:20 with 4:8; D&C 46 and the fifth article of faith with 4:14 (`sc-knowhy-693`); D&C 42:88–92 and 121:41–44 with 5:1, 19–20; D&C 83 with 5:3–16; D&C 42:43 with 5:23; D&C 20:22 or Alma 7:11–13 with 6:13; Alma 29:3 or D&C 6:7 with 6:6–10; Jacob 2:17–19 and Mosiah 4:16–26 with 6:17–19.

**The site's own notes to read, agree with and link:** those in the table above, and [[Acts 19:33]] (Alexander), [[Acts 20:29]], [[1 Cor. 7:1]], [[1 Cor. 16:10]], [[Eccl. 5:15]], [[Job 9:33]], [[Luke 10:7]], [[Luke 13:24]], [[A of F 1:5]]. Search the chapter files for `1 Tim` and the verse before writing its note.

## Sources for 1 Timothy

Searched for the four letters together: `search-lds.mjs` for some thirty of their words and questions; the KnoWhys on each chapter; BYU Studies' *Come, Follow Me* page for them (lesson 43); Scripture Central's archive and *Interpreter*, by web search; the *Scripture Helps* chapter and its endnotes; the Bible Dictionary. Nothing in *Interpreter*'s journal treats these letters by themselves. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/44-1-and-2-timothy-titus-philemon`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; the three letters at [82]–[92], the best short walk through them; notes [160]–[168]).
  - `learn-me/church-first-century` (`strathearn-sears-first-century`; elders [41]–[42], bishops [45], deacons [47], teachers [39], house churches [55]).
  - `go-ye-all-world/same-organization-existed-primitive-church` (`underwood-same-organization`; bishops, elders and deacons at [28]–[32]).
  - `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (`ellison-family-celibacy`; [10], [50]–[54], [75], [146]).
  - `new-testament-history-culture-society/women-world-new-testament` (`taylor-women-nt-world`; [38]–[41], [64]–[65]).
  - `go-ye-all-world/submit-yourselves-unto-lord` (`olson-submit-yourselves`; [43]).
  - `new-testament-history-culture-society/nonverbal-communication-new-testament` (`calabro-nonverbal`; lifting up hands [33]–[39]; laying on of hands [64]–[67]; washing feet [72]).
  - `sperry-symposium-classics-new-testament/new-testament-prophecies-apostasy` (`jackson-nt-prophecies-apostasy`; [24]–[29]).
  - `household-god/marriage-divorce-remarriage-new-testament-world` (`frederick-divorce`; widows [41], [145]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; 6:1–2 at [30]–[31]).
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`).
  - `new-testament-history-culture-society/mediator-new-covenant` (`millet-mediator-new-covenant`).
  - `vol-16-no-1-2015/prophetic-use-pauline-epistles-1970-2013` (`farnsworth-prophetic-use-pauline`; how apostles have used 4:12).
- **Others opened:** Huntsman, “Embracing Paul's Epistles” (`huntsman-embracing-paul`†, `byustudies.byu.edu/online-book/essential-tools-for-understanding-the-new-testament/embracing-pauls-epistles`); KnoWhy 693 on the Articles of Faith; KnoWhy 696, “What Is the Mystery of Faith?” (3:8–9; `sc-knowhy-696`†); the *New Rendition* of each letter at BYU Studies, a translation, for a hard English verse.
- **Talks:** Oaks, “Spirituality” (`oaks-spirituality`†, 1985/10/spirituality; 6:10 at [41]); Nelson, “A Plea to My Sisters” (2015/10/a-plea-to-my-sisters); Maxwell, “Content with the Things Allotted unto Us” (2000/04; for 6:6; search it by “contentment”); Quentin L. Cook, “Bishops—Shepherds over the Lord's Flock” (Apr. 2021; found, not opened). Find more by the verse with `search-lds.mjs` and WebSearch: Holland or Hinckley on 4:12.
- **The Church's reference works:** `bd-pauline-epistles` [75]–[84], [100]; `bd-timothy`; `bd-bishop`; `bd-elders`; Bible Dictionary, “Ministry.”
- **Greek:** `node scripts/greek.mjs 1-timothy <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/1_timothy/<c>-<v>.htm`.
- **Verse by verse, opened last:** Thompson (`thompson-1-timothy`†, `"verseByVerse": true`; John S. Thompson, *New Testament Minute: 1 Timothy*, ed. Taylor Halverson, Scripture Central, 2023; `https://scripturecentral.org/archive/books/book-chapter/1-timothy-0`, whose outline gives each passage's paragraphs); the *Expositor's Greek Testament* (`egt-1-timothy`†), the *Cambridge Bible* (`cambridge-1-timothy`†), Ellicott (`ellicott-1-timothy`†) and Meyer (`meyer-1-timothy`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/1_timothy/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

No theme page (author, 2026-12-29: “No themes”). The one shown was shared with 2 Timothy, whose brief describes it; this letter's part was 5:19–21 beside 6:13, the rules for a fair hearing beside the trial before Pilate.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 1-timothy`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 1-timothy <n>` for each chapter.
- **One batch:** 1–6 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `1TI`), `sole-commentary.mjs 1-timothy 1 2 3 4 5 6 --quiet` and `check-content.mjs 1-timothy --repeats`.
- Look for these across chapters: the same `when`; authorship raised once; bishop and elder described the same way in 3 and 5; 2:9–15 in agreement with 1 Corinthians and Ephesians; no church named at 4:1–3; “God our Saviour” explained once.
