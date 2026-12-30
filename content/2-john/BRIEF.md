# 2 John brief

Book-level decisions for the Second Epistle of John, a book of one chapter. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. **Read `content/1-john/BRIEF.md` first:** the author, the opponents and the shared sources are decided there.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, with the six other general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it. A key marked † is not in `content/sources.yaml` yet.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 2-john` prints what the repository shows; the history is `git log -- content/2-john`. What a script can't see:

- **The chapter is written, checked and reviewed** (2026-12-30), with nothing left open, and Codex has read it. One chapter, 13 verses; the text is `data/kjv/2-john.json`. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **A one-chapter book has one page**, so the `intro`, `heroQuote`, `divisions` and `beloved` of `book.yaml` are not shown. Whatever the reader needs from them belongs in the chapter's `setting`.
- **Its guide.** The Context link opens *The Roman World*, for its sections on households, where the Saints met, and on travel.

## What the chapter is for

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” The `setting` may take about 250 words (`STANDARDS.md` §3). It says what this is: a letter about as long as other papyrus letters of its time (`kraus-elect-lady`†, PDF page 4), from “the elder” to a lady and her children, with praise, one commandment, one warning, and a promise to visit. A reader's questions (a start, not a limit):

- *Who is “the elder”? Who is “the elect lady”?* Verse 1.
- *Who are the “deceivers”?* Verse 7.
- *Can I lose what I have worked for?* Verse 8.
- *What is “the doctrine of Christ”?* Verse 9.
- *Must I turn people away from my door?* Verses 10–11. The question most readers will bring.
- *Why so short?* Verse 12.

A few notes will do. Most of verses 5–7 is explained in 1 John, and a short chapter that says little and links well is right.

## Division

| Key | Chapters | Division |
|---|---|---|
| `twojntruth` | 1 | Walking in Truth |

## Where each shared thing is explained in full

| Thing | Place |
|---|---|
| Who wrote it; “the elder” | [[1 Jn. 1:1]]; here one clause and the link |
| The new commandment “from the beginning” (verse 5) | [[1 Jn. 2:7]] |
| Love is keeping His commandments (verse 6) | [[1 Jn. 5:3]], [[1 Jn. 2:3]] |
| Antichrist (verse 7) | [[1 Jn. 2:18]] |
| “Come in the flesh” (verse 7) | [[1 Jn. 4:2]] |
| Having the Father and the Son (verse 9) | [[1 Jn. 2:23]] |
| **The elect lady** | here, verse 1 |
| **“Walking in truth”** | here, verse 4 ([[3 Jn. 1:3]] links back) |
| **“A full reward”** | here, verse 8 |
| **“The doctrine of Christ”** | here, verse 9 |
| **Not receiving a false teacher** | here, verses 10–11 |
| Travelling preachers as guests | [[3 Jn. 1:5]]; here only what the warning needs |
| “Paper and ink,” “face to face” | here, verse 12 ([[3 Jn. 1:13]] links back) |

## Conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into the chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The `when` line:** “Written probably in the last third of the first century, about A.D. 70–100; the year and place are uncertain.” The same words as 1 and 3 John.
- **The writer** is “John” or “the elder.” The question is not reopened here.
- **The reference** is `[[2 Jn. 1:7]]`, chapter 1 always given.
- **No Joseph Smith Translation change** is printed in the Church's edition.
- **Greek** only where it pays off: the address in verse 1, and the greeting in verse 10. *You* changes from one person to several and back within the letter; it matters to who is addressed, and the English hides it.

## Contested and sensitive questions

- **Verse 1. “The elect lady.”** Two readings, both to be given fairly:
  - *A congregation*, spoken of as a woman, her “children” its members and her “elect sister” (verse 13) another congregation. `blumell-judd-pierce-hebrews` [60] calls this “the most common interpretation”; the *International Critical Commentary* argues for it.
  - *A real woman*, with the Saints who met in her house. In 2025 Lincoln Blumell, of BYU, argued that two Greek letters were lost in copying and that the letter was written “to Eclecte the lady,” a woman's name (`blumell-lady-eclecte`† [12]–[20]). Clement of Alexandria already said so ([8]), and the name is found in inscriptions ([20]). BYU's new rendition now translates it that way (`byu-2-john-rendition`†). The review in *Interpreter* says that most early manuscripts have the received text and that manuscripts with the longer reading begin in the eleventh century (`kraus-elect-lady`†, PDF page 6); its writer worked for Blumell and says so.
  - Joseph Smith read this verse to the Relief Society when it was organized, 17 March 1842. The minutes say that respect “was then had to the same thing,” and “why she was called an Elect lady is because, elected to preside” (`jsp-minutes-1842-03-17`† [1], image 4). He was explaining D&C 25:3, where the Lord calls Emma Smith “an elect lady.”
  - **Proposed:** lean to a real woman, as the simpler reading of a letter that has the same form as the one to Gaius; say that the congregation reading is still the common one and that the question isn't settled. Older works, `cambridge-2-john`† [4] among them, say it can't be decided. Don't call her a Relief Society president or say what office she held. *New Testament Minute* [113] raises that; leave it there.
- **Verse 8.** Greek manuscripts differ over “we” and “ye.” A clause, only if it helps. The warning is real, and the point is the “full reward.”
- **Verse 9. “The doctrine of Christ.”** What Christ taught, or the teaching about Christ: after verse 7, at least that He came in the flesh. [[2 Ne. 31:21]] and [[3 Ne. 11:31]]–40 use the phrase for faith, repentance, baptism, the Holy Ghost and enduring; [[Heb. 6:1]] has the site's note. Say what the phrase means here, then what the Book of Mormon gives under the same name. Don't claim that John had that list in mind. Brian K. Ashton, “The Doctrine of Christ” (Oct. 2016), cites this verse.
- **Verses 10–11. “Receive him not into your house.”** This is not a rule for treating family or friends who have left the Church or never joined it. The note must say so outright, because the verse has been read that way:
  - *Whom it is about.* Someone who comes to teach. “Cometh” “probably means more than a mere visit: it implies coming on a mission as a teacher” (`cambridge-2-john`† [31]).
  - *What the house was.* Travelling teachers lived on the Saints' hospitality, and the Saints met in houses. To take the man in and wish him well was to give him a base and a congregation (`marsh-twilight`† [70]).
  - *What “God speed” was.* The ordinary Greek greeting. Ellicott says that John doesn't forbid “terms of ordinary politeness” (`ellicott-2-john`† [68]).
  - *What limits it.* Cambridge again, on the same verse: “The greatest care will be necessary before we can venture to act upon the injunction,” and “Let us never forget the way in which the Lord treated Pharisees, publicans and sinners.” 3 Ne. 18:29–32 is the Lord's own rule: “ye shall not cast him out of your synagogues … for unto such shall ye continue to minister.” D&C 121:41–43.
  - Agree with [[Titus 3:10]], [[2 Thes. 3:14]] and [[1 Cor. 5:11]], which have the same caution. `general-handbook-32` is the source for what leaders do today; name no group.
  - This is the same man of whom 3 John complains that *he* is not received. [[3 Jn. 1:10]] is the other side, and a sentence on that helps: hospitality is the rule, and this is its exception.

## Restoration connections

- D&C 25:3 (the elect lady); D&C 50 and [[Moro. 7:16]]–17 (knowing a false teacher); D&C 93:24–28 (truth); 2 Ne. 31 and 3 Ne. 11 (the doctrine of Christ); D&C 6:13 and 64:33 (a reward for those who are not weary).
- Of the site's notes: [[John 13:34]], [[Titus 3:10]], [[2 Thes. 3:14]], [[1 Cor. 5:11]], [[Heb. 6:1]].

## Sources for 2 John

See the list in the 1 John brief; `biblehub.com/commentaries/<name>/2_john/1.htm` loads for the same commentaries. For this letter:

- `blumell-lady-eclecte`† (`https://rsc.byu.edu/winter-2026/lady-eclecte-rediscovering-lost-woman-new-testament`): the discovery told by the man who made it, for general readers. An advocate's account.
- `kraus-elect-lady`† (*Interpreter* 67, 71–78; the page `interpreterfoundation.org/journal/finding-the-elect-lady` has only the abstract, the text is at `https://cdn.interpreterfoundation.org/jnlpdf/kraus-v67-2025-71-78-PDF.pdf`): the book's argument and evidence, summarized.
- `blumell-kraus-johannine`† [107]–[118]: written before the discovery; good on women who had churches in their houses [113]–[114].
- `byu-2-john-rendition`† (`byustudies.byu.edu/online-book/the-second-epistle-of-john-a-new-rendition/2-john-1-132`).
- `sc-knowhy-782`†: Joseph Smith, Emma, and this verse [5], [9]–[12].
- `jsp-minutes-1842-03-17`† (`josephsmithpapers.org/paper-summary/minutes-and-discourses-17-march-1842/4`).
- `blumell-judd-pierce-hebrews` [60], [68]; `taylor-women-nt-world` (women and house churches; not opened for this survey); `ellison-jesus-humanity`†.
- Commentaries: *Cambridge* on verses 1 and 10, the fairest; the *International Critical Commentary* for the congregation reading; *Ellicott* for plain sense.
- `bd-john-epistles`† [3]: “The ‘elect lady’ addressed in it is nameless.” It and the new proposal disagree; say what each says.

**Not readable:** Blumell's book, *Lady Eclecte* (Fortress, 2025), was not found online. Cite the article and the review, not the book.

## Theme candidates

None chosen; proposed at the end, when all three letters can be read together.

## Checks after a change

- `node scripts/check-kjv.mjs 2-john`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 2-john 1`.
- **One batch:** chapter 1 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `2JN`), `source-spread.mjs 2-john --quiet` and `check-content.mjs 2-john --repeats`.
- Look for: the same `when` as 1 and 3 John; authorship, antichrist and docetism linked and not retold; both readings of the elect lady given fairly; verse 10 licensing no shunning.
