# Hebrews brief

Book-level decisions for the Epistle to the Hebrews. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“let's do the Book of Hebrews. This ought to have a lot of good stuff in it”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs hebrews` prints what the repository shows; the history is `git log -- content/hebrews`. What a script can't see:

- **All thirteen chapters are written, checked and reviewed** (2026-12-29). Codex has read each one and all thirteen side by side, and its findings are settled. The book went live on 2026-12-29 (author: “merge Hebrews to main and go live when it's done”).
- **The text.** `data/kjv/hebrews.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ, after one spelling was added to `fetch-kjv.mjs`).
- **Its guides** are the volume's *Paul's Journeys and Letters* (the authorship question in a table row) and *Temple and Synagogue* (the worship the letter argues from).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Hebrews is one long argument from the Old Testament, so a reader loses it in two ways: not knowing the passage being quoted, and not seeing what the point is for. A chapter supplies both. A reader's questions (a start, not a limit):

- *Why is this being argued at all?* Why angels, why Moses, why Aaron: say what the comparison does for tired readers who might drift away (2:1; 3:12; 10:25, 32–39; 12:3, 12).
- *What does the quoted scripture say where it stands, and what does Hebrews do with it?* In a sentence or two, then the link to the site's note on that passage.
- *What does this word mean?* “Express image,” “succour,” “provocation,” “the captain of their salvation,” “strong meat,” “forerunner,” “without descent,” “surety,” “carnal commandment,” “testator,” “the substance of things hoped for,” “author and finisher,” “bastards,” “conversation.”
- *How could the Son of God be “made perfect” or “learn obedience”?* 2:10; 5:8–9; 7:28.
- *Is there no way back?* 6:4–6; 10:26–31; 12:17. A frightened reader comes to these verses; write for that reader.
- *What does a Latter-day Saint know here that others don't?* Melchizedek, the priesthood and its oath, the temple veil, the church of the Firstborn, the Father of spirits, the dead who are not made perfect without us.
- *What does this have to do with me?* 2:18; 4:14–16; 6:10–12, 19; 10:19–25, 35–36; 11; 12:1–13; 13:1–6. The letter's own “let us” sentences say where each argument was going; `christ` can use them.

**Christ is the subject of every chapter.** `christ` therefore must not repeat the notes: it takes the chapter's own claim about Him, in the chapter's words, and says it once.

**Where answers come from** is `STANDARDS.md` §1's order, and **a variety of sources** (§4 rule 11). The studies and the commentaries below come first: they are closer to the site's semi-academic voice than a conference talk (author, 2026-12-29). A talk is cited where it explains the verse or settles what it teaches, as at 5:7 and 6:4–6, never because it quotes the verse or to end a note with counsel. This letter has at least five commentaries of different kinds (see the list): **don't lean on one**. The likeliest to take over the book is Draper and Rhodes's *New Testament Minute*, which answers almost any question here in one call. If no reader would stop to ask a question, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `hebson` | 1–4 | The Son and His Brethren |
| `hebpriest` | 5–10 | The Great High Priest |
| `hebfaith` | 11–13 | Running with Patience |

The seams are inside chapters: 4:14 opens the high-priest argument and 10:19 begins the call to draw near. Chapters 4 and 10 say so where they reach it, and the page keeps whole chapters.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The place named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Who wrote Hebrews | 1:1 |
| Who the readers were, and their danger | 1 (`setting`); 10:32–34 has what they had suffered; 10:25 the meetings |
| “Express image of his person” | 1:3 |
| Why Jesus is compared with angels; the chain of seven quotations | 1:4–5 |
| “This day have I begotten thee” | 1:5; [[Ps. 2:7]] (5:5 links back) |
| The Firstborn | 1:6 (12:23 links back) |
| Psalm 8, “a little lower than the angels” | 2:6–9; [[Ps. 8:5]], [[Ps. 8:6]] |
| “Made perfect,” the Greek word and what it means of Jesus | 2:10 (5:9; 7:19, 28; 9:9; 10:1, 14; 11:40; 12:23 link back) |
| Brother, flesh and blood, the fear of death, “succour” | 2:11–18 |
| “Apostle and High Priest” | 3:1 |
| Moses the servant and the Son over the house | 3:2–6; [[Num. 12:7]] |
| Psalm 95, the provocation, the oath | 3:7–11; [[Ps. 95:8]], [[Num. 14:28]] |
| God's rest | 4:1–11; [[Ps. 95:11]] (3:11, 18 point forward) |
| “Jesus” meaning Joshua | 4:8 |
| “Tempted like as we are, yet without sin”; the throne of grace | 4:15–16 |
| “Called of God, as was Aaron” | 5:4; [[A of F 1:5]] |
| “Strong crying and tears”; “learned he obedience” | 5:7–8 |
| “The principles of the doctrine of Christ” | 6:1–2 (with the JST) |
| “Impossible … to renew them again” | 6:4–6 (10:26 and 12:17 link back); [[Matt. 12:31]] has the unpardonable sin |
| God swearing by Himself; the anchor; within the veil | 6:13–20; [[Gen. 22:16]] |
| Melchizedek | 7:1–3; [[Gen. 14:18]] has the man and [[Ps. 110:4]] the argument (5:6, 10 and 6:20 point forward) |
| Tithes, Levi in Abraham's loins | 7:4–10 |
| The change of priesthood and law; the oath | 7:11–22 |
| “Ever liveth to make intercession” | 7:25 |
| Pattern and shadow | 8:5; [[Ex. 25:9]] (9:23; 10:1 link back) |
| The new covenant | 8:6–13; [[Jer. 31:31]] (10:16–17 link back) |
| The tabernacle's rooms and furniture | 9:1–5; [[Ex. 26:31]] |
| The Day of Atonement and “once” | 9:7–14, 24–28; [[Lev. 16:2]] |
| “Testament” and “covenant” | 9:15–17 (with the JST) (7:22; 8:6 link here) |
| Blood and remission | 9:22; [[Lev. 17:11]] |
| “Sacrifice and offering thou wouldest not” | 10:5–10; [[Ps. 40:6]] |
| “Through the veil, that is to say, his flesh” | 10:19–20; [[Matt. 27:51]] |
| “The just shall live by faith” | 10:38; [[Hab. 2:4]], [[Rom. 1:17]] |
| What faith is | 11:1 (with the JST) |
| “Strangers and pilgrims”; the city | 11:8–16 (13:14 links back) |
| The unnamed sufferers | 11:35–38 |
| “They without us should not be made perfect” | 11:40 (with the JST) |
| The race, the witnesses, the shame of the cross | 12:1–3 |
| Chastening | 12:5–11; [[Prov. 3:11]] |
| The Father of spirits | 12:9 |
| Esau | 12:16–17; [[Gen. 25:34]] |
| Sinai and Zion; the church of the Firstborn | 12:18–24; [[Ex. 19:16]], [[Ex. 20:19]] |
| “A consuming fire” | 12:29; [[Isa. 33:14]] |
| Angels unawares | 13:2; [[Gen. 19:1]] |
| “The same yesterday, and to day, and for ever” | 13:8 |
| “Without the gate” | 13:10–13 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The writer.** The King James title names Paul; the letter names no one. `bd-pauline-epistles` [63] says Paul wrote it and that “the ideas are certainly Paul's.” `szink-hebrews-authorship` [8]–[19] and `blumell-judd-pierce-hebrews` [11]–[13] set out both sides. Joseph Smith “never made any direct statement regarding the complex issue” (Szink [34]) but spoke of Paul as the source of 11:4 ([38]–[40]); Church leaders have often said “the writer of Hebrews” ([36]). **Proposed:** one note at 1:1 states the question and gives the site's reading, that the teaching stands with Paul's and that who held the pen isn't known. Everywhere else the text says “Hebrews says” or “the writer,” as the site already does in Psalms; never “Paul says” except when reporting that Joseph Smith attributed a verse to him, and never “he” in a way that decides it. It is not reopened after 1:1.
- **Date and place.** `bible-chron-nt` and the guide have about 60–62; `blumell-judd-pierce-hebrews` [14] allows 60–100 and thinks it likely before the temple fell in 70. **Proposed:** every chapter carries the same `when`: “Written probably in the A.D. 60s, before the temple fell; the writer, year and place are uncertain.” Hebrews speaks of the *tabernacle*, never of Herod's temple: don't describe it as if it did.
- **The readers** were Christians who knew the Old Testament well, probably mostly of Jewish background (`blumell-judd-pierce-hebrews` [17]). That some were going back to the synagogue is an inference; say it as one.
- **How to speak of the law and the Jews.** The old covenant was God's own, a “shadow” because it was true to what casts it. No sentence should read as contempt for Judaism, ancient or present, or say that God cast off Israel; [[Rom. 11:1]] and [[Jer. 31:36]] are the guard. What Hebrews calls old is the Levitical order.
- **The Greek Old Testament.** Hebrews quotes the Septuagint, and in places its words differ from the King James Old Testament (`mcclellan-ot-in-nt` [43]). Say so only where the argument turns on it: 2:7, 10:5, 11:21, perhaps 1:6 and 12:26.
- **The temple.** Hebrews' veil and holiest place mean much to an endowed reader. Say what scripture and the prophets have said in public: the veil, the presence of God, covenants, the oath. Describe no modern ordinance and hint at none.
- **Spelling.** “Melchisedec” only inside a quotation from Hebrews; “Melchizedek” elsewhere. The reference is `[[Heb. 4:16]]`.
- **Greek** only where it pays off (`STANDARDS.md` §3): *charaktēr* (1:3), *archēgos* (2:10; 12:2), *teleioō* (2:10), *diathēkē* (9:15–17), *hypostasis* (11:1), *paideia* (12:5). Not a Greek word for every note.
- **Long chapters: save in pieces** (7, 9, 10, 11, 12). Every writer saves the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then adds two or three notes at a time by Edit.
- **Chapter 11 is not a tour of Old Testament stories.** The site has every one of them. A note belongs where Hebrews says something Genesis or Exodus does not (Abraham reckoning that God could raise Isaac, 11:19; Moses esteeming “the reproach of Christ,” 11:26), or where the reader stops (11:1, 3, 21, 35–40); the rest is `plain` and links.

## The Joseph Smith Translation

The Church's edition has it at 1:6–7; 4:3, 5, 12; 6:1–10; 7:3, 19–21, 25–26; 8:4; 9:15–18, 20, 26; 10:1, 10, 13; 11:1, 35, 40. Appendix pages: `…/study/scriptures/jst/jst-heb/<1|4|6|7|11>`; key `jst-heb-7` exists, the others are proposed as `jst-heb-1`†, `jst-heb-4`†, `jst-heb-6`†, `jst-heb-11`†. `williams-jst-epistles` [111]–[112], [156]–[171], [176] discusses most of them. Use it where it answers the reader's question:

- **4:3** turns the oath into a promise too: “If they will not harden their hearts, they shall enter into my rest.”
- **6:1** “not leaving.” Joseph Smith's own reason, spoken in 1843: “If a man leaves the principles of the doctrine of Christ, how can he be saved in the principles?” (`rsc.byu.edu/words-joseph-smith/15-october-1843-sunday-morning-temple-stand`; the Joseph Smith Papers has the document).
- **7:3** It is the *order* that is without father or mother; and all who are ordained to it “are made like unto the Son of God.”
- **7:26** Christ needed no offering for Himself, “for he knew no sins.”
- **8:4** He offered His own life “while he was on the earth.”
- **9:15–17** “covenant” for “testament,” “victim” for “testator.”
- **9:26** “the meridian of time” for “the end of the world.”
- **11:1** “assurance” for “substance.”
- **11:40** see below.

## Contested and sensitive questions

- **1:5–6, “this day have I begotten thee”; “when he bringeth in the firstbegotten.”** Jesus was the Son before He was born ([[D&C 93:21]]; Moses 4:1–2). The psalm was sung of a king's enthronement ([[Ps. 2:7]]); [[Acts 13:33]] applies it to the Resurrection. Don't build a doctrine of when He became the Son. The JST of 1:6 is about who the ministers of flame are.
- **1:8, “Thy throne, O God.”** The Father speaks to the Son. [[Ps. 45:6]] has the king it was first sung to.
- **2:10; 5:8–9, “made perfect.”** He was without sin (4:15) and still was “made perfect through sufferings.” Completed, made fully what a Savior must be; D&C 93:12–14 (“received not of the fulness at the first”); Alma 7:11–13; [[Matt. 5:48]] with 3 Ne. 12:48. `bowen-brethren-hebrews-2` and `sc-knowhy-697` add a ritual sense, initiation into priestly office: give it as a possible second sense, not the meaning.
- **2:14, the devil's “power of death.”** Broken by the death of Christ. 2 Ne. 9:7–10. The devil does not decide who dies.
- **4:15.** Tempted in all points: a real temptation, really refused (`millet-mediator-new-covenant` [21]; D&C 20:22). No list of which temptations.
- **5:7–8, of Christ or of Melchizedek?** A note on the JST manuscript says that the two verses “allude to Melchizedek, and not to Christ.” Elder McConkie read them of both, since Melchizedek was a type of Christ (`williams-jst-epistles` [162]–[164]). **Proposed:** read the verses of the Savior, as the site does at [[Isa. 38:5]], say in two sentences what the note says and how it has been understood, and leave it there. “Was heard” though He died: He was saved *out of* death, and strengthened ([[Luke 22:43]]).
- **6:4–6; 10:26–31.** The hardest verses in the book. Two things are taught from them, and the note gives both:
  - *Who has fallen past renewal.* Joseph Smith took 6:4–6 as an exception to falling and being renewed (`rsc-words-js-1844-03-10` [8]), and D&C 76:31–38 describes the same people: they had known by the Holy Ghost, and they turned against it knowingly. Richard G. Scott, “Peace of Conscience and Peace of Mind” (Oct. 2004), cites 6:4–8 for the unpardonable sin and for nothing less. [[Matt. 12:31]] has the full note.
  - *A warning to everyone else.* Elder Renlund cites both passages, in the notes to three talks (`renlund-joyful-choice`, note 28; “Your Divine Nature and Eternal Destiny,” Apr. 2022; “Accessing God's Power through Covenants,” Apr. 2023), against planning a sin and counting on easy repentance afterward, in the same breath as God's promise “to freely forgive.”
  - Then say plainly that these verses do **not** tell a person who has sinned, even seriously, or doubted, or been away for years, that there is no way back; that the writer is “persuaded better things of you” (6:9) and says so at once; and what scripture promises everyone who repents (D&C 58:42; Mosiah 26:29–30; Alma 34:31; Moro. 6:8). Pronounce on no one's state.
- **12:17, Esau “found no place of repentance.”** What he sought with tears was the blessing, and what he could not change was the loss of it (Gen. 27:34–38). It isn't a man begging God for forgiveness and being refused. Esau's later kindness to Jacob is at [[Gen. 33:4]].
- **7:3, “without father, without mother.”** The JST settles it for this site. The argument from Genesis's silence (`blumell-judd-pierce-hebrews` [20]) is how others read the King James text: a clause at most. Whether he was Shem is at [[Gen. 14:18]], not here.
- **7:11–12, 18–19.** The Levitical priesthood could not bring people to the Father's presence; D&C 84:18–27 and 107:13–20 say what it does hold. The Aaronic Priesthood is not despised: it was restored (D&C 13).
- **7:12; the priesthood claim.** State what the Church teaches about authority plainly (5:4; the fifth article of faith; D&C 84:33–44) without a word against other churches' ministers. In Joseph Smith's 27 August 1843 sermon on this chapter there are sharp words about them: don't quote those.
- **8:7–13, “finding fault.”** With them, the people, it says in verse 8. The covenant that failed was one they broke.
- **9:4.** The golden censer or altar of incense, and what was in the ark: [[1 Kgs. 8:9]] and [[Num. 17:10]] have it. One short note, or a link.
- **9:22; 10:4.** Why blood? [[Lev. 17:11]]. Keep Draper's candor (`draper-hebrews-9`† [26]–[27]): Hebrews does not say why God required this death, and neither does the site pretend it does.
- **9:27, “once to die, but after this the judgment.”** The verse is about once. Name no doctrine it is used to attack; the spirit world and preaching to the dead ([[1 Pet. 4:6]]; D&C 138) in a clause if the reader will ask.
- **11:3.** “Things which are seen were not made of things which do appear” does not say that God made the world from nothing (D&C 93:33; 131:7–8).
- **11:35–37.** The mother and her seven sons (2 Maccabees 7) and the tradition about Isaiah: `mcclellan-ot-in-nt` [44]–[53]. Describe the suffering; don't dwell on it. **Some were delivered and some were not, by the same faith**: that is the point of the turn in the middle of 11:35, and no reader whose prayer was not answered should be told their faith was short. [[Dan. 3:18]] and its theme page.
- **11:40.** Two true readings, and Joseph Smith taught from both. The KJV text he used for the salvation of the dead (D&C 128:15, 18; `rsc-words-js-1844-03-10` [8]); the JST has “God having provided some better things for them through their sufferings, for without sufferings they could not be made perfect.” `williams-jst-epistles` [170]–[171] explains, from Robert J. Matthews. Give both and choose neither.
- **12:5–11, chastening.** *Paideia*, the training of a child (Thayer). `christofferson-chasten`. Not every sorrow is a punishment or sent by God: say so in a sentence, and say nothing that could excuse a parent who harms a child.
- **12:9, “the Father of spirits.”** A plain witness that we are God's children: [[Acts 17:28]]; [[Num. 16:22]]; D&C 76:24; the family proclamation.
- **12:23.** D&C 76:54, 67, 94; 93:21–22; 107:19. “The spirits of just men made perfect”: D&C 129:3; 76:69.
- **13:4.** Marriage is honorable, and the bed undefiled within it. Brief and warm. It is not an argument with those who are single.
- **13:8.** Of Christ's constancy, not a denial that He grew or was resurrected (5:8), nor that His Church receives new revelation.
- **13:10, “an altar.”** Several readings; Christ's offering is the safe one. Don't press the sacrament into it.
- **13:17, “obey them that have the rule over you.”** The reason given is that they “watch for your souls, as they that must give account.” D&C 121:41–46 is its Restoration companion. Nothing that could be used to demand obedience to abuse.

## Restoration connections

Use each where the verse really meets it. D&C 76:20–24 with 1:2–3; [[Moses 1:33]] with 1:2; JS—H 1:17 with 1:3; Moro. 7:29–31 with 1:14; Mosiah 3:7 and Alma 7:11–13 with 2:14–18; D&C 62:1 with 2:18; Jacob 1:7, Alma 12:33–37 and 13:12–16, D&C 84:19–25, and Moro. 7:3 with 3–4; D&C 6:2 or Hel. 3:29–30 with 4:12; D&C 45:3–5 with 7:25; Alma 13:1–19, JST Gen. 14:25–40, D&C 84:14–17 and 107:1–4 with 7; D&C 84:33–42 with 7:20–21; 2 Ne. 11:4, Jacob 4:5, Mosiah 13:27–33 and Alma 25:15–16 with 8–10; Alma 34:8–14 with 9:24–28 and 10:1–14; 3 Ne. 9:19–20 with 10:5–10; Ether 3:19–20 with 6:19 and 10:19–20; D&C 121:45 with 10:19–22, 35; Moro. 6:5–6 with 10:25; Ether 12:6–22 and Alma 32:21 with 11; D&C 45:11–14 with 11:13–16; D&C 128:15–18 with 11:40; D&C 122:8 with 12:3; D&C 95:1–2, 101:4–5 and Hel. 12:3 with 12:5–11; D&C 76:66–69 with 12:22–24; D&C 84:88 with 13:5; D&C 59:7–8 with 13:15–16.

**The site already says a great deal about Hebrews**, in the notes on the passages it quotes. Before writing a note, run `grep -rn "Heb\. <c>:<v>" content/*/chapters` and read what is there: agree with it, link it, and don't write it again. The fullest are [[Ps. 2:7]], [[Ps. 8:6]], [[Ps. 22:22]], [[Ps. 40:6]], [[Ps. 45:6]], [[Ps. 95:11]], [[Ps. 102:25]], [[Ps. 104:4]], [[Ps. 110:1]], [[Ps. 110:4]]; [[Gen. 14:18]], [[Gen. 22:16]]; [[Ex. 19:16]], [[Ex. 24:8]], [[Ex. 25:9]], [[Ex. 26:31]], [[Ex. 28:1]]; [[Lev. 16:2]], [[Lev. 17:11]]; [[Num. 12:7]], [[Num. 14:28]], [[Num. 19:2]], [[Num. 35:6]] (the city of refuge, for 6:18); [[Isa. 8:18]]; [[Jer. 31:31]]; [[Hab. 2:4]]; [[Hag. 2:6]]; [[Prov. 3:11]]. Give the real verse of the note when you link it.

## Sources for Hebrews

Searched: `search-lds.mjs` for some forty of the letter's words and questions; `cited-by.mjs` and the KnoWhys on each chapter; the *Scripture Helps* chapters and their endnotes; BYU Studies' *Come, Follow Me* page (lesson 44); Scripture Central's archive and *Interpreter* by web search; the Bible Dictionary and Guide to the Scriptures. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page. “Opened” means the page loads and was sampled, not read through; read what you cite.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finders, never cited:** *Scripture Helps: New Testament*, `45-hebrews-1-6` and `46-hebrews-7-13`; the Student Manual chapters 48–49. Their endnotes name the talks.
- **RSC studies, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/hebrews-general-epistles` (`blumell-judd-pierce-hebrews`; Hebrews at [9]–[21] and on): the best short survey.
  - `how-new-testament-came-be/authorship-epistle-hebrews` (`szink-hebrews-authorship`).
  - `household-god/he-not-ashamed-call-them-brethren` (`bowen-brethren-hebrews-2`): 2:10–18.
  - `learn-me/his-own-blood-he-entered-once-holy-place` (`draper-hebrews-9`†): 9:11–28, conscience, mediator. The other printing (`thou-art-christ-son-living-god/…-jesus-hebrews-9`) is the same study; use one key.
  - `celebrating-easter/christ-our-advocate-high-priest` (`tanner-advocate-high-priest`): 2:16–18; 4:15–16; 7–10.
  - `new-testament-history-culture-society/mediator-new-covenant` (`millet-mediator-new-covenant`; [13]–[15], [21], [34], [38]).
  - `new-testament-history-culture-society/use-old-testament-new-testament` (`mcclellan-ot-in-nt`; [42]–[53]).
  - `sperry-symposium-classics-old-testament/melchizedek` (`judd-melchizedek`): 5:7–8; 7; 11:33–34 (its lions and fire beside JST Gen. 14:26).
  - `creation-sinai/promise-provocation` (`belnap-skinner-sinai`; [21]–[24]): 3–4 and 12:18–29. `sperry-symposium-classics-old-testament/provocation-wilderness-rejection-grace` (`thomas-provocation`).
  - `gospel-jesus-christ-old-testament/cutting-covenants` (`parker-cutting`): covenant and death, for 9:15–17; the oath, for 6:13.
  - `sperry-symposium-classics-doctrine-covenants/oath-covenant-priesthood-dc-84-0` (`oath-covenant-dc-84`†): 7:20–21; 12:23.
  - `vol-13-no-3-2012/belief-promise-power-faith` (`carter-belief-promise`†): 11, faith as trust in promises. It takes Paul as the author; the site doesn't argue with it. `these-three-abide/covenant-faith` (`covenant-faith`†): the meaning of faith.
  - `shedding-light-new-testament/condescension-god-according-paul` (`condescension-paul`†): 1:1–3; 2; 4:15–16; 12:2.
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`).
- **Joseph Smith on Hebrews:** 10 March 1844 (`rsc-words-js-1844-03-10`, or `jsp-discourse-1844-03-10`; 6:1–6; 11:40); 27 August 1843, a sermon on chapter 7 (`jsp-discourse-1843-08-27-clayton`); 12 May 1844 (`wjs-1844-05-12`; 12:29); before 8 August 1839 (`…/words-joseph-smith/before-8-august-1839-1`; 7:3; 11:40); 9 October 1843 (13:2); `ttp-joseph-smith-8`. Prefer the Joseph Smith Papers document.
- **Scripture Central:** KnoWhys 697 (the family of God; `sc-knowhy-697`), 698 (the temple; `sc-knowhy-698`), 643 (the JST and Melchizedek; `sc-knowhy-643`), 684 (faith; `sc-knowhy-684`†), 803 (the oath and covenant and the temple; `sc-knowhy-803`), 120 (Alma on Melchizedek), 247 (many Jerusalems; 12:22), 675 (the Day of Atonement in John). `knowhys.mjs hebrews <n>` for a chapter's own.
- ***Interpreter*:** “Restoring Melchizedek Priesthood” (`journal.interpreterfoundation.org/restoring-melchizedek-priesthood`; `interpreter-restoring-melchizedek`†); “Faith, Hope, and Charity: The ‘Three Principal Rounds’ of the Ladder of Heavenly Ascent” (6:1–20; `interpreter-three-rounds`†). Each gives its author's temple reading: use it as a possibility, within the convention above.
- **Talks.** `cited-by.mjs` lists about two hundred since 2000; these bear most on a verse. The list is for looking things up, not a list to work through: most notes need none of them. Read the talk, not the index; an index entry may be only a footnote. In `sources.yaml` already where a key is given.
  - 1:3: Oaks, “The Godhead and the Plan of Salvation” (`oaks-godhead-plan`); Holland, “The Grandeur of God” (Oct. 2003). 1:1–3: Holland, “The Only True God and Jesus Christ Whom He Hath Sent” (Oct. 2007).
  - 2:10–18; 4:15; 5:8: Matthew S. Holland, “The Exquisite Gift of the Son” (Oct. 2020); Oaks, `oaks-strengthened-atonement`; Soares, “Jesus Christ: The Caregiver of Our Soul” (Apr. 2021).
  - 3:1: Holland, “Prophets, Seers, and Revelators” (Oct. 2004). 4: Nelson, `nelson-overcome-world`; Joseph F. Smith on entering God's rest, in his *Teachings of Presidents of the Church* volume.
  - 4:12: Nelson, “Decisions for Eternity” (Oct. 2013). 4:15–16: Renlund, “Infuriating Unfairness” (Apr. 2021); Nelson, “Confidence in the Presence of God” (Apr. 2025); Klebingat (Oct. 2014).
  - 5:4: Nelson, “Honoring the Priesthood” (Apr. 1993), “Personal Priesthood Responsibility” (Oct. 2003). 5:7: Uceda, “The Lord Jesus Christ Teaches Us to Pray” (Oct. 2016). 5:8–9: Scott, “Jesus Christ, Our Redeemer” (Apr. 1997); Nelson, “Perfection Pending” (Oct. 1995; also 11:40, 12:6).
  - 6:19: Holland, “A Perfect Brightness of Hope” (Apr. 2020); Maxwell, “Hope through the Atonement of Jesus Christ” (Oct. 1998).
  - 7:11–21: Renlund, “The Priesthood and the Savior's Atoning Power” (Oct. 2017). 8:6; 9:11: Holland, “An High Priest of Good Things to Come” (Oct. 1999). 8:10; 10:16: Christofferson, “When Thou Art Converted” (Apr. 2004); Eyring, “Write upon My Heart” (Oct. 2000). 8:12; 10:17: Packer, “The Brilliant Morning of Forgiveness” (Oct. 1995).
  - 9:6–12: Kearon, “God's Intent Is to Bring You Home” (Apr. 2024). 10:10: Nelson, “The Atonement” (Oct. 1996). 10:32–36: Holland, `holland-cast`; Soares, “Covenant Confidence through Jesus Christ” (Apr. 2024).
  - 11: Uchtdorf, “Fourth Floor, Last Door” (Oct. 2016; 11:1, 6); Pingree, “Seeing the Promises Afar Off” (Oct. 2003; 11:13); Simmons, “But If Not…” (Apr. 2004; 11:33–37).
  - 12:1–3: Maxwell, “Lest Ye Be Wearied and Faint in Your Minds” (Apr. 1991); Nelson, `nelson-joy-survival`; Johnson, “Invite Christ to Author Your Story” (Oct. 2021). 12:5–11: `christofferson-chasten`; Christofferson, “Abide in My Love” (Oct. 2016). 12:9: Nelson, “We Are Children of God” (Oct. 1998).
  - 13:2: Burton, “I Was a Stranger” (Apr. 2016). 13:12: Christofferson, “The Living Bread Which Came Down from Heaven” (Oct. 2017). 13:20: Gong, “Good Shepherd, Lamb of God” (Apr. 2019).
  - *Teachings of the Prophet Joseph Smith* cites Hebrews in every chapter (most in 5–7, 11 and 12): look each passage up in the Joseph Smith Papers before calling it his.
- **The Church's reference works:** `bd-pauline-epistles` [63]–[73]; `bd-melchizedek`; `gs-rest`; Bible Dictionary, “Veil,” “Angels,” “Faith,” “Fasts” (the Day of Atonement). Guide to the Scriptures, “Church of the Firstborn,” does not load at `gs/church-of-the-firstborn`.
- **Greek:** `node scripts/greek.mjs hebrews <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`. The Greek Old Testament is `lxx-rahlfs` (Brenton's English on Bible Hub).
- **Commentaries, each for what it is good at** (all load; use several across the book, and not the same one first every time):
  - Draper and Rhodes (`draper-rhodes-hebrews`†, `"verseByVerse": true`; Richard D. Draper and Michael D. Rhodes, *New Testament Minute: Hebrews*, ed. Taylor Halverson, Scripture Central, 2023; `scripturecentral.org/archive/books/book-chapter/hebrews-16` for 1–6 and `…/hebrews-713` for 7–13, whose outlines give each passage's paragraphs): Latter-day Saint; the course of the argument and the Greek.
  - On Bible Hub, `biblehub.com/commentaries/<name>/hebrews/<c>.htm`: `cambridge` (`cambridge-hebrews`; history and the Old Testament quotations), `ellicott` (`ellicott-hebrews`; plain and brief), `egt`, the *Expositor's Greek Testament* (`egt-hebrews`†; the argument and the Greek), `vws`, Vincent's *Word Studies* (`vincent-hebrews`†; single words), `alford` (`alford-hebrews`†) and `meyer` (`meyer-hebrews`†; competing readings of a hard verse), `barnes` (`barnes-hebrews`†; customs). Their doctrine is their own: use them for words, customs and the argument.
  - **One key per work, and the chapter's own page in the ledger row's URL.** Not readable online: Draper and Rhodes's full volume (BYU Studies, 2021) and Wayment's translation of Hebrews; cite neither.

## Theme candidates

One chosen and written (2026-12-29), “Received Not the Promise,” and four that explain a known insight (live 2026-12-30): see `THEME-CANDIDATES.md`.

## Checks after a change

- `node scripts/check-kjv.mjs hebrews`; `PREVIEW=1` build with no warnings; `check-chapter.mjs hebrews <n>` for each chapter.
- **One batch:** 1–13 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `HEB`), `source-spread.mjs hebrews --quiet` and `check-content.mjs hebrews --repeats`.
- Look for these across chapters: the same `when`; the author named nowhere after 1:1; “made perfect” explained once and in agreement; 6, 10 and 12 saying the same thing about falling away; Melchizedek told once; the Day of Atonement told once, in 9; the site's Psalms notes linked and not rewritten; no contempt for the law.
