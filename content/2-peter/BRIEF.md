# 2 Peter brief

Book-level decisions for the Second Epistle of Peter. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. **Read `content/1-peter/BRIEF.md` too:** its conventions and its source list hold here unless this brief says otherwise.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, among the seven general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 2-peter` prints what the repository shows; the history is `git log -- content/2-peter`. What a script can't see:

- **All three chapters are written, checked and reviewed** (2026-12-30), in one batch with nothing left open. Codex has read each one and all three side by side. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **The text** is `data/kjv/2-peter.json`, checked against the Gospel Library edition with `check-kjv.mjs`.
- **Its guide** is the volume's *The Roman World*, for Peter's death at Rome. The letter names no place, and no note says it was written there.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Second Peter is a farewell. Peter knows that he is about to die ([[2 Pet. 1:14]]), and he wants the Saints to have three things when he is gone: the way to grow into God's own nature, a warning about teachers who will sell them something else, and a reason to keep waiting for the Lord. A reader's questions (a start, not a limit):

- *Did Peter write this?* 1:1.
- *What does it mean to partake of “the divine nature”?* 1:4.
- *Is the list in 1:5–7 a ladder?* What each quality is, and how one leads to another.
- *What is it to have one's calling and election made sure, and what is the “more sure word of prophecy”?* 1:10, 19.
- *May I not interpret scripture for myself?* 1:20.
- *Who were these teachers, and why is Peter so severe?* Chapter 2.
- *Why hasn't the Lord come yet?* 3:3–9.
- *Will the earth be destroyed?* 3:7–13.
- *What did Peter think of Paul's letters?* 3:15–16.
- *What do these words mean?* “Godliness,” “temperance,” “this tabernacle,” “cunningly devised fables,” “day star,” “damnable heresies,” “feigned words,” “dignities,” “beguiling,” “wrest,” “conversation.”

**Christ is the subject of every chapter.** `christ` must not repeat the notes. Proposed: 1, the one whose majesty Peter saw and whose power gives “all things that pertain unto life and godliness” (1:3); 2, “the Lord that bought them” (2:1), who “knoweth how to deliver the godly” (2:9); 3, the Lord who waits because He is “not willing that any should perish” (3:9).

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `twopetpromise` | 1 | Exceeding Great and Precious Promises |
| `twopetwarning` | 2–3 | False Teachers and Scoffers |

Proposed.

## 2 Peter 2 and Jude side by side

This section is the same, word for word, in `content/2-peter/BRIEF.md` and `content/jude/BRIEF.md`. Change both or neither.

The two letters warn against the same kind of teacher, often in the same words and nearly the same order. Each shared thing has one home, where it is explained in full. The other book gives it one sentence and a link, and says there only what its own verse adds.

| Shared thing | 2 Peter | Jude | Explained in full at | The other book says |
|---|---|---|---|---|
| Which letter used the other | all of ch. 2 | all | **[[2 Pet. 2:1]]** | Jude 1:4: a sentence and a link |
| Teachers who slip in and deny the Lord | 2:1–3 | 1:4 | **[[2 Pet. 2:1]]** for false teachers and what they deny; **[[Jude 1:4]]** for grace turned into “lasciviousness” | each links the other |
| Israel destroyed after Egypt | — | 1:5 | **[[Jude 1:5]]** | nothing |
| The angels that sinned; the first estate | 2:4 | 1:6 | **[[Jude 1:6]]** | 2 Pet. 2:4: they are the spirits who rebelled before the world was; then only its own word for “hell” |
| Noah and the old world | 2:5 | — | **[[2 Pet. 2:5]]** | nothing |
| Sodom and Gomorrah | 2:6 | 1:7 | **[[Jude 1:7]]** for the city's sin and its fire | 2 Pet. 2:6: they are an example; link |
| Lot, and God's power to deliver | 2:7–9 | — | **[[2 Pet. 2:7–9]]** | nothing |
| Railing at dignities | 2:10–11 | 1:8 | **[[Jude 1:8]]** | 2 Pet. 2:10–11: Peter says generally what Jude says of Michael |
| Michael and the body of Moses | — (2:11 hints at it) | 1:9 | **[[Jude 1:9]]** | the clause above |
| Like brute beasts | 2:12 | 1:10 | **[[2 Pet. 2:12]]** | Jude 1:10: a clause, if anything |
| Spots at the feasts | 2:13 | 1:12 | **[[Jude 1:12]]** | 2 Pet. 2:13: a clause and a link |
| Cain and Core | — | 1:11 | **[[Jude 1:11]]** | nothing |
| Balaam | 2:15–16 | 1:11 | **[[2 Pet. 2:15]]** | Jude 1:11: “for reward,” and a link |
| Clouds and wells without water; the other pictures from nature | 2:17 | 1:12–13 | **[[Jude 1:12]]** | 2 Pet. 2:17: a clause on the wells, and a link |
| Great swelling words; false liberty | 2:18–19 | 1:16 | **[[2 Pet. 2:18–19]]** | Jude 1:16: a clause |
| The dog and the sow | 2:22 | — | **[[2 Pet. 2:22]]** | nothing |
| Enoch's prophecy, and 1 Enoch | — | 1:14–15 | **[[Jude 1:14]]** | nothing |
| Scoffers in the last days | 3:3–4 | 1:17–18 | **[[2 Pet. 3:3]]** | Jude 1:18: the apostles had said it would happen; link |

**What both books say about who used whom:** one of the letters almost certainly drew on the other, or both drew on something older. Most scholars think that 2 Peter used Jude; it can't be proved, and nothing in either message depends on it. For an apostle to take up another disciple's words is no mark against him.

**What both books say about the angels:** they are the spirits who followed Satan in the premortal life and were cast out ([[Abr. 3:26–28]]; [[Moses 4:1–4]]; [[D&C 29:36–38]]). Many ancient and modern readers think that Peter and Jude had in mind the story in 1 Enoch, in which angels take human wives. The site's note at [[Gen. 6:2]] says who the “sons of God” were. Say that others read it so, at Jude 1:6 and nowhere else.

## Where each other thing is explained in full

Writers work at the same time and cannot see each other's chapters. Beyond the table above:

| Thing | Place |
|---|---|
| Who wrote the letter, and that it is a farewell | [[2 Pet. 1:1]] |
| Partakers of the divine nature | [[2 Pet. 1:4]] |
| The list of virtues | [[2 Pet. 1:5–7]], one note |
| Calling and election | [[2 Pet. 1:10]] |
| Peter's coming death; “this tabernacle” | [[2 Pet. 1:14]] |
| The Transfiguration as Peter remembers it | [[2 Pet. 1:16–18]] |
| The more sure word of prophecy | [[2 Pet. 1:19]] (1:10 links; 1:10 says what is made sure, 1:19 how one knows it) |
| No private interpretation; how prophecy comes | [[2 Pet. 1:20–21]] |
| Turning back after knowing the Lord | [[2 Pet. 2:20–21]] |
| The world made and drowned by water | [[2 Pet. 3:5–6]] (2:5 has Noah himself) |
| A thousand years as one day; why the Lord waits | [[2 Pet. 3:8–9]] |
| The day of the Lord, fire, and the elements | [[2 Pet. 3:10]] (3:7 and 3:12 link) |
| New heavens and a new earth | [[2 Pet. 3:13]] |
| Paul's letters, and Peter and Paul | [[2 Pet. 3:15–16]] |

## Book-wide conventions

- **`when`, identical in all three chapters:** `Written as Peter’s farewell, shortly before his death in the mid A.D. 60s; many scholars date it later`
- **References:** `[[2 Pet. 1:4]]`, `[[1 Pet. 1:3]]`, `[[Jude 1:6]]`.
- **The writer is called Peter** everywhere after 1:1.
- **Peter's severity in chapter 2 is aimed at teachers who exploit people.** The modern reader is not asked to look for them among neighbors. Name no modern group.
- **Greek:** only where it changes the reading; likely 1:20 and 2:4 alone.
- **What in this brief is a lead and not a fact:** everything not in quotation marks with a paragraph number.

## The Joseph Smith Translation

Changes in chapters 1 and 3; none in 2. Chapter 3's are the most useful in the three letters. Appendix: `https://www.churchofjesuschrist.org/study/scriptures/jst/jst-2-pet/3?lang=eng`. `williams-jst-epistles` treats them at [153–154].

- **1:19** “We have therefore a more sure knowledge of the word of prophecy.” Use at 1:19.
- **1:20** “no prophecy of the scriptures is given of any private will of man.” **Use it:** it says what the verse is about, where prophecy comes from.
- **3:3–4** The scoffers come “in the last days,” “Denying the Lord Jesus Christ.”
- **3:8** “But concerning the coming of the Lord, beloved, I would not have you ignorant of this one thing.” **Use it:** the thousand years are about the Lord's delay.
- **3:10** “the heavens shall shake, and the earth also shall tremble, and the mountains shall melt,” and it is “the corruptible works which are therein” that are burned. **Use it.** It answers whether the earth itself is destroyed.
- **3:12** “Looking unto, and preparing for the day of the coming of the Lord.”
- **3:13** “Nevertheless, if we shall endure, we shall be kept according to his promise.” A good last word.

## Contested and sensitive questions

**Who wrote it (1:1).** This is the most disputed authorship in the New Testament. State both sides once, in one note.
- *Against:* its Greek and style differ from 1 Peter's; it was slow to be received; it uses Jude; and it speaks of Paul's letters as a known collection beside “the other scriptures” (3:16).
- *For:* it says that it is Peter's; it recalls the Transfiguration as an eyewitness (1:16–18) and the Lord's word about his death (1:14; [[John 21:18–19]]); a different scribe would explain a different style; and a farewell is the kind of letter an apostle would write.
- *Read:* `welch-schmidt-2-peter`†, which says [62] “One cannot prove that Peter did write it, nor that he did not,” and gives the case for him at [63–66]; `judd-petrine-authorship` [64], which keeps the question separate from 1 Peter's; `blumell-judd-pierce-hebrews` [47–52].
- **The site's position:** the letter says it is Peter's, and Joseph Smith preached from it as Peter's. After giving the doubts, the site writes “Peter.” Don't call the doubt an attack on scripture, and don't say it has been answered.

**Partakers of the divine nature (1:4).** Say it plainly: God gives His own character and life to His children, and the promises are the means. Restoration scripture says how far that goes ([[D&C 76:58]]; [[D&C 132:20]]), in one sentence. Early Christians read the verse in earnest too: `blumell-judd-pierce-hebrews` [47–48]; the RSC's “Defenders of the Doctrine of Deification,” `https://rsc.byu.edu/prelude-restoration/defenders-doctrine-deification`, was found and not opened. `bednar-divine-nature-2026` is an apostle on this verse and is to be read first. Peter's verse joins it to escaping “the corruption that is in the world.”

**The virtues (1:5–7).** [[D&C 4:6]] has nearly the same list. Vincent [63] says that the Greek asks for one virtue to grow in the exercise of another, “an increase by growth, not by external junction.” So it is less a ladder than one life growing. Explain the unclear words only (virtue, temperance, godliness, brotherly kindness, charity).

**Calling and election, and the more sure word (1:10, 19).** Restoration teaching, so state it from published sources and stop where they stop.
- *Definition:* [[D&C 131:5]], “The more sure word of prophecy means a man's knowing that he is sealed up unto eternal life, by revelation and the spirit of prophecy, through the power of the Holy Priesthood.” Agree with the wording at [[2 Cor. 1:22]].
- *Joseph Smith on these verses:* `wjs-1843-05-14` [4–5]: Peter had heard the Father's voice on the mount and still urged something more sure. `wjs-1843-05-21`†, `https://rsc.byu.edu/words-joseph-smith/21-may-1843-sunday-morning-temple-stand`, [33]: “it is to obtain a promise from God for myself that I shall have Eternal life. that is the more sure word of prophycy.” `wjs-1839-06-27` [16]: it comes when the Lord “has thoroughly proved him & finds that the man is determined to serve him at all hazard.” These are hearers' notes, and the site says “as recorded.”
- *Study:* `hauglid-calling-election` [6–7], [29], [33] (not a checklist), [37–39]. `millet-calling-election`†, `https://rsc.byu.edu/ministry-peter-chief-apostle/make-your-calling-election-sure`.
- **Limits:** no temple description or ordinance; Hauglid [18–21] is not to be used. Don't quote D&C 131's neighboring verses here. Don't suggest that a faithful reader without this knowledge is failing or in doubt before God. Peter's own instruction is ordinary: “give diligence,” and “if ye do these things, ye shall never fall.”
- 1:19 also has a plainer sense that must be given first: the Transfiguration confirmed the words of the prophets, which are a lamp until the day comes.

**The Transfiguration (1:16–18).** The Gospels' notes tell the event. Here: what an old man about to die chose to remember, and why it answers “cunningly devised fables.” Link [[Matt. 17:1]], [[Matt. 17:9]], [[Mark 9:9]], [[Luke 9:31]], [[Luke 9:43]]. `sc-knowhy-795` has [[D&C 63:20–21]].

**No private interpretation (1:20).** Two readings. The prophet didn't produce the prophecy from his own mind; or the reader may not give it a meaning of his own. **Lead with the first:** verse 21 explains it so, the JST says so, and `egt`† [60] prefers it; `cambridge`† [60] works through the Greek. Then the second in a sentence, as a fair caution. The verse does not forbid people to study scripture for themselves.

**Hell and chains (2:4).** The Greek verb is made from Tartarus, a Greek name for the place below. Vincent [52]: “the place of detention until the judgment.” So it isn't the final state. `bd-hell` [3] uses the verse. Everything else is at [[Jude 1:6]].

**Lot (2:7–8).** Peter calls him “just.” Agree with [[Gen. 13:12]], [[Gen. 19:1]] and [[Gen. 19:29]], which do not make him a hero.

**Turning back (2:20–22).** A frightened reader comes here. Peter speaks of teachers who knew the way and now draw others from it. Agree with the notes at [[Heb. 6:4]] and [[Heb. 10:26]], and set [[2 Pet. 3:9]] beside it. The proverb is [[Prov. 26:11]].

**The delay of the Lord's coming (3:3–9). Name no date and support no calculation.** Peter's own answer is God's patience. “One day is with the Lord as a thousand years” comes from [[Ps. 90:4]] and is said to comfort; it isn't a formula, and a note that mentions [[D&C 77:6–7]] or [[Abr. 3:4]] may not turn it into one. “The last days” meant their own time to early Christians as well: `blumell-judd-pierce-hebrews` [50–51]. Agree with [[Isa. 5:19]], [[Luke 18:8]] and [[Isa. 57:11]].

**Fire and the elements (3:7–13).** Will the earth be destroyed? The Restoration's answer is that it will be cleansed and renewed: the JST above; [[A of F 1:10]]; [[D&C 101:24–25]]; [[Isa. 65:17]]. At 3:10 the oldest Greek copies read that the works will be “found” or laid bare; the BYU Studies *New Rendition* of 2 Peter 3 [5] has “shall be made manifest.” A clause, if it helps. Don't identify the fire with a weapon or a known process, and don't join Peter's Flood and fire to a theory of the earth's baptism unless a source of the first rank is open.

**Paul's letters (3:15–16).** Peter calls him “our beloved brother Paul,” after [[Gal. 2:11]]. He says that “some things” are hard, and that people “wrest” them; he doesn't say Paul is wrong. `cambridge`† [48] guesses which things. `blumell-judd-pierce-hebrews` [52] on “the other scriptures.” `welch-schmidt-2-peter`† [51].

## Restoration connections

- [[D&C 4:6]] for 1:5–7; [[D&C 131:5]] for 1:19; [[D&C 68:3–4]] for 1:21 (“moved upon by the Holy Ghost”); [[D&C 63:20–21]] for 1:16–18.
- [[Moses 8:20–24]] for Noah “a preacher of righteousness” at 2:5: he taught faith, repentance and baptism in the name of Jesus Christ.
- [[D&C 101:24–25]] and the JST for 3:10–13; [[Moses 7:61–64]] for the earth's rest.
- Joseph Smith said that “Peter penned the most sublime language of any of the apostles.” It was said of this letter's first chapter (`bd-peter-epistles`† [7]; `judd-petrine-authorship` [56]). It fits 1:1 or 1:3, once.

**The site's own notes to agree with and link:** [[2 Cor. 1:22]]; [[2 Cor. 5:1]] (the body as a tent); [[John 21:18]]; [[Matt. 17:9]]; [[Luke 9:31]]; [[Gal. 2:11]]; [[Moses 8:24]]; [[Gen. 6:3]]; [[Gen. 13:12]]; [[Gen. 19:29]]; [[Num. 22:18]], [[Num. 22:28]] and [[Num. 31:16]] (Balaam); [[Prov. 26:11]]; [[Ps. 90:4]]; [[Gen. 5:5]] (a thousand years); [[1 Thes. 5:2]] (a thief in the night); [[Isa. 65:17]].

## Sources for 2 Peter

† marks a key not in `content/sources.yaml`; the address was opened unless it says otherwise. 1 Peter's list also holds.

- `welch-schmidt-2-peter`†, John W. Welch and Brent J. Schmidt, “Reading 2 Peter as a Farewell Text,” `https://rsc.byu.edu/ministry-peter-chief-apostle/reading-2-peter-farewell-text`. **Read first.** The whole letter as a farewell, set beside Moses, Lehi and Benjamin [9–10]; false teachers [49]; authorship [62–67].
- `blumell-judd-pierce-hebrews` [47–52].
- `sc-ntm-2-peter-intro`†, *New Testament Minute: 2 Peter*, introduction only, `https://scripturecentral.org/archive/books/book-chapter/introduction-2-peter`: outline [11–24], Jude [7]. Its call of Jude as “Peter's fellow Apostle” is not the site's view.
- `byus-rendition-2-peter`†, BYU Studies *New Rendition*, `https://byustudies.byu.edu/online-book/the-second-epistle-of-peter-a-new-rendition/2-peter-1-120` (and `2-peter-2-120`, `2-peter-3-120`).
- **A lesson from James** (2026-12-30): the *Cambridge Bible* stood behind about half of that letter's parts, because it answers almost any question in one call. Open it for the questions it answers best, not first and not by habit: begin with the studies above, then the lexicon, the Bible Dictionary, and the other commentaries, each for what it is good at.
- Commentaries, `https://biblehub.com/commentaries/<name>/2_peter/<chapter>.htm`, all loading: `cambridge`† (the readings set out, and a choice), `egt`† (chapter 2 beside Jude), `ellicott`†, `vws`† (words in 1:5–7), `alford`†, `meyer`†, `barnes`†, `bengel`†, `pulpit`†, `jfb`†.
- `skinner-peter-chief-apostle`; `jackson-nt-prophecies-apostasy` (chapter 2, found and not opened); `bd-peter-epistles`†; `bd-election`; `bd-hell`; `bd-noah`.
- **Talks:** David A. Bednar, “Exceeding Great and Precious Promises,” Oct. 2017 (1:4); Robert D. Hales, “Becoming a Disciple of Our Lord Jesus Christ,” Apr. 2017 (1:5–7); Patrick Kearon, “God's Intent Is to Bring You Home,” Apr. 2024 (3:9).

**Not readable:** *New Testament Minute* chapter pages for 2 Peter 1–3 (two forms of address tried; not found). No KnoWhy treats chapter 2.

## Theme candidates

The author chose one, *The Word Spoken Beforehand* (2026-12-30); it is in `THEME-CANDIDATES.md` in this folder.

## Checks

- One batch: chapters 1–3, with `lastBatch: true`.
- Open-question prefix: `2PE`.
- Read chapter 2 beside Jude, with the table above, before the batch is called finished.
- The reviewer of chapter 1 checks 1:10 and 1:19 for anything beyond the published sources; the reviewer of chapter 3 checks that no date or sign is given.
