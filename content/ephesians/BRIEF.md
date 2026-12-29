# Ephesians brief

Book-level decisions for the Epistle to the Ephesians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Read `content/romans/BRIEF.md` and `content/galatians/BRIEF.md` beside it: grace, adoption, foreordination and the law are explained in those books, and here they are linked and not explained again. [[Acts 19]]–20 tells of Paul's years at Ephesus.

**Status (2026-12-28):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Galatians to Colossians,” one book at a time). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs ephesians` prints what the repository shows; the history is `git log -- content/ephesians`. What a script can't see:

- **The text.** `data/kjv/ephesians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 6 chapters are written and reviewed** (2026-12-28), in one batch with nothing left open; 6 of 138 parts (4%) rest only on a verse-by-verse commentary.
- **No theme page** (author, 2026-12-28: “Leave it out”). The one shown was “Not Against Flesh and Blood” (2:13–16 beside 6:12: people are not the enemy because Christ killed the enmity).
- **Live** (2026-12-28, author: “repair phillippians first, then go live with all five”).
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens. It has where the prison letters may have been written. *Temple and Synagogue* (`04-temple-and-synagogue.md`) has the temple's courts, for 2:14.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Ephesians answers no quarrel by name and tells almost no story. It is a letter about what God is doing in the whole of history (gathering all things together in Christ), and then about how people who are part of that treat one another. Its first three chapters are nearly all praise and prayer, in some of the longest sentences in scripture. Each chapter first makes those sentences followable, then answers what a careful reader would stop and ask (a start, not a limit):

- *What is he saying?* `plain` breaks the long sentences and names who “he,” “him,” “we” and “ye” are. “We” is often Jewish Saints and “ye” Gentile Saints (1:12–13; 2:1–3, 11): say so where the sense depends on it.
- *What does this word mean?* Predestinated, dispensation, mystery, earnest, principalities and powers, fulness, the heavenly places. Each once, where the table says.
- *How do the two halves belong together?* “Therefore … walk worthy” (4:1). The unity Christ made between Jew and Gentile is the pattern for a congregation, a marriage and a household. `thread` in 4–6 says so.
- *What does this have to do with me?* Being brought near (2:13), being strengthened “in the inner man” (3:16), forgiving (4:32), speaking (4:29), loving a husband or wife, standing (6:13).
- *Where does Restoration scripture say the same thing more plainly?* Often. See “Restoration connections.”

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). There are good Latter-day Saint studies of 1–3 and 5, and the prophets have used 2:19–20, 4:11–14, 5:25 and 6:11–17 constantly. 4:17–5:20 has the least: take it from the scriptures it echoes, the site's own notes and the prophets. A chapter with fewer real questions has fewer notes; don't fill it from a commentary.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `ephtogether` | 1–3 | All Things Together in Christ |
| `ephworthy` | 4–6 | Walk Worthy of the Calling |

The Bible Dictionary's analysis (`bd-pauline-epistles` [58]–[61]) has a doctrinal part (1:3–3:21) and a “practical exhortation” (4:1–6:20), with the salutation and the reference to Tychicus around them.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Who the letter was for, and where Paul was | 1 (`setting`; “at Ephesus” at 1:1) |
| Saints | 1:1, in a clause; [[Rom. 1:7]] or [[1 Cor. 1:2]] if either has a note |
| “In heavenly places” | 1:3 (1:20; 2:6; 3:10; 6:12 link back) |
| “Chosen … before the foundation of the world”; predestinated | 1:4–5 (1:11 links back); [[Rom. 8:29]] has the full note |
| “The mystery of his will” | 1:9, in a clause; the word is explained at 3:3–6 |
| “The dispensation of the fulness of times” | 1:10 |
| Sealed; the holy Spirit of promise; the earnest | 1:13–14; [[2 Cor. 1:22]] has the seal and the earnest |
| Principalities and powers | 1:21 (3:10 and 6:12 link back) |
| The Church as Christ's body | 1:22–23, in brief (4:12–16 has the growing body); [[1 Cor. 12:12]] |
| Dead in sins; “the prince of the power of the air” | 2:1–3 |
| Saved by grace through faith | 2:8–10; [[Rom. 3:24]] has grace |
| Far off and brought near | 2:12–13; [[Isa. 57:19]] |
| “The middle wall of partition” | 2:14; [[Acts 21:28]] has the barrier |
| Strangers, fellowcitizens, the household of God | 2:19 |
| Apostles and prophets; the chief corner stone; the holy temple | 2:20–21; [[Isa. 28:16]]; [[1 Cor. 3:11]] |
| The mystery: Gentiles as fellowheirs | 3:3–6; [[Rom. 16:25]] |
| “The whole family in heaven and earth” | 3:15 |
| The love of Christ, “which passeth knowledge” | 3:17–19 |
| One Lord, one faith, one baptism; one God and Father | 4:4–6 |
| “He led captivity captive”; “descended first into the lower parts of the earth” | 4:8–10; [[Ps. 68:18]] |
| Apostles, prophets, evangelists, pastors, teachers; the unity of the faith | 4:11–14 |
| The old man and the new man | 4:22–24 |
| “Be ye angry, and sin not” | 4:26; [[Ps. 4:4]] |
| Grieving the Holy Spirit | 4:30; [[Isa. 63:10]] |
| Children of light | 5:8–14 |
| “Be filled with the Spirit,” and singing | 5:18–20 |
| Submitting to one another; wives and husbands | 5:21–33 |
| “This is a great mystery” | 5:32 |
| Children and fathers | 6:1–4; [[Ex. 20:12]] |
| Servants and masters | 6:5–9; [[1 Cor. 7:21]] |
| Whom we wrestle against | 6:12 |
| The armour of God | 6:13–17; [[Isa. 59:17]] |
| “An ambassador in bonds” | 6:20; [[2 Cor. 5:20]]; [[Acts 28:31]] |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** The Bible Dictionary has the prison letters “all written from Rome” (`bd-pauline-epistles` [44]); Judd gives “ca. AD 58–62” (`judd-epistles-paul` [68]); Cæsarea is the other possibility (the guide). **Proposed:** every chapter carries the same `when`: “Written in prison, probably at Rome, about A.D. 60–62.”
- **To whom.** Paul had lived among the Ephesians for three years, yet the letter greets no one, says he has “heard of” their faith (1:15) and supposes that they have “heard of” his calling (3:2), and “at Ephesus” (1:1) is missing from some of the earliest manuscripts (`judd-epistles-paul` [69]). It may have been a letter for several churches around Ephesus. Chapter 1 says this once, in `setting` or at 1:1. The site calls the readers “the Saints” or “the Ephesians.”
- **Did Paul write it?** Some scholars doubt it, for the reasons above and for its style. **Proposed:** one sentence in chapter 1 at most, with the plain statement that the letter names Paul as its writer (1:1; 3:1) and that the site reads it as his. No other chapter raises it.
- **Its likeness to Colossians.** The two letters share many sentences and were carried by the same man (6:21; Col. 4:7). A chapter may point to the parallel in Colossians where that helps the reader; it doesn't list them.
- **Jews and Gentiles.** Chapter 2 says that the Gentiles were far off and that both are made one. Never a judgment on Jews, then or now; Judaism is not described by what Gentiles or later Christians said of it. `hardison-unity-ephesians`† [14] says that Jews thought Gentiles were made to fuel hell: don't repeat it. The law of commandments that Christ “abolished” (2:15) is what divided the two.
- **The Joseph Smith Translation.** The appendix has 4:26. `footnotes.mjs` for each chapter gives the rest. Use a change where it answers a reader's question, and say what it says and what difference it makes. 4:10: `williams-jst-epistles` [160].
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **`christ` sections.** Christ is on every line of 1–3, so the section takes the chapter's own statement of Him and stays with it: 1:7, 10, 20–23; 2:13–18; 3:17–19; 4:7–13, 32; 5:2, 14, 25–27; 6:10. In 6 keep it short.
- **Long chapters: save in pieces.** The writers of 1, 4 and 5 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit. Any writer may.

## Contested and sensitive questions

One approach for each. The writer reads the source again before writing the note and quotes from the page.

- **1:4–5, 11, “predestinated.”** The Church teaches foreordination, which depends on agency, not unconditional predestination: [[Rom. 8:29]] and [[Rom. 9:11]] have the answer; `gt-foreordination`; Alma 13:3–9; D&C 138:55–56. What Ephesians adds is what they were chosen *for*: to be holy, to be adopted, and to live “before him in love.” Say that.
- **1:10, the dispensation of the fulness of times.** Paul looks forward to a time when God gathers all things in Christ. The Restoration names it: D&C 27:13; 112:30; 124:41; 128:18; 138:48; Joseph Smith on 5 October 1840 (`rsc.byu.edu/words-joseph-smith/5-october-1840-monday-morning`, a report or a prepared discourse: say which from the page). *Dispensation* in the letter means God's managing of His house; both senses belong in the note.
- **1:13–14, sealed.** The holy Spirit of promise: D&C 88:3–4; 132:7; 76:53. `hauglid-calling-election` [29]–[30]; a talk of Elder Bednar's on the Holy Spirit of Promise (find it by search). [[2 Cor. 1:22]] has the words. Don't rank anyone's assurance, and don't describe how the more sure word is given.
- **2:8–10, by grace, not of works, unto good works.** The approach is Romans' brief: say what Paul means with full force, then what he does not mean, and let 2:10 say it, since Paul does. “Not of works, lest any man should boast.” The gift is salvation; the works are what the new creation is made for. `uchtdorf-gift-of-grace` [55]–[57]; 2 Ne. 25:23; `sc-knowhy-691`†; `olson-saved-enabled`†. Here “works” is wider than the works of the law of Moses (`ellison-paul-james` [52]–[54]). Don't argue with other Christians.
- **2:3, “by nature the children of wrath.”** Not inherited guilt: Moro. 8; Moses 6:54; Mosiah 3:16, 19; [[Rom. 5:12]].
- **2:14–16, the middle wall.** The barrier in the temple is a likely picture, not a certain one: `hardison-unity-ephesians`† [15]–[18]; the note at [[Acts 21:28]].
- **2:20, the foundation.** The Church is built on living apostles and prophets, with Christ the corner stone. D&C 21:4–5; A of F 1:6. Christ Himself is the foundation in 1 Cor. 3:11 and Hel. 5:12: say how both are true in a sentence.
- **3:10, “by the church.”** Read it in the verse: the Church shows heaven what God's wisdom is.
- **3:15, “the whole family.”** Every family has its name from the Father. `ludlow-families-discipleship`† [15]. D&C 128:18 or 138:48 if the reading supports it.
- **4:8–10, the descent.** Church teaching: He descended below all things (D&C 88:6; 122:8) and visited the spirits of the dead (1 Pet. 3:18–20; D&C 138). Whether Paul means the Incarnation, the grave, or the spirit world is disputed: say so and what Restoration scripture teaches.
- **4:11, evangelists and pastors.** [[A of F 1:6]] has the note on the same offices: agree with it and link it. `underwood-same-organization` [9]: the words are “best understood in terms of function rather than position.” Joseph Smith taught that an evangelist is a patriarch. The offices last “till we all come in the unity of the faith” (4:13), which is the reader's question about whether they were meant to continue.
- **4:26, anger.** JST: “Can ye be angry, and not sin?” Say what both wordings do in the passage: 4:31 puts away “all … anger” either way. 3 Ne. 12:22. Nothing that tells a person who has been hurt that feeling anger is a sin they must confess before getting help or safety.
- **5:3–5.** Brief and plain. [[Ex. 20:17]] has covetousness as idolatry.
- **5:21–33, wives and husbands.** The most sensitive passage in the letter. **Proposed approach:** begin at 5:21, “submitting yourselves one to another in the fear of God,” which governs all that follows. Paul writes into households where the husband already had nearly all the power, and spends most of his words on what the *husband* must do: love “as Christ also loved the church, and gave himself for it.” The Church teaches that husband and wife are equal partners, and that no one may rule by force or unrighteous dominion: the Family Proclamation; D&C 121:41–46; Soares, `soares-partnership-2022`; President Benson's summary, quoted in `brooks-pauls-marriage` [74] (find his own talk and cite it). `ellison-family-celibacy` [50]–[52] (`ellison-family-marriage` is a second key for the same article: don't use it) sets the passage among the household codes of the time. Say plainly that nothing here asks anyone to stay in danger or to accept abuse, and cite a prophet or a Church page on abuse for it. Quote the Church's own words where its position is what matters.
- **5:32, “a great mystery.”** Marriage and the union of Christ and the Church explain each other. Richardson (`richardson-ephesians`) counts it as the letter's third mystery. Eternal marriage from D&C 131:1–4 and 132:19 in a sentence, as the Restoration's teaching and not as what Paul says here. Nothing about temple ceremonies.
- **6:5–9, servants.** Slaves. Paul does not defend slavery here and does not call for its end. `mickelson-slavery-nt`; [[1 Cor. 7:21]] has the site's note. What he does say was radical enough: the master has a Master, and “neither is there respect of persons with him.” D&C 101:79 gives the Lord's word that no one should be in bondage to another.
- **6:12, the enemy.** People are not the enemy: “we wrestle not against flesh and blood.” Don't build a hierarchy of evil powers.
- **6:13–17, the armour.** Isaiah's is the LORD's own ([[Isa. 11:5]]; [[Isa. 59:17]]), and now He gives it to His people to wear. D&C 27:15–18 repeats it. One note for the whole, with what each piece protects only where the text gives it; no list of applications, and no comparison with temple clothing.

## Restoration connections

Use each where the verse really meets it; don't add one to have one. D&C 27:13 and 128:18 with 1:10; Abr. 3:22–23 and Alma 13:3 with 1:4; D&C 88:3–5 with 1:13; D&C 76:51–60 with 1:20–2:6; Mosiah 3:19 and Alma 5:7–14 with 2:1–5; 2 Ne. 25:23, 10:24 and Moro. 10:32–33 with 2:8–10; 2 Ne. 26:33 and 3 Ne. 16:13 with 2:11–19; 2 Ne. 31:12–21 with 2:18; D&C 21 and 1:30 with 2:20; D&C 109 with 2:21–22, only if the writer's reading supports it; 1 Ne. 10:14, 15:13–18 and Abr. 2:9–11 with 3:6; Alma 26:35–37 or 1 Ne. 11:17–25 with 3:18–19; Moro. 7:47–48 with 3:17–19; Mosiah 18:21 with 4:3–6; D&C 38:27 with 4:3; D&C 88:6 with 4:9–10; D&C 20:60 and 107 with 4:11 (sparingly); Mosiah 5:2 and 3:19 with 4:22–24; 3 Ne. 12:22 with 4:26; D&C 64:9–11 with 4:32; D&C 50:23–25 and 88:67 with 5:8–14; D&C 25:12 with 5:19; D&C 121:41–46 with 5:25 and 6:4; D&C 68:25–28 and Mosiah 4:14–15 with 6:4; D&C 27:15–18 with 6:11–17; 1 Ne. 15:24 and Hel. 5:12 with 6:16–17.

**The site's own notes to read, agree with and link:** [[Ex. 20:12]] (6:2), [[Ex. 20:17]] (5:5), [[Gen. 2:24]] (5:31), [[Ps. 4:4]] (4:26), [[Ps. 68:18]] (4:8–10), [[Isa. 11:5]] and [[Isa. 59:17]] (6:14–17), [[Isa. 19:23]], [[Isa. 28:16]] (2:20), [[Isa. 57:19]] (2:13–17), [[Isa. 63:10]] (4:30), [[Ezek. 47:22]] (3:6), [[Luke 11:22]] (6:13), [[Acts 2:39]] (2:13), [[Acts 19]], [[Acts 20:17]]–38, [[Acts 21:8]] (4:11), [[Acts 21:28]] (2:14), [[Rom. 8:29]], [[Rom. 15:6]], [[Rom. 16:25]], [[1 Cor. 3:11]], [[1 Cor. 3:16]], [[1 Cor. 12:28]], [[2 Cor. 1:22]], [[2 Cor. 2:16]] (5:2), [[2 Cor. 6:7]] and [[2 Cor. 10:4]] (the armour), [[A of F 1:6]] (4:11). Search the chapter files for `Eph.` and the verse before writing its note.

## Sources for Ephesians

Searched for this brief: `search-lds.mjs` for twelve of the letter's words and questions; the *Scripture Helps* chapter; the Bible Dictionary; the appendix of the Joseph Smith Translation. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/41-ephesians`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Ephesians at [68]–[72], the best short walk through the letter).
  - `go-ye-all-world/unity-atonement-ephesians` (`hardison-unity-ephesians`†, Amy Blake Hardison, 2002, 114–129; the temple and its barrier at [15]–[18], the chapter on marriage after it).
  - `go-ye-all-world/ephesians-unfolding-mysteries-through-revelation` (`richardson-ephesians`; what a mystery is [5]–[13]; 1:9–10; 3:3–6; 5:31–32).
  - `shedding-light-new-testament/internal-divisions-ephesians-historical-context` (`wayment-internal-divisions-ephesians`; 2:11–22; its account of the council [16]–[17] is his argument, and Acts 15 has the site's).
  - `household-god/no-more-strangers-foreigners-fellowcitizens` (`olson-fellowcitizens`; 2:1–21 at [20]–[23]) and `household-god/families-discipleship` (`ludlow-families-discipleship`†; 3:14–15 at [15]).
  - `go-ye-all-world/pauls-inspired-teachings-marriage` (`brooks-pauls-marriage`; Ephesians 5 at [67]–[76]) and `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (Ellison, above).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`).
  - `go-ye-all-world/same-organization-existed-primitive-church` (`underwood-same-organization`; 4:11 at [8]–[9]).
  - `shedding-light-new-testament/joseph-smiths-inspired-commentary-doctrine-calling-election` (`hauglid-calling-election`; 1:12–14) and `…/saved-enabled-grace-jesus-christ` (`olson-saved-enabled`†; 4:7).
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`; 4:26 at [149], 4:10 at [160]).
  - `how-new-testament-came-be/pauls-use-old-testament-scripture` (`ludlow-paul-ot`) for the quotations at 4:8, 25–26; 5:31; 6:2–3.
- **Scripture Central:** KnoWhy 691 (grace in a covenant community; 1:5–6).
- **Talks opened** (`…/study/general-conference/…`): Uchtdorf, “The Gift of Grace” (2015/04/the-gift-of-grace); Soares, “In Partnership with the Lord” (2022/10/25soares). Caussé, “Ye Are No More Strangers” (`causse-no-more-strangers`) is in `sources.yaml`. *Scripture Helps* also names Pingree, “I Have a Work for Thee” (Oct. 2017), and Bangerter, “Foreordained to Serve” (Apr. 2024). Find more by the verse with `search-lds.mjs` and WebSearch.
- **The Church's reference works:** `bd-pauline-epistles` [44], [57]–[61]; Bible Dictionary, “Ephesus,” “Dispensations,” “Evangelist”; `gt-foreordination`; `bd-adoption`; `bd-grace`; the Family Proclamation; Topics and Questions, “Abuse” and “Women in the Church” if 5:22 needs them.
- **Greek:** `node scripts/greek.mjs ephesians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/ephesians/<c>-<v>.htm`.
- **Verse by verse, opened last:** the *Expositor's Greek Testament* (`egt-ephesians`†), the *Cambridge Bible* (`cambridge-ephesians`†), Ellicott (`ellicott-ephesians`) and Meyer (`meyer-ephesians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/ephesians/<c>.htm`. **One key per work, with chapter 1's address for a new one, and the chapter's own page in the ledger row's URL.** The BYU New Testament Commentary's Ephesians did not open at the addresses tried.

## Theme candidates

None chosen. `PAGES.md` decides what earns a page.

## The picture

As for the letters before it: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/1-corinthians/visual.yaml` has it) and draws no person. It should not repeat the pictures of Romans (a grafted olive tree), 1 Corinthians (sheaf, loaf, cup, mirror), 2 Corinthians (jar and sown seed) or Galatians (an empty yoke laid down, a fruit tree). No temple clothing; armour is the obvious object, but the letter's own center is a building of many stones on one corner stone, or a wall taken down.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs ephesians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs ephesians <n>` for each chapter.
- **One batch:** 1–6 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `EP`), `sole-commentary.mjs ephesians 1 2 3 4 5 6 --quiet` and `check-content.mjs ephesians --repeats`.
- Look for these across chapters: the same `when`; who the letter was for told once; *mystery* explained once, in 3; the temple barrier once, in 2; grace as Romans says it; submission governed by 5:21; nothing that reads as a judgment on Jews.
