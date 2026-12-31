# 1 John brief

Book-level decisions for the First Epistle of John. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. The briefs for 2 John and 3 John point here for what the three letters share.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, with the six other general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it. A key marked † is not in `content/sources.yaml` yet.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 1-john` prints what the repository shows; the history is `git log -- content/1-john`. What a script can't see:

- **All five chapters are written, checked and reviewed** (2026-12-30), in one batch with nothing left open: 105 verses. Codex has read each one and all five side by side. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **The text** is `data/kjv/1-john.json`. [[1 Jn. 2:23]] has the word “[but]” in brackets, as the Church's edition does; keep the brackets when quoting that half of the verse.
- **Its guide.** None of the volume's guides discusses John's letters. The Context link opens *The Roman World* (house churches, travellers, idols, Ephesus), the nearest help there is. *How the Gospels Came to Us* has the authorship and date of John's Gospel.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” 1 John has short words and hard sentences. It has no story, it circles, and it says things flatly that seem to contradict each other or the reader's own life. A chapter answers the reader who stops there. A reader's questions (a start, not a limit):

- *If I still sin, am I not born of God? How can I know where I stand?* 1:8–10 beside 3:6–9 and 5:18; 2:3; 3:19–21; 5:13. This is the question of the book, and the letter was written so that its readers “may know.”
- *Who were the people who left, and what is an antichrist?* 2:18–23; 4:1–3.
- *What does this word mean?* “Propitiation,” “unction,” “his seed,” “torment,” “grievous.”
- *How can a commandment be both old and new? What will we be? Has no one seen God?* 2:7–8; 3:1–3; 4:12.
- *I am afraid. Is my love not perfect?* 4:18.
- *What are the water and the blood? Why do other Bibles leave out part of 5:7? What is the “sin unto death”?* 5:6–8, 16.

**Christ is the subject of every chapter:** the Word of life who was handled (1), the advocate (2), the one who laid down His life and whom we shall be like (3), the Son sent because God loved first (4), the one who came by water and blood (5). `christ` says the chapter's own claim about Him once and must not repeat the notes.

**Where answers come from** is `STANDARDS.md` §1's order, and **a variety of sources** (§4 rule 11). Commentaries are ordinary sources. A talk is cited where it explains the verse, never because it quotes it; most talks only quote this letter. **Don't lean on one work.** The likeliest to take over is Blumell and Kraus's *New Testament Minute*, which has a paragraph on almost every verse. If no reader would stop to ask a question, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `onejnlight` | 1–2 | Walking in the Light |
| `onejnlove` | 3–4 | Children of God |
| `onejnwitness` | 5 | The Witness of the Son |

**Proposed**, as a help to the reader and not a claim about the letter's structure. The seams are loose: 2:28–29 already turns to being born of God, and 5:1–5 finishes the thought of chapter 4.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters, and this letter returns to the same few subjects in every one. The verse named here explains the thing; everywhere else says it in a clause and links to the verse, or says only what is new there.

| Thing | Place |
|---|---|
| Who wrote the three letters; “the elder”; the tie to John's Gospel | 1:1 |
| When, where, and what kind of writing this is | 1 (`setting`) |
| Seen, heard and handled: the witness of a real body | 1:1–3 (4:2, 14 link back) |
| “God is light”; walking in light or darkness | 1:5–7 (2:8–11 links back) |
| Confession and forgiveness; “if we say that we have no sin” | 1:8–10 |
| The advocate | 2:1 |
| “Propitiation” | 2:2 (4:10 links back); [[Rom. 3:25]] |
| Knowing God by keeping His commandments; the love of God “perfected” | 2:3–6 (3:22–24; 5:2–3 link back) |
| The old and new commandment | 2:7–8 (3:11, 23; 4:21; [[2 Jn. 1:5]] link back); [[John 13:34]] |
| Little children, fathers, young men | 2:12–14 |
| “Love not the world”; what “the world” means in this letter | 2:15–17 (3:1, 13; 4:4–5; 5:4, 19 link back) |
| “The last time”; antichrist; those who “went out from us” | 2:18–19 (2:22; 4:3; [[2 Jn. 1:7]] link back) |
| Denying the Son and having the Father | 2:22–23 (5:12 links back) |
| The “unction” or “anointing”; “need not that any man teach you” | 2:20, 27, one note at 2:20 |
| “Abide” in Him | 2:24–28 (3:6, 24; 4:12–16 link back) |
| Born of God; the sons of God | 3:1 (2:29; 4:7; 5:1 link here); [[John 1:12]], [[Rom. 8:15]] |
| “We shall be like him” | 3:2–3 (4:17 links back) |
| Sin in one born of God; the Greek tense; the JST; “his seed” | 3:6–9 (1:8 points forward; 5:18 links back) |
| Cain; hatred and murder | 3:12–15; [[Gen. 4:8]] (2:9–11 and 4:20 say only what they add) |
| Laying down one's life; the brother in need | 3:16–18; [[John 15:13]] |
| “If our heart condemn us” | 3:19–21 |
| Asking and receiving, “according to his will” | 5:14–15 (3:22 links here) |
| “Try the spirits” | 4:1 |
| “Jesus Christ is come in the flesh”: what was being denied, and docetism | 4:2–3 (1:1; 2:22; 5:6; [[2 Jn. 1:7]] link here) |
| “God is love” | 4:8 (4:16 links back) |
| “No man hath seen God” | 4:12 (3:6; 4:20; [[3 Jn. 1:11]] link back); [[John 1:18]] |
| God dwelling in us, by the Spirit | 4:13–16 (3:24 links here) |
| Boldness at the judgment; love and fear | 4:17–18 |
| “He first loved us” | 4:19 |
| Faith that overcomes the world | 5:4–5 |
| Water and blood | 5:6 and 8, one note at 5:6 |
| The three heavenly witnesses | 5:7 |
| Eternal life now, and knowing it | 5:11–13 |
| The “sin unto death” | 5:16–17 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The writer.** 1 John names no one, and 2 and 3 John name only “the elder.” Tradition assigns all three to John the Apostle, and the likeness to the fourth Gospel is “strongly marked” (`bd-john-epistles`† [1]). `blumell-judd-pierce-hebrews` finds “good reasons to think that the apostle John was the source of this text” ([55]), says that “elder” “does not necessarily preclude” the Apostle, and reports that modern scholars often distinguish the author of 2 and 3 John from the author of the Gospel ([56]). **Proposed:** one note at 1:1 says this fairly for the three letters and gives the site's reading, that they are John's. Everywhere else the text says “John.” It is not reopened.
- **The `when` line**, the same in every chapter: “Written probably in the last third of the first century, about A.D. 70–100; the year and place are uncertain.” The dating is “educated guesswork” (`blumell-judd-pierce-hebrews` [57]; most prefer the last decade). Ephesus is a tradition: “perhaps,” once, in chapter 1's `setting`.
- **What it is.** No greeting, address or farewell: “more like a homily” (`blumell-judd-pierce-hebrews` [59]). “Letter” is still the ordinary word here.
- **The people who left.** Everything known about them is what these letters say: they had belonged and went out (2:19); they denied that Jesus is the Christ (2:22) and that He had come in the flesh (4:2–3). That they claimed to be without sin (1:8–10) is an inference (`ellison-jesus-humanity`† [13], “appear to have believed”). See “Contested” for docetism. Don't call them Gnostics, name a founder, or write as though we had their side.
- **`[[1 Jn. 1:9]]`** is the reference spelling; the others are `[[2 Jn. 1:7]]` and `[[3 Jn. 1:9]]`. In running text, “1 John.”
- **“Brother.”** John's word covers the Saints, women as well as men. The site's own sentences say “one another” or “a brother or sister.”
- **John's black and white.** Light or darkness, love or hatred: he leaves out the middle. Say so once, at 1:5–7, so that no later note must soften a verse by itself.
- **Greek** only where it pays off (`STANDARDS.md` §3): the tenses of 3:6, 9 and 2:1; *paraklētos* (2:1); *hilasmos* (2:2); *chrisma*, from the same root as *Christ* (2:20); *kolasis*, punishment (4:18).

## The Joseph Smith Translation

The Church's edition prints changes at 1:1; 2:1, 7, 8; 3:6, 8, 9, 16, 18; 4:12; 5:18. Appendix pages: `…/study/scriptures/jst/jst-1-jn/<2|3|4>`; proposed keys `jst-1-jn-2`†, `jst-1-jn-3`†, `jst-1-jn-4`†. `williams-jst-epistles` discusses continuing in sin ([149]) and seeing God ([168]). Use a change where it answers the reader's question:

- **1:1** opens as a testimony: “Brethren, this is the testimony which we give of that which was from the beginning.” **2:7** eases the old and new: “it is the same commandment which ye had from the beginning.”
- **2:1** “But if any man sin and repent, we have an advocate.” It agrees with 1:9.
- **3:6, 8, 9; 5:18** “Continueth in sin.” The most useful change in the book. 3:9 also has “the Spirit of God remaineth in him,” and “having received that holy Spirit of promise.”
- **4:12** “No man hath seen God at any time, except them who believe.”

3:16 and 3:18 are small. *New Testament Minute* reports a few more from the manuscripts that the Church's edition doesn't print (2:15–16; 3:21; 4:3; 5:13); leave them out unless one answers a real question.

## Contested and sensitive questions

- **1:8–10 and 3:6–9; 5:18. Sin in believers.** John says both things on purpose, in one letter: “If we say that we have no sin, we deceive ourselves” (1:8), and “Whosoever is born of God doth not commit sin” (3:9). The approach:
  - Two witnesses agree on the answer. The Greek verbs of 3:6 and 3:9 are present tense, of a course of life: “S. John does not say this of every one who commits a sin, but of the habitual sinner (present participle)” (`cambridge-1-john-3`† [18]); 2:1, “if any man sin,” is a different tense, a single act (`egt-1-john-3`† [27]). The Joseph Smith Translation says “continueth in sin.” BYU's new rendition has “does not continue to sin” (`byu-1-john-rendition`†, chapter 3).
  - The tense is a strong support and not a proof by itself; the letter's own 1:8–2:2 is the better argument.
  - *Seed* (3:9): the lexicon takes it as the Spirit's working in the soul (`thayer`), and the JST says “the Spirit of God.” [[Mosiah 5:2]], “no more disposition to do evil,” is the Book of Mormon's description of the same birth.
  - **Write for a reader who is trying and still sins.** These verses describe a direction, not a perfect record. No sentence may leave that reader thinking that a repeated sin proves they were never born of God, and none may tell someone settled in a sin that it doesn't matter. [[Moro. 6:8]]; D&C 1:31–33.
- **2:1–2; 4:10. The advocate and the propitiation.** An advocate pleads another's cause: [[John 14:16]] has the word, [[John 16:26]] the Savior's promise. In D&C 45:3–5 He offers the Father not our record but His own “sufferings and death.” *Hilasmos* is an atoning sacrifice; [[Rom. 3:25]] has the related word and the mercy seat. **The Father is not the one who must be won over** (the site's second note at [[Heb. 7:25]]): He “loved us, and sent his Son to be the propitiation for our sins” (4:10). “For the sins of the whole world” (2:2): say it as widely as John does.
- **2:12–14. Little children, fathers, young men.** Ages, stages in the faith, or everyone addressed three ways: commentators divide (`cambridge-1-john-2`† [36]). Build no scheme of spiritual growth on it.
- **2:15–17. “Love not the world.”** The same John wrote that “God so loved the world” ([[John 3:16]]). Here it is the world set against God, which verse 16 describes; not the earth, people outside the Church, or ordinary work and pleasure. So too 5:19.
- **2:18–19. Antichrist.** The word is only in 1 and 2 John. The readers had heard that one “shall come”; John answers that there are “many” already. The Bible Dictionary: “one who would assume the guise of Christ but in reality would be opposed to Christ”; “The great antichrist is Lucifer” (`bd-antichrist`† [1]). *New Testament Minute* [28]–[29] is good on the word, but says that no single opponent is spoken of in the New Testament: don't follow it against the site's note on the man of sin at [[2 Thes. 2:3]]. The Book of Mormon calls Korihor “Anti-Christ” ([[Alma 30:12]]). **Name no modern person, church or movement, and don't invite the reader to look for one.**
- **2:18. “It is the last time.”** Greek “hour.” `jackson-nt-prophecies-apostasy` [26] reads it of the closing days of the ancient Church: a good Latter-day Saint reading, and to be given as a reading.
- **2:19. “They were not of us.”** Of particular teachers who set out to draw others away (2:26). It doesn't say that everyone who leaves the Church never believed, and the note says so in a sentence. The full caution is at [[2 Jn. 1:10]].
- **2:20, 27. The anointing.** The Holy Ghost, by whom they know the truth for themselves; [[John 14:26]], [[Moro. 10:5]]. “Ye need not that any man teach you” is said by a man who is teaching them: they don't need the new teachers. It isn't against teachers, prophets or study. Priests and kings were anointed (`thayer`): a clause at most, and nothing about any modern ordinance.
- **3:2. “We shall be like him.”** State it as the Church states it, plainly and without speculation. We are God's children now; what we shall be has not been fully shown; when Christ appears we shall be like Him. [[Moro. 7:48]] says it in nearly the same words, D&C 76:58 and 84:38 say what is promised, and the Church's essay says that through the Atonement of Jesus Christ all people may “progress toward perfection and ultimately realize their divine destiny” (`gt-becoming-like-god`† [5], quoting the family proclamation). KnoWhy 701 (`sc-knowhy-701`†) has early Christian writers. Agree with the notes at [[Ps. 82:6]] and [[Rom. 8:17]]. Say nothing about what God was before, or about worlds. End on John's own point, verse 3: “every man that hath this hope in him purifieth himself.”
- **3:1; 5:1. Children of God in two senses.** Every person is a child of God ([[Acts 17:28]]); John speaks of those born again as Christ's. Hold both, as [[John 1:12]] does.
- **3:8–10. “The children of the devil.”** By imitation, as at [[John 8:44]]. It names a way of living, never a person or a people.
- **3:12, 15. Cain.** John says only why he killed: his own works were evil and his brother's righteous. The story is at [[Gen. 4:8]] and [[Moses 5:29]]–33: one sentence and the link. Nothing about a mark or a lineage. “Whosoever hateth his brother is a murderer” is about where hatred leads (`belnap-process-apostasy` [32]); pronounce no further on anyone.
- **3:19–21. “If our heart condemn us.”** God is “greater than our heart, and knoweth all things.” It has been read as comfort and as warning. **Proposed:** comfort first, since verse 19 is about assuring our hearts before Him; the other reading in a clause.
- **4:1–3. Trying the spirits.** John's test is what the spirit confesses about Jesus Christ. The Restoration returns to the question in D&C 50:23–24, 31–33, [[Moro. 7:16]]–17, and Joseph Smith's editorial “Try the Spirits,” 1842 (`jsp-times-seasons-1842-04-01`, `jsp-times-seasons-1842-04-01-p745`). D&C 129 gives “grand keys” for messengers. **Name it and link it, and no more:** don't explain it or say where else it is understood (*New Testament Minute* [69] does). [[1 Thes. 5:21]] has the note on proving all things.
- **4:2–3. Docetism, how much is known.** Later writers fought teachers who said that Christ only *seemed* to have a body. That John's opponents held this in full is an inference: “their beliefs apparently had Docetic elements” is as far as `blumell-judd-pierce-hebrews` [65] goes; *New Testament Minute* [33]–[34] is surer than the evidence. `ellison-jesus-humanity`† [11]–[18] compares Ignatius and Polycarp, a generation later. Say what the letter says, then “may have been an early form of.” Then why it matters: if He had no body, He did not suffer, die or rise. [[Alma 7:11–12]]; [[Luke 24:39]]. Don't turn it against other churches' creeds.
- **4:8, 16. “God is love,” and 1:5, “God is light.”** Statements about His character, not that love is God or that He is a force. “John is not saying that God is literally light” (`blumell-kraus-johannine`† [11]); D&C 88:6–13 says that light proceeds from Him. Love begins with Him (4:10, 19): `richardson-love-of-god`† [12]–[18]. Don't argue whether divine love is conditional: He loved first, and His love is “perfected” in those who keep His word (2:5; 4:12).
- **4:7. “Every one that loveth is born of God.”** Honor love wherever it is found, and don't make the verse deny the need of faith and baptism.
- **4:12. “No man hath seen God at any time.”** Moses did; Joseph Smith did. The JST adds “except them who believe.” [[John 1:18]] has the full note (JST John 1:19; D&C 67:11; Moses 1:11), and [[1 Tim. 6:16]] already quotes this verse's JST: agree with both. What this note adds is John's reason for saying it here: the unseen God is known where His children love one another (4:12, 20).
- **4:12–16. “God dwelleth in us.”** By the Spirit, says John (3:24; 4:13); so D&C 130:22. D&C 130:3 rejects the idea that the Father and the Son dwell in a man's heart, but it is explaining [[John 14:23]]. Bring it in only if it helps.
- **4:18. “Perfect love casteth out fear.”** The verse most likely to hurt the reader it was meant for. Write it for someone who is anxious:
  - The fear is of punishment, at “the day of judgment” (4:17). The footnote on “torment” has “correction, punishment.” It isn't alarm at danger, grief, or an illness, and John isn't scolding anyone who has them.
  - It isn't reverence either, “the fear of the LORD”: [[Ps. 111:10]] and [[2 Cor. 5:11]] have that.
  - The love that casts it out begins with God's: “he first loved us” is the next verse. “Not made perfect” means not finished. It doesn't mean rejected.
  - Mormon says “perfect love casteth out all fear” of his own courage ([[Moro. 8:16]]). Elder Uchtdorf's talk is on this verse (`uchtdorf-perfect-love` [18], [55]–[61]). A psychologist's list for Latter-day Saints with scrupulosity puts 1:7–9 and 4:18–19 among the scriptures that help (`mcclendon-anti-scrupulosity`† [34], [91]).
- **4:19. “We love him.”** The oldest Greek text has only “we love” (`biblehub.com/texts/1_john/4-19.htm`). A clause: His love is why we love at all.
- **5:6–8. Water and blood.** The verse is hard, and the note says so. The chief readings are Christ's baptism and His death; the water and blood from His side ([[John 19:34]]); or cleansing and the ordinances (`cambridge-1-john-5`† [19]). **Proposed:** the first as the likeliest (against teachers who denied that the Son of God really died), the second in a clause with the link, then Moses 6:59–60, which has the same three, water, blood and Spirit, as the elements of a new birth: a true parallel, and not proof of what John meant. [[Moses 6:59]] has the note; `bradshaw-bowen-born-again` (not opened) is on it.
- **5:7. The three heavenly witnesses.** Say it plainly and without alarm. The words from “in heaven” to “in earth” are not in the early Greek manuscripts or the early translations. They came in through Latin copies, reached the printed Greek text in Erasmus's third edition in 1522, and so reached the King James translators. `wayment-textual-criticism` [20] and `blumell-greek-text-kjv` [31], [47] are the sources. Three cautions:
  - **The sources disagree on dates.** Wayment has “a late fourteenth-century Greek manuscript”; Cambridge has none “earlier than the fourteenth century”; Blumell and *New Testament Minute* [91] say the sixteenth; on the first Latin witness they differ too. Write “no Greek manuscript before the late Middle Ages.”
  - Wayment calls the words “forged.” Don't: how they came in is not known that surely. “Added” is enough.
  - Nothing is lost. That the Father, the Son and the Holy Ghost are one is taught in [[2 Ne. 31:21]], [[3 Ne. 11:27]] and D&C 20:28, which don't depend on this verse. The Church's edition prints no JST change here, which settles nothing about the manuscripts.
- **5:13. “That ye may know that ye have eternal life.”** Assurance is real and John means it; eternal life has begun in those who have the Son (5:12). A person can still turn away ([[2 Ne. 31:20]]; D&C 20:32–34). Don't tie it to having one's calling and election made sure.
- **5:16–17. The “sin unto death.”** John doesn't say what it is. *New Testament Minute* [103] identifies it with denying the Holy Ghost, the likeliest Latter-day Saint reading; D&C 64:7 has the phrase, “who have not sinned unto death,” and doesn't define it either. The note must agree with [[Matt. 12:31]] and [[Heb. 6:4]] and link to them for that sin. It says these things:
  - The verse is about **praying for a brother who has sinned**, and its promise comes first.
  - John gives no sign by which to recognize the sin, and doesn't forbid the prayer: “S. John, even in this extreme case, does not forbid intercession” (`cambridge-1-john-5`† [49]).
  - It names no list, and nobody should conclude from it that they or someone they love is past praying for. Pronounce on no one's state. Don't bring in suicide, or an ordinary grave sin, even to deny it.
- **5:21. “Keep yourselves from idols.”** Idols were everywhere in their cities (*The Roman World*). That John also means false ideas of God, after verse 20, is an inference; give it as one.

## Restoration connections

- **1:1–3:** 3 Ne. 11:14–15; D&C 76:22–23. **1:5–7:** D&C 50:23–24; 88:67; 93:36–37. **1:9:** D&C 58:42–43; 64:7. **2:1:** D&C 29:5; 45:3–5; 110:4.
- **3:1–3:** [[Moro. 7:47–48]], the closest parallel in scripture; Mosiah 5:7; Alma 5:14, 19; D&C 35:21; 38:8; 130:1–2. That Mormon's words and John's agree is worth a note; how they come to agree is not known, and the note doesn't guess.
- **3:17:** [[Mosiah 4:19–22]]; D&C 42:30–31. **5:4:** D&C 76:53. **5:14:** 3 Ne. 18:20; D&C 46:30; 50:29–30.
- **John himself.** D&C 7, that he would tarry, is at [[John 21:22]]. A link in chapter 1's `setting` at most.

The site's own notes not already named above, to agree with and link, not rewrite: [[John 1:1]], [[John 15:13]], [[John 20:31]]; [[Rom. 8:15]]; [[1 Cor. 13:12]]. Several notes in other books already explain a verse of this letter: search `content/` for `1 Jn` before writing. Theme pages that touch it: Job's *daysman-betwixt-us* and Micah's *plead-my-cause* (the advocate).

## Sources for 1 John

Opened or sampled, except those marked “not opened.” *Come, Follow Me* and the student manuals are finders and are never cited; no Scripture Helps chapter covers these letters.

**Studies**

- `blumell-judd-pierce-hebrews` [53]–[69] (Religious Studies Center): authorship, date, audience and the outline of all three letters, balanced. The first place to look for background.
- `ellison-jesus-humanity`† (`rsc.byu.edu/thou-art-christ-son-living-god/preserving-erasing-jesuss-humanity-tensions-1-2-john-early-christian-writings-visual-art`): the denial of Christ's body; [31]–[32] Restoration scripture on His suffering.
- `richardson-love-of-god`† (`rsc.byu.edu/sperry-symposium-classics-new-testament/love-god`): God is love, and full joy.
- `belnap-process-apostasy` [31]–[39]: hatred among the Saints, and love as John's answer.
- `brooks-john-beloved`† (`rsc.byu.edu/sperry-symposium-classics-new-testament/john-beloved`): John as a witness of the Atonement; looked at in outline only.
- `marsh-twilight`† (`rsc.byu.edu/go-ye-all-world/twilight-early-church`): John's last years. It states dates and heresies as more settled than they are.
- `jackson-nt-prophecies-apostasy` [26], [36]; `williams-jst-epistles` [149], [168]; `wayment-textual-criticism` [20]; `blumell-greek-text-kjv` [31], [47]; `huntsman-gospel-john` and `judd-who-wrote-gospels` (not opened for this survey; for the Gospel's authorship).
- KnoWhys: 701 (3:2, exaltation), 501 (born again), each †.

**Commentaries**, each for what it is good at. Bible Hub's are at `biblehub.com/commentaries/<name>/1_john/<chapter>.htm`.

- `blumell-kraus-johannine`†: Blumell and Kraus, *New Testament Minute: 1 John* (Scripture Central, 2023), `https://scripturecentral.org/archive/books/book-chapter/13-john`; give it `"verseByVerse": true`. The Latter-day Saint one: Restoration scripture, the JST. Surer than it should be about docetism and the date of the words in 5:7.
- `byu-1-john-rendition`†: BYU's new rendition, `byustudies.byu.edu/online-book/the-first-epistle-of-john-a-new-rendition/1-john-<1–5>-133`. A modern Latter-day Saint translation, with almost no notes. Good for a hard sentence.
- **A lesson from James** (2026-12-30): the *Cambridge Bible* stood behind about half of that letter's parts, because it answers almost any question in one call. Open it for the questions it answers best, not first and not by habit: begin with the studies above, then the lexicon, the Bible Dictionary, and the other commentaries, each for what it is good at.
- *Cambridge Bible* (Plummer): the argument, and honest caution on 5:6–8 and 5:16. *Expositor's Greek Testament*: tense and image. *Vincent's Word Studies*: single words. *International Critical Commentary* (Brooke): manuscripts, the fullest. *Meyer* and *Alford*: the competing readings side by side. *Ellicott* and *Barnes*: plain explanation.
- `thayer`, `greek-nt`, and `node scripts/greek.mjs`.

**The Church's own:** `bd-john`, `bd-john-epistles`†, `bd-antichrist`†, `bd-advocate`†, `gs-advocate`, `gs-sons-and-daughters-of-god`, `gt-becoming-like-god`†. Talks that explain a verse: `uchtdorf-perfect-love` (4:18), `christofferson-love-of-god` (4:8; 5:3), `holland-grandeur-of-god` (4:10–11), `tanner-advocate` (2:1), Renlund's “Choose You This Day” (Oct. 2018; 2:1–2).

**Not readable, or not found:** Westcott's *Epistles of St. John* (not on Bible Hub; two archive.org texts tried, neither usable); BYU Studies' New Testament charts on these letters (no text). No BYU Studies or *Interpreter* article on 1 John as a whole was found.

## Theme candidates

None chosen; proposed at the end, when all three letters have been written and can be read together.

## Checks after a change

- `node scripts/check-kjv.mjs 1-john`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 1-john <n>` for each chapter.
- **One batch:** 1–5 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `1JN`), `source-spread.mjs 1-john --quiet` and `check-content.mjs 1-john --repeats`. Writing 2 and 3 John after this book lets them link to notes that exist.
- Look for these across chapters: the author discussed only at 1:1; chapters 1, 3 and 5 saying the same thing about sin in believers; antichrist told once, with no one named; docetism always “may”; agreement with John 1:18 at 4:12, and with Matthew 12:31 and Hebrews 6:4 at 5:16; “God is love,” “abide” and “born of God” each explained once; nothing that would wound an anxious reader or one whose family has left.
