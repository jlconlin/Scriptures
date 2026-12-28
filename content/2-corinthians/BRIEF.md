# 2 Corinthians brief

Book-level decisions for the Second Epistle to the Corinthians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Read `content/1-corinthians/BRIEF.md` beside it: the same Church, the same conventions, and what is already explained there is linked and not explained again. [[Acts 18]]–20 tells the story behind both letters.

**Status (2026-12-27):** drafted from a survey made with the research scripts that night. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“go live with 1 Corinthians and do 2 Corinthians. I'll check in the morning”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 2-corinthians` prints what the repository shows; the history is `git log -- content/2-corinthians`. What a script can't see:

- **Set up in preview.** `data/kjv/2-corinthians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 13 chapters are written and reviewed** (2026-12-28), in one batch with nothing left open; 29 of 242 parts (12%) rest only on a verse-by-verse commentary.
- **Waiting for the author:** the picture (`visual.yaml`, candidate 1), whether the letter has a theme page, and going live.
- **Its guides** are the volume's: *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens, and *The Roman World* (`08-the-roman-world.md`). Read both: the first has the visits, the lost letters, the dates and what Acts leaves out. A note answers its own question and links to the guide's section for more, as Romans' notes do (`[Paul’s Journeys and Letters](/new-testament/guides/pauls-journeys/#what-acts-leaves-out)`).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” This is the most personal of Paul's letters and the hardest to follow. He changes subject without warning, answers accusations he does not repeat, and is sometimes bitterly ironic. Each chapter first says what has happened and what Paul is answering, then what a careful reader would stop and ask (a start, not a limit):

- *What had happened?* A painful visit, a letter written “with many tears” (2:4), Titus sent to find out how it was received, and good news (7:5–7). Chapter 1's `setting` tells the story once; a later chapter keeps a sentence and links to it.
- *What is he accused of?* Changing his plans (1:15–17), having no letters of recommendation (3:1), being bold in letters and weak in person (10:10), being a poor speaker (11:6), refusing their money (11:7; 12:13), taking it by a trick (12:16). A note names the charge the verse is answering, and says “seems” where the text only implies it.
- *Does he mean that?* In 11 and 12 he speaks “as a fool.” A reader who misses the irony hears boasting. `plain` keeps the irony so that it can be heard, and a note says it is there.
- *What does this have to do with me?* Comfort passed on (1:4), forgiving a person who has repented (2:7), a treasure in earthen vessels (4:7), godly sorrow (7:10), giving (8–9), strength in weakness (12:9).
- *What does this have to do with Christ?* Paul explains his own weakness from the Savior's: “though he was crucified through weakness, yet he liveth by the power of God” (13:4). `thread` shows that movement.
- *Where does Restoration scripture say the same thing more plainly?* See “Restoration connections.”

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). **This is the danger in this book.** There are few Latter-day Saint studies of it; they are thick on 5 and 12 and thin on 1–2, 6, 10–11 and 13, and BYU's own commentary on the letter is readable for every chapter and will answer everything. In 1 Corinthians 52 of 343 parts came to rest only on such a commentary, most of them where studies were few. So, before opening one: read the scripture that explains the verse (Acts; 1 Corinthians; the Old Testament passage Paul quotes; the Book of Mormon and the Doctrine and Covenants), the footnotes, the Bible Dictionary, the lexicon, the talks named below, and the site's own notes. A chapter with fewer real questions has fewer notes; don't fill it from a commentary.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `sccomfort` | 1–2 | The God of All Comfort |
| `scministry` | 3–7 | Treasure in Earthen Vessels |
| `scgiving` | 8–9 | A Cheerful Giver |
| `scweakness` | 10–13 | Strength Made Perfect in Weakness |

The Bible Dictionary's analysis (`bd-pauline-epistles` [27]–[31]) has the salutation and thanksgiving (1:1–11), Paul's own movements and feelings (1:12–2:17), the ministry of true Apostles (3:1–6:10), the report of Titus (6:11–7:16), the collection (8–9), the defense of his apostleship (10:1–12:10) and the conclusion. **Proposed:** its second and third parts are joined as 3–7, since a division can't break inside chapter 6; 7:5 takes up the story broken off at 2:13, and both chapters say so.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Corinth and its Church | [[1 Cor. 1]] and [[Acts 18]]; a sentence here |
| The visits and letters between 1 and 2 Corinthians; Titus | 1 (`setting`) |
| The trouble in Asia | 1:8 |
| Why his plans changed | 1:15–23 |
| “Earnest of the Spirit”; sealed | 1:22 (5:5 links back) |
| The man to be forgiven | 2:5–11; the case in 1 Corinthians at [[1 Cor. 5:5]] |
| The triumph, and the savour | 2:14–16 |
| Letters of commendation | 3:1–3 |
| The letter and the spirit; the new testament (covenant) | 3:6; the promise at [[Jer. 31:31]] |
| Moses' veil | 3:7–18; the story at [[Ex. 34:33]] |
| “The god of this world” | 4:4 |
| Treasure in earthen vessels | 4:7 |
| The earthly tabernacle and the house from heaven | 5:1–8 |
| The judgment seat of Christ | 5:10 |
| A new creature | 5:17 |
| Reconciliation; made “to be sin for us” | 5:18–21 |
| “Unequally yoked” | 6:14 |
| The Church as God's temple | 6:16, in a clause; [[1 Cor. 3:16]] |
| Godly sorrow | 7:9–10 |
| The gift for the poor at Jerusalem | 8:1–4; how it began at [[1 Cor. 16:1]], how it ended at [[Rom. 15:25]] |
| “He became poor” | 8:9 |
| “That there may be equality” | 8:13–15; the manna at [[Ex. 16:18]] |
| Sowing and reaping; the cheerful giver | 9:6–7 |
| Who the opponents were; “the very chiefest apostles” | 11:5 (10 and 12:11 link back) |
| Boasting, and why he does it | 11:16–18 (10:17 in a clause) |
| Why he took no pay from Corinth | 11:7–9; [[1 Cor. 9:12]] |
| What he suffered | 11:23–28 |
| The escape from Damascus | 11:32–33; [[Acts 9:25]] |
| The third heaven | 12:2–4; [[1 Cor. 15:40]] |
| The thorn in the flesh; grace sufficient | 12:7–10 |
| Signs of an apostle | 12:12 |
| “Examine yourselves” | 13:5 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** The Bible Dictionary puts the letters between A.D. 55 and 56, this one “during his journey through Macedonia” (`bd-pauline-epistles` [19]). The guide *Paul's Journeys and Letters* gives 55–57. **Proposed:** every chapter carries the same `when`: “Written from Macedonia, about A.D. 55–57.”
- **What happened between the letters.** The text gives a visit that caused sorrow (2:1; 12:14 and 13:1 call the coming visit the third), a letter written in tears (2:3–4; 7:8), and Titus's return (7:6–7). Whether that letter is 1 Corinthians, a lost letter, or part of this one is not known. `judd-epistles-paul` (“2 Corinthians”) sets out the possibilities; the Bible Dictionary puts the second visit before 1 Corinthians, others after (the guide has both). The guide calls the letter “with many tears” lost, after Frederick; Judd leaves it open, and so do the chapters. Say what the text says, that the rest is not certain, and choose none.
- **Is it one letter?** The tone changes at chapter 10, and some scholars think that two or more letters have been joined (`judd-epistles-paul`; `sc-knowhy-688`† [5]). BYU's commentary argues that it is one. **Proposed:** one short note, at 10:1, where a reader feels the change: say that the tone changes, that nobody knows why, and that the letter is read here as it stands. No other chapter raises it.
- **The chiasm of chapters 1–7** (`sc-knowhy-688`†, after Craig Blomberg) puts reconciliation (5:11–21) at the center. It is one scholar's outline. It may be mentioned once, in chapter 5, as a way of seeing that the letter turns on reconciliation, and never as the key to another chapter.
- **“We” and “us.”** Paul often means himself and his companions, sometimes all the Saints, and sometimes it is not clear. Say who is meant where a promise depends on it (1:21–22; 3:18; 5:18–20).
- **The Joseph Smith Translation.** The appendix has 5:16; the footnotes have 5:13; 6:1; 11:23, 29; 13:12. 5:16 and 11:29 (“anger not” for “burn not”) answer a reader's question; use them. Say what each says and what difference it makes. `jst-parallel-romans` is in `sources.yaml`; whether it is readable is in Romans' brief.
- **The law of Moses and the Jews (3).** Paul says the old covenant had glory (3:7–11). The veil is on hearts and is taken away when a person turns to the Lord (3:16). Never a judgment on Jews, then or now, or on the Old Testament, which this site explains at length; agree with the site's note on [[Ex. 34:33]].
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **`christ` sections.** Take the chapter's own statement of Him: 1:3–5, 20; 2:14; 3:14–18; 4:5–6, 10–14; 5:14–21; 6:2; 7:10 (with [[Alma 36]] if the writer's reading supports it); 8:9; 9:15; 10:1; 11:2–3; 12:9; 13:4. 8:9 and 5:21 are the letter's great sentences about the Savior: give them room.
- **Long chapters: save in pieces.** The writers of 5, 11 and 12 save the chapter as a small skeleton first, then add two or three notes at a time by Edit. Any writer may.

## Contested and sensitive questions

One approach for each. The writer reads the source again before writing the note and quotes from the page.

- **1:8, “we despaired even of life.”** An Apostle says he despaired. Let him say it. Do not hurry to the comfort, and do not guess what the trouble was beyond what [[Acts 19]] and the verse allow.
- **2:5–11, the man to be forgiven.** Many identify him with the man of [[1 Cor. 5]], as the Bible Dictionary does ([26]); others think he had wronged Paul himself. Say both in a sentence. The point is not in doubt: discipline had done its work, and Paul asks them to comfort him “lest perhaps such a one should be swallowed up with overmuch sorrow.”
- **3:6, “the letter killeth.”** Not a license to set aside commandments or the plain words of scripture. In the passage the letter is the law “written and engraven in stones,” and the Spirit is what writes it in the heart.
- **4:17, “our light affliction.”** Written by the man of 11:23–28. It is never said to a sufferer as a measure of their pain.
- **5:1–8, “absent from the body.”** The verse is not a denial of the Resurrection, nor of the spirit world. Church teaching: Alma 40:11–14; D&C 138. Paul groans for the resurrected body, “not for that we would be unclothed” (5:4). Say what Paul says, then where the fuller teaching is.
- **5:10, the judgment.** President Oaks, “Kingdoms of Glory” (Oct. 2023), opened; Mosiah 16:1 through it.
- **5:21, “made him to be sin for us.”** Christ did not become a sinner; the verse says He “knew no sin.” `millet-newness-of-life` ([[Rom. 6]] cites it) speaks of “the great exchange.” Say what He took and what He gives.
- **6:14, “unequally yoked.”** The passage is about sharing in idol worship and what goes with it, and does not mention marriage. It is often applied to marriage, and a note says so fairly. **Proposed:** a reader married to someone of another faith is not told that the marriage is wrong: Paul says the opposite at [[1 Cor. 7:12–14]], which the note links. No contempt for those outside the Church.
- **7:10, godly sorrow.** Sorrow that turns a person to God, set against sorrow that only regrets being caught. Uchtdorf, “Point of Safe Return” (Apr. 2007), and Andersen, “Repent … That I May Heal You” (Oct. 2009), both opened; Mormon 2:10–14; Alma 42:29. It is not a demand to feel worse, and it is not despair: that is “overmuch sorrow” (2:7). Distinguish neither from depression in medical terms; leave that alone.
- **8–9, giving.** Paul commands nothing (8:8), asks for no more than a person has (8:12), and wants equality (8:14). A promise of prosperity is not read into 9:6–11: what the giver receives is “sufficiency” and more to give. Holland, “Are We Not All Beggars?” (Oct. 2014), opened; D&C 104:15–18; Mosiah 4:16–27; Jacob 2:17–19.
- **11:13–15, “false apostles.”** Say what the text says of them: Hebrews (11:22), self-commending, paid, preaching “another Jesus.” What they taught is not told. Name no church or teacher of today.
- **11:14, “an angel of light.”** D&C 129 and 128:20 use the phrase; a sentence.
- **12:2–4, the third heaven.** Paul tells it in the third person, and it seems plain from 12:7 that he means himself. Joseph Smith named the third heaven with the celestial kingdom: the note on [[1 Cor. 15:40]] has the May 1843 sermon; find his own words and keep to what a report prints. `sc-knowhy-689`†. **The temple is not described or alluded to here**, though that KnoWhy does so at its end; do not use that paragraph. What Paul heard he did not tell, and the note does not guess.
- **12:7, the thorn.** Not known. Say so in the first sentence, give at most two suggestions as suggestions, and spend the note on the answer he was given. He asked three times and was refused; that is the reader's question. `weak-things-made-strong`† sets it beside Ether 12:27. Do not say that every trial is sent by God to humble someone: Paul calls it “the messenger of Satan.”
- **13:14** names the Son, the Father and the Holy Ghost as three. A sentence is enough.

## Restoration connections

Use each where the verse really meets it; don't add one to have one. Mosiah 18:8–9 with 1:4; D&C 88:3–5 and 132:7 (the Holy Spirit of promise) with 1:22; D&C 64:9–11 with 2:7–10; Moroni 8:8 and Jer. 31 with 3:3–6; Alma 5:14, 19 with 3:18; Moses 1:11 and D&C 88:67–68 with 3:18; D&C 93:39 with 4:4; Ether 12:27 with 4:7 and 12:9; D&C 121:7–8 and 122:7–8 with 4:8–17; Alma 40 and D&C 138 with 5:1–8; Mosiah 5:2, 27:25–26 with 5:17; 2 Ne. 10:24, 25:23 and 33:9 and Jacob 4:11 with 5:18–20; D&C 45:3–5 with 5:21; D&C 133:5, 14 with 6:17; Mosiah 4 and D&C 42:30–39, 51:3, 78:6 and 104:15–18 with 8–9; Moroni 7:6–8 with 9:7; D&C 27:15–18 with 10:4; Alma 26:10–16, 35–37 with 10:17 and 11:30; D&C 76 with 12:2–4; D&C 24:8 and Alma 7:11–12 with 12:7–10; D&C 6:28 and 128:3 with 13:1. `frederick-language-paul` lists phrases the Book of Mormon shares with Paul: a list to look through, not a reason for a note.

**The site's own notes to read, agree with and link:** [[Ex. 34:33]] (3:7–18), [[Jer. 31:31]] (3:3–6), [[Ezek. 36:26]] (3:3), [[Gen. 1:3]] (4:6), [[Ps. 116:10]] (4:13), [[Isa. 43:18]] (5:17), [[Isa. 49:8]] (6:2), [[Lev. 26:12]], [[Isa. 52:11]] (6:16–17), [[Ex. 16:18]] (8:15), [[Ps. 112:9]] (9:9), [[Jer. 9:24]] (10:17), [[Gen. 3]] (11:3), [[Deut. 25:3]] (11:24), [[Deut. 19:15]] (13:1); all of [[Acts 9]], [[Acts 18]], [[Acts 19]] and [[Acts 20:1]]; and in 1 Corinthians, 4:9–13, 5, 9, 15:5–10 and 16. Search the chapter files for `2 Cor.` and the verse before writing its note: some eighty places on the site already speak of this letter.

## Sources for 2 Corinthians

Searched for this brief: `search-lds.mjs` for twenty-four of the letter's words and questions; `knowhys.mjs` and `footnotes.mjs` for all thirteen chapters; the two *Scripture Helps* chapters; the Bible Dictionary on the letter; the address of each talk below. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finders, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/38-2-corinthians-1-7` and `39-2-corinthians-8-13`. The student manual's chapters (`nt-student-manual-41`, `-42`) are in `sources.yaml` from before the rule; don't cite them.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; the section “2 Corinthians,” the best short walk through the letter: its setting, forgiveness, the collection, the opponents, support refused). One slip there: it cites the famine relief as 2 Cor. 11:29–30, which is Acts 11:29–30.
  - `new-testament-history-culture-society/life-apostle-paul` (the visits; Aretas and Damascus; find its key).
  - `king-james-bible-restoration/william-tyndale-language-one-ment` (`seely-tyndale`; reconciliation and *atonement* in 5:18–20).
  - `sperry-symposium-classics-new-testament/walking-newness-life` (`millet-newness-of-life`; the exchange in 5:21; the new creature).
  - `his-majesty-mission/new-creatures-christ` (`new-creatures-in-christ`†, author from the page; 2:7; 5:17).
  - `book-mormon-fourth-nephi-through-moroni-zion-destruction/weak-things-made-strong` (`weak-things-made-strong`†, author from the page; 12:7–10 with Ether 12).
  - `how-new-testament-came-be/pauls-use-old-testament-scripture` (`ludlow-paul-ot`; 4:13; 6:2, 16–18; 8:15; 9:9; 10:17).
  - `learn-me/occasional-nature-composition-structure-pauls-letters` (how Paul's letters were made; find its key).
  - Found and not read: `shedding-light-new-testament/joseph-smiths-inspired-commentary-doctrine-calling-election` (1:22), `vol-16-no-1-2015/prophetic-use-pauline-epistles-1970-2013` (which verses of Paul the prophets have used), `finding-christ-covenant-path/man-sorrows`, `new-testament-history-culture-society/new-testament-doctrine-covenants`.
- **Scripture Central:** KnoWhys 688 (reconciliation), 689 (the third heaven), 691 (grace and giving in a covenant community; 8:14, 9:6), 767 (why God allows bad things).
- **Talks opened** (`…/study/general-conference/…`): Holland, “The Ministry of Reconciliation” (2018/10/the-ministry-of-reconciliation) and “Are We Not All Beggars?” (2014/10/are-we-not-all-beggars); Uchtdorf, “Point of Safe Return” (2007/04/point-of-safe-return); Andersen, “Repent … That I May Heal You” (2009/10/repent-that-i-may-heal-you); Bednar, “Ye Must Be Born Again” (2007/04/ye-must-be-born-again; 5:17); Oaks, “Kingdoms of Glory” (2023/10/17oaks). Find more by the verse with `search-lds.mjs` and WebSearch: the prophets have used 1:3–4, 4:8–9, 4:17–18 and 12:9 often.
- **The Church's reference works:** `bd-pauline-epistles`, `bd-corinth`; Bible Dictionary, “Titus,” “Macedonia,” “Atonement,” “Grace”; JST 2 Cor. 5 (`…/scriptures/jst/jst-2-cor/5`, `jst-2-cor-5`†).
- **Greek:** `node scripts/greek.mjs 2-corinthians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/2_corinthians/<c>-<v>.htm`.
- **Verse by verse, opened last:** BYU New Testament Commentary, *Paul's Second Epistle to the Corinthians*, at `byustudies.byu.edu/online-book/pauls-second-epistle-to-the-corinthians/<page>-108` (`byu-ntc-2-corinthians`†, `"verseByVerse": true`; authors from the page). The pages: 1 `pauls-outreach-to-the-corinthian-saints`, 2 `ministers-of-the-new-and-glorious-covenant`; the contents page names the rest. Also the *Expositor's Greek Testament* (`egt-2-corinthians`†), the *Cambridge Bible* (`cambridge-2-corinthians`†), Ellicott and Meyer at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/2_corinthians/<c>.htm`. **One key per work, with the work's own address in `sources.yaml` (the BYU contents page; chapter 1 on Bible Hub), and the chapter's page in the ledger row's URL.** In 1 Corinthians five chapters were held up because each proposed the same key with a different chapter's address.

## Theme candidates

None chosen. Fable proposes one, “To Spare You I Came Not” (why the Lord stays out of sight, read from Paul's absence), and names its weakness: Paul never makes the comparison. Codex recommends none. Both lists are in `.cache/batch/2-corinthians/reports/`. `PAGES.md` decides what earns a page.

## The picture

As for Acts, Romans and 1 Corinthians: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/1-corinthians/visual.yaml` has it) and draws no person. Its picture should not repeat 1 Corinthians' (a sheaf, a loaf and cup, a mirror, at daybreak). From that picture: check what each surface would really reflect, and where the light comes from.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 2-corinthians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 2-corinthians <n>` for each chapter.
- **One batch:** 1–13 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `D`), `sole-commentary.mjs 2-corinthians <chapters> --quiet` and `check-content.mjs 2-corinthians --repeats`.
- Look for these across chapters: the story of the visits told once, in chapter 1; the same `when`; the opponents described alike in 3, 10, 11 and 12; the collection's history told once, in 8; the irony heard in 11 and 12.
