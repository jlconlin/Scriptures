# Jude brief

Book-level decisions for the Epistle of Jude. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. **Read `content/1-peter/BRIEF.md` too:** its conventions and its source list hold here unless this brief says otherwise.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, among the seven general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs jude` prints what the repository shows; the history is `git log -- content/jude`. What a script can't see:

- **The chapter is written, checked and reviewed** (2026-12-30), with nothing left open: one chapter, 25 verses. Codex has read it. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **The text** is `data/kjv/jude.json`, checked against the Gospel Library edition with `check-kjv.mjs`.
- **It has no Context link** (`noPeriod`): the letter names no place, its readers and date are unknown, and a map would suggest more than anyone knows.
- **One-chapter book.** The chapter is served at `/jude/`, where `intro`, `heroQuote`, `divisions` and `beloved` from `book.yaml` don't show. So `setting` must carry what the introduction says: who Jude was, why he wrote, and what the letter does. It may run to about 250 words.

## What the chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Jude meant to write about “the common salvation” and had to write a warning (1:3). Most of the letter is a string of examples that a reader today doesn't know, and two of them aren't in the Old Testament at all. The chapter supplies the stories, and then lets the reader see how gently the letter ends. A reader's questions (a start, not a limit):

- *Who was Jude?* 1:1.
- *What is “the faith which was once delivered,” and what is it to “contend” for it?* 1:3.
- *Who were these men, and what were they doing?* 1:4, 8, 10, 12, 16, 19.
- *Which angels left their “first estate”?* 1:6.
- *What was the sin of Sodom?* 1:7.
- *Why were Michael and the devil arguing about Moses' body?* 1:9.
- *What did Cain, Balaam and Core do?* 1:11.
- *Where did Jude find a prophecy of Enoch?* 1:14–15.
- *How do I treat people who are being led away?* 1:22–23.
- *What do these words mean?* “Lasciviousness,” “filthy dreamers,” “dominion,” “dignities,” “gainsaying,” “feasts of charity,” “sensual,” “making a difference.”

**`christ`:** the letter begins with Saints “preserved in Jesus Christ” (1:1) and ends with Him who is “able to keep you from falling” (1:24). That is the chapter's own claim.

**Proportion.** Verses 1–3 and 20–25 are what Jude wanted to say. Give them real notes; the warnings must not crowd them out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `judecontend` | 1 | Contend for the Faith |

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

With one chapter there is one writer, so this is only a list of the notes that are wanted beyond the table above: who Jude was (1:1); the common salvation, and contending for the faith (1:3); who the intruders were (1:4); “sensual, having not the Spirit” (1:19); building, praying, keeping, looking (1:20–21); compassion (1:22–23); the closing praise (1:24–25).

## Book-wide conventions

- **`when`:** `Date and place unknown; perhaps the A.D. 50s or 60s`. The *New Testament Minute* [28–29] argues for an early date and allows a later one.
- **References:** `[[Jude 1:6]]`, always with the chapter; `[[2 Pet. 2:4]]`; `[[1 Pet. 1:3]]`. In running text, “verse 6.”
- **The writer is Jude**, not “the apostle Jude.”
- **What in this brief is a lead and not a fact:** everything not in quotation marks with a paragraph number.

## The Joseph Smith Translation

- **1:1** “Jude, the servant of God, called of Jesus Christ, and brother of James; to them who are sanctified of the Father; and preserved in Jesus Christ.” It moves “called” from the readers to Jude. Use it in the note on who Jude was, in a sentence. It doesn't say to what office he was called.
- **1:11** “shall perish.” Not needed.

## Contested and sensitive questions

**Who Jude was (1:1).** He calls himself “brother of James.” Most take that James to be the Lord's brother who led the Church at Jerusalem, so Jude is the Judas of [[Mark 6:3]] and [[Matt. 13:55]], a brother of Jesus. He says only that he is Jesus's servant. Was he an apostle? Sources differ. The *New Testament Minute*'s introduction to 1 Peter says that he was; `strathearn-jude`† [11] says “It is therefore difficult to definitively identify Jude as an Apostle,” and `blumell-judd-pierce-hebrews` [72] that “there is no solid foundation” for it. **The site's position:** a brother of Jesus; whether he was an apostle isn't known. Some have doubted that he wrote the letter; the *Minute* [18–28] answers the doubts. Two sentences. Link [[John 7:5]], where the Lord's brothers did not yet believe, and [[Acts 1:14]].

**The angels and their first estate (1:6).** Restoration scripture has the phrase and the doctrine: [[Abr. 3:26–28]]. Agree with the note at [[Abr. 3:26]] that an estate is a condition. The Greek word can mean a beginning or a position of rule: Cambridge [18]; `strathearn-jude`† [25]. Strathearn [26–28] sets the 1 Enoch reading beside the Restoration's. State the Restoration reading, then in a sentence that many readers think of [[Gen. 6:2]] and 1 Enoch. Elder Dallin H. Oaks uses the verse in “Opposition in All Things,” Apr. 2016.

**Sodom (1:7).** **Agree with the note at [[Gen. 19:5]]**, which already quotes this verse and says that the city had more than one sin: sexual abuse of guests, pride and neglect of the poor ([[Ezek. 16:49–50]]), and rejection of the prophets. Jude names sexual sin, and the note says so plainly and without heat. “Strange flesh” is literally *other* flesh, and what it means is disputed: some take it of the men's demand, others of their pursuing angels, since verse 7 says “in like manner” (Cambridge [21] ties it to the angels of verse 6). **Don't use** the *New Rendition*'s “immoral homosexual acts” [5]: it puts one disputed reading into the text. Write for a reader who may have heard this verse used against them. “Eternal fire”: the fire is God's, and [[D&C 19:6–12]] says what “eternal punishment” means.

**Railing at dignities (1:8).** Whom are they insulting? Church leaders, or angels: `blumell-judd-pierce-hebrews` [76] takes “dominion” and “dignities” of leaders; `egt`† [15] says “angelic dignities.” Give both. Don't turn the verse into a warning against asking questions.

**Michael and the body of Moses (1:9).** The Bible tells this nowhere else. In order:
1. What Jude's point is: even Michael didn't revile the devil but said, “The Lord rebuke thee.” The words are those of [[Zech. 3:2]].
2. Where the story came from: Origen said it was in a book called the *Assumption of Moses*; Cambridge [27] reports this and warns that the reports could have grown from Jude. The part with the dispute has not survived. The entry on Jude in the Bible Dictionary calls it “an otherwise unknown event.”
3. What the Restoration adds: Michael is Adam ([[D&C 27:11]]; the note at [[Dan. 10:13]]), and Moses was translated ([[Alma 45:19]]; the note at [[Deut. 34:5]]). `strathearn-jude`† [34–35] suggests that the dispute was about whether he was worthy of it; that is her suggestion, and is said as one.
4. What isn't known: what the devil wanted with it. Say so; it may belong in `UNANSWERED.md`.

**Enoch (1:14–15).** Jude's words are almost exactly those of 1 Enoch 1:9, a Jewish book that never became part of most Bibles. The note must say four things.
1. Jude quotes it, and quotes it as Enoch's prophecy. `blumell-judd-pierce-hebrews` [78]: “It is noteworthy that Jude referred to these stories as authoritative.”
2. Quoting a book isn't calling all of it scripture. `bd-enoch` [2]: “it appears there are some truths contained in the apocalyptic Enoch books.” [[D&C 91]] gives the rule for such books, as Strathearn [37–40] says.
3. **What Moses 6–7 does and doesn't bear on.** It shows that Enoch was a prophet who preached against wickedness and saw the Lord come “in the last days” ([[Moses 7:60]], [[Moses 7:65]]). So Jude is right about what Enoch was. It doesn't contain the sentence Jude quotes, and it doesn't prove 1 Enoch ancient or true. Don't use the likenesses between Moses and 1 Enoch as evidence here.
4. Joseph Smith taught, as recorded in 1840, that Enoch “appered unto Jude as Abel did unto paul. therefore Jude spoke of him” (`jsp-instruction-priesthood-1840`; the words are on `https://www.josephsmithpapers.org/paper-summary/instruction-on-priesthood-circa-5-october-1840/11` [2]; the address already in `sources.yaml` ends in /15 and doesn't have them). So Jude may have known Enoch's words from more than a book. It doesn't say the quotation came that way.

“Ten thousands of his saints”: holy ones, probably angels (Cambridge [42]). “The seventh from Adam”: [[Gen. 5:25]].

**Contending for the faith (1:3).** The word is an athlete's, hard effort: `strathearn-jude`† [22]. What Jude asks for in verses 20–23 shows how it is done: by building, praying and showing mercy. Set [[3 Ne. 11:29]] on contention beside it. “Once delivered” speaks of the faith the Saints received whole, and doesn't rule out later revelation. Joseph Smith borrowed the words for the Apostasy (*New Testament Minute* [36]); a sentence.

**Compassion (1:22–23).** The Greek copies differ on whether there are two groups or three, and on whether “making a difference” describes the rescuer or the doubter. The BYU Studies *New Rendition* [10] begins “Show love to those who are struggling alone or are confused and feeling estranged.” Give one sentence to the wording and the rest to the mercy.

## Restoration connections

- [[Abr. 3:26–28]], [[Moses 4:1–4]], [[D&C 29:36–38]] for 1:6; [[D&C 27:11]] and [[Alma 45:19]] for 1:9; [[Moses 7:60–66]] and [[D&C 91]] for 1:14.
- “Salvation in common with us”: Joseph Smith took up “the common salvation” on April 7, 1844, when he taught of the dead (*New Testament Minute* [37], with the Joseph Smith Papers address). For 1:3, a sentence.
- [[Moro. 7:48]] and [[D&C 20:31–34]] beside 1:21 and 1:24, being kept by grace and keeping oneself.

**The site's own notes to agree with and link:** [[Gen. 19:5]]; [[Gen. 6:2]]; [[Abr. 3:26]]; [[Gen. 5:25]]; [[Gen. 4:4]] (Cain); [[Num. 16:3]] (Korah, whom Jude calls Core); [[Num. 22:18]] (Balaam); [[Num. 14:28]] (the generation that fell); [[Deut. 34:5]]; [[Dan. 10:13]]; [[Zech. 3:2]]; [[1 Thes. 4:16]] (the archangel); [[Isa. 57:21]] (the troubled sea).

## Sources for Jude

† marks a key not in `content/sources.yaml`; each address was opened. 1 Peter's list also holds.

- `strathearn-jude`†, Gaye Strathearn, “The Overlooked Epistle of Jude,” `https://rsc.byu.edu/shedding-light-new-testament/overlooked-epistle-jude`. **Read first.** Goes through the whole letter: author [7–11], reception [13], JST [14], first estate [25], angels [26–28], Michael and Moses [30–35], Enoch and the canon [37–40].
- `sc-ntm-jude`†, *New Testament Minute: Jude*, Scripture Central, `https://scripturecentral.org/archive/books/book-chapter/jude`: outline [4–13], authorship and date [14–32], Latter-day Saint use [35–38], verses [39] on.
- `blumell-judd-pierce-hebrews` [70–78]: the best short introduction.
- `byus-rendition-jude`†, `https://byustudies.byu.edu/online-book/the-epistle-of-jude-a-new-rendition/jude-1-121`. A translation; see the caution at 1:7.
- **A lesson from James** (2026-12-30): the *Cambridge Bible* stood behind about half of that letter's parts, because it answers almost any question in one call. Open it for the questions it answers best, not first and not by habit: begin with the studies above, then the lexicon, the Bible Dictionary, and the other commentaries, each for what it is good at.
- Commentaries, `https://biblehub.com/commentaries/<name>/jude/1.htm`, all loading: `cambridge`† (the legends about Moses, and an excursus on 1 Enoch), `egt`† (very long; compares Jude and 2 Peter), `ellicott`†, `vws`† (the pictures in 1:12–13), `alford`†, `meyer`†, `barnes`†, `bengel`†, `pulpit`†, `jfb`†.
- 1 Enoch itself: `charles-1-enoch`. The script finds no text at the address in the file; open the page by hand or quote it from Strathearn. `ludlow-enoch` and `sc-knowhy-835` on Enoch. `sc-evidence-534` compares Moses with 1 Enoch; read it for what not to claim.
- `bd-enoch`; `bd-michael`; `bd-lost-books`; `bd-jude-epistle`†, `https://www.churchofjesuschrist.org/study/scriptures/bd/jude-epistle-of?lang=eng`; `bd-pseudepigrapha`†, `https://www.churchofjesuschrist.org/study/scriptures/bd/pseudepigrapha?lang=eng`.

**Not readable:** no Bible Dictionary entry on the *Assumption of Moses*.

## Theme candidates

None chosen; proposed at the end. Read 1 Peter, 2 Peter and Jude together for them.

## Checks

- One batch: chapter 1, with `lastBatch: true`. It should run after 2 Peter, or in the same batch with the table above in both writers' hands.
- Open-question prefix: `JUD`.
- Read the finished chapter beside 2 Peter 2 with the table above.
- The reviewer checks verse 7 against the note at [[Gen. 19:5]], and that nothing says 1 Enoch is scripture or that Moses 6–7 confirms it.
