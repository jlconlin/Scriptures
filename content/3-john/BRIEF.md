# 3 John brief

Book-level decisions for the Third Epistle of John, a book of one chapter. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. **Read `content/1-john/BRIEF.md` first:** the author and the shared sources are decided there.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, with the six other general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it. A key marked † is not in `content/sources.yaml` yet.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 3-john` prints what the repository shows; the history is `git log -- content/3-john`. What a script can't see:

- **The chapter is written, checked and reviewed** (2026-12-30), with nothing left open, and Codex has read it. One chapter, 14 verses; the text is `data/kjv/3-john.json`. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **A one-chapter book has one page**, so the `intro`, `heroQuote`, `divisions` and `beloved` of `book.yaml` are not shown. Whatever the reader needs from them belongs in the chapter's `setting`.
- **Its guide.** The Context link opens *The Roman World*, for its sections on households and on travel.

## What the chapter is for

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” The `setting` may take about 250 words (`STANDARDS.md` §3). It has a story to tell, and the reader needs it before verse 1: travelling Saints came to a town; Gaius took them in; Diotrephes refused them and put out of the church those who would have helped; now “the elder” writes to Gaius, and Demetrius comes with a good name. A reader's questions (a start, not a limit):

- *Who are these three men?* Verses 1, 9, 12.
- *Is verse 2 a promise of health and money?* It is a wish at the head of a letter.
- *Who are “the brethren” and “strangers,” and why did they take nothing from the Gentiles?* Verses 5–8.
- *What had Diotrephes done, and how could a local man refuse an Apostle?* Verses 9–10.
- *What does this show about the Church at the end of the first century?* Verses 9–10.
- *What does this have to do with me?* Verses 4, 8, 11: joy in others' faithfulness; those who can't go can help those who do; whom to imitate.

A few notes will do.

## Division

| Key | Chapters | Division |
|---|---|---|
| `threejnhelpers` | 1 | Fellowhelpers to the Truth |

## Where each shared thing is explained in full

| Thing | Place |
|---|---|
| Who wrote it; “the elder” | [[1 Jn. 1:1]]; here one clause and the link |
| “Walk in truth” (verses 3–4) | [[2 Jn. 1:4]] |
| “Hath not seen God” (verse 11) | [[1 Jn. 4:12]]; [[1 Jn. 3:6]] |
| “Ink and pen,” “face to face” (verses 13–14) | [[2 Jn. 1:12]] |
| **Gaius, and the wish for his health** | here, verses 1–2 |
| **Welcoming travelling Saints; “taking nothing of the Gentiles”; “fellowhelpers”** | here, verses 5–8 ([[2 Jn. 1:10]] links here) |
| **Diotrephes, and authority refused** | here, verses 9–10 |
| **Demetrius** | here, verse 12 |

## Conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into the chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The `when` line:** “Written probably in the last third of the first century, about A.D. 70–100; the year and place are uncertain.” The same words as 1 and 2 John.
- **The writer** is “John” or “the elder.” The question is not reopened here.
- **The reference** is `[[3 Jn. 1:9]]`, chapter 1 always given.
- **No Joseph Smith Translation change** is printed in the Church's edition.
- **Greek** only where it pays off: “loveth to have the preeminence” is one verb, wanting to be first (`thayer`), found only here in the New Testament; “bring forward on their journey” (verse 6) means to send off supplied for the road.

## Contested and sensitive questions

- **Verse 1. Gaius.** The Bible Dictionary says that he, Diotrephes and Demetrius are “otherwise unknown to history” (`bd-john-epistles`† [4]). Other men named Gaius are at [[Acts 19:29]], [[Acts 20:4]], [[Rom. 16:23]] and [[1 Cor. 1:14]]; the name was common, and nothing shows that this is one of them.
- **Verse 2. “Prosper and be in health.”** A good wish of the kind that opened letters, not a doctrine that the faithful will be rich and well. Barnes [29] explains that “above all things” is rather “in all things.” One sentence to the sick reader if it can be done simply.
- **Verse 4. “My children.”** Those he taught, as in 1 John. Many talks apply it to parents, and rightly; but a parent whose children do not “walk in truth” reads it too. Say what it says, and add no counsel to parents.
- **Verse 7. “Taking nothing of the Gentiles.”** They would not ask support from the people they were sent to teach, so they depended on the Saints (`cambridge-3-john`† [22]). D&C 84:77–90, on traveling without purse or scrip, blesses those who feed them; [[Matt. 10:10]], [[1 Cor. 9:14]].
- **Verses 9–10. Diotrephes.** What the letter says: he loved to be first, didn't receive what John wrote, spoke against him, refused the travellers, and put out of the church those who would take them in. What it doesn't say:
  - *What office he held.* “That he was presbyter of it cannot be either affirmed or denied from what is stated here” (`cambridge-3-john`† [28]). `ellison-setting-sacrament` [28] thinks he was the patron of the congregation that met in his house, a good suggestion. *New Testament Minute* [128] says that he was “no longer a priesthood leader”; the letter doesn't say that.
  - *What he taught.* The letter charges him with no false doctrine. Don't join him to the deceivers of 2 John.
  - *What the lost letter said* (“I wrote unto the church”), or how it ended.
- **What this shows of the Apostasy.** State it with its real uncertainty. The letter is direct evidence of one thing: while John was still alive, a man in one congregation could refuse his letters and messengers and be obeyed there. That agrees with what the New Testament foretold and with what the Church teaches happened: Elder Maxwell uses these verses so (`maxwell-from-the-beginning-1993` [17]), and Paul had seen it coming ([[Acts 20:29]]; [[2 Tim. 1:15]]; [[2 Thes. 2:3]]). By itself it doesn't show that authority was lost, when, or how widely. **Proposed:** one note says what the verses show, then that Latter-day Saints see in it an early sign of the Apostasy, and links. `jackson-nt-prophecies-apostasy`, `belnap-process-apostasy` and `gt-apostasy` are the sources. `strathearn-sears-first-century` [57] says that house churches had “a fair amount of autonomy.” 1 Clement, about leaders put out at Corinth, is a parallel of about the same time (*New Testament Minute* [125]–[126]). Nothing against any church today, and nothing about bishops as such.
- **The lesson in it** is D&C 121:36–43, on “unrighteous dominion.” John's answer to Diotrephes is to come and speak of it openly, and to tell Gaius to imitate what is good. Don't invite the reader to find a Diotrephes in their own ward.
- **Verse 11. “Hath not seen God.”** As at [[1 Jn. 3:6]]: he doesn't know Him. [[1 Jn. 4:12]] has the question of seeing God. [[Moro. 7:12]] is close: “that which is evil cometh of the devil.”
- **Verse 12. Demetrius.** Perhaps the man who carried the letter (*New Testament Minute* [129], “presumably”). The Demetrius of [[Acts 19:24]] is another man, as far as anyone can show.

## Restoration connections

- D&C 84:77–90 (those who receive the Lord's servants); D&C 121:34–43 (authority); D&C 18:15–16 (joy in those brought to Christ); Alma 29:14–16; D&C 38:23–27.
- Of the site's notes: [[2 Tim. 1:15]], [[Acts 20:29]], [[2 Thes. 2:3]], [[Luke 10:7]].

## Sources for 3 John

See the list in the 1 John brief; `biblehub.com/commentaries/<name>/3_john/1.htm` loads for the same commentaries. For this letter:

- `blumell-judd-pierce-hebrews` [61], [69]: the shape of the letter, and Gaius.
- `ellison-setting-sacrament` [28] and `strathearn-sears-first-century` [57]: Diotrephes, and how house churches were run.
- `jackson-nt-prophecies-apostasy`, `belnap-process-apostasy`, `gt-apostasy` (not opened for this survey), `maxwell-from-the-beginning-1993` [16]–[17]: the Apostasy.
- `marsh-twilight`† [63]–[70]: calls this rebellion against the Apostles, more firmly than the letter allows.
- `blumell-kraus-johannine`† [119]–[130]: verse by verse, with 1 Clement.
- `byu-3-john-rendition`† (`byustudies.byu.edu/online-book/the-third-epistle-of-john-a-new-rendition/3-john-1-131`).
- Commentaries: *Cambridge* for what is and isn't known; the *International Critical Commentary* (Brooke), the fullest on the situation behind the letter; *Ellicott* and *Barnes* for plain sense.

**Not readable:** nothing beyond what the 1 John brief lists.

## Theme candidates

None chosen; proposed at the end, when all three letters can be read together.

## Checks after a change

- `node scripts/check-kjv.mjs 3-john`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 3-john 1`.
- **One batch:** chapter 1 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `3JN`), `source-spread.mjs 3-john --quiet` and `check-content.mjs 3-john --repeats`.
- Look for: the same `when` as 1 and 2 John; Diotrephes given no office and no heresy; the Apostasy stated as what Latter-day Saints see here, not as what the letter proves; hospitality here agreeing with [[2 Jn. 1:10]].
