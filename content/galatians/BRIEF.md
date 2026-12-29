# Galatians brief

Book-level decisions for the Epistle to the Galatians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Read `content/romans/BRIEF.md` beside it: Romans argues the same case at length, its chapters are finished, and what they already explain is linked and not explained again. [[Acts 13]]–15 tells the story behind the letter.

**Status (2026-12-28):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Galatians to Colossians,” one book at a time). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs galatians` prints what the repository shows; the history is `git log -- content/galatians`. What a script can't see:

- **The text.** `data/kjv/galatians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 6 chapters are written and reviewed** (2026-12-28), in one batch with nothing left open; 13 of 129 parts (10%) rest only on a verse-by-verse commentary.
- **No theme page** (author, 2026-12-28: “Neither”). The one shown was “He Did Not Draw Back” (Peter’s withdrawal, 2:12, beside Christ who “gave himself,” 2:20).
- **Live** (2026-12-28, author: “repair phillippians first, then go live with all five”).
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens. It has the disputed date, which churches these were, and what Acts leaves out. A note answers its own question and links to the guide's section for more (`[Paul’s Journeys and Letters](/new-testament/guides/pauls-journeys/#what-acts-leaves-out)`).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” This is Paul's angriest letter and one of his tenderest. He argues fast, from scripture his opponents also used, and leaves steps out. Each chapter first makes the argument followable, then answers what a careful reader would stop and ask (a start, not a limit):

- *What had happened?* Teachers had come after Paul and told Gentile Saints that they must be circumcised and keep the law of Moses. Chapter 1's `setting` tells it once; a later chapter keeps a sentence and links to it.
- *Why does it matter so much to him?* If the law could make them righteous, “then Christ is dead in vain” (2:21). Every chapter comes back to this. `thread` says which step of the case the chapter is.
- *What is he quoting, and why that verse?* Chapter 3 rests on six Old Testament passages in a dozen verses. The site has a note on each (below). Read it first, agree with it, link it, and say here what the quotation does in *this* argument.
- *If not the law, then what keeps a person good?* Chapters 5–6: the Spirit, love, and the law of Christ.
- *What does this have to do with me?* Few readers are tempted to be circumcised. Many are tempted to think that God's love must be earned, or to measure themselves and others by outward marks. `christ` says so from the chapter's own words.
- *Where does Restoration scripture say the same thing more plainly?* Often. See “Restoration connections.”

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). There are good Latter-day Saint studies for 2, 3 and 5–6; 1, 4 and the end of 6 have fewer, and there the scripture that explains the verse, the site's own notes, the Bible Dictionary, the lexicon and the prophets come first. A chapter with fewer real questions has fewer notes; don't fill it from a commentary.

**Plain words.** `plain` is the hardest part of chapters 2–4. Break Paul's long sentences, name what “it” and “that” refer to, and keep the *for* and *therefore* that hold the argument together. Don't settle a contested question silently in it; the note does that openly.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `galgospel` | 1–2 | No Other Gospel |
| `galpromise` | 3–4 | Heirs of the Promise |
| `galliberty` | 5–6 | Called unto Liberty |

They follow the Bible Dictionary's analysis (`bd-pauline-epistles` [33]–[37]): the salutation and regret with the personal part (1:1–2:21), the theological part (3:1–4:31), and the practical part with the postscript in Paul's own hand (5:1–6:18).

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Who the Galatians were, when Paul wrote, and what had happened | 1 (`setting`) |
| “Another gospel”; “though we, or an angel from heaven” | 1:6–9 |
| Paul's gospel by revelation, and his calling | 1:11–16; the vision itself at [[Acts 9:3]] |
| Arabia and the three years | 1:17–18, in brief; [[Acts 9:23]] tells it |
| James the Lord's brother | 1:19 |
| The visit to Jerusalem; Titus | 2:1–5; [[Acts 15:2]] has whether it is the council |
| “Pillars”; the right hands of fellowship | 2:9 |
| Peter at Antioch | 2:11–14 |
| Justified; the works of the law; the faith of Christ | 2:16, in this letter's terms, linking to [[Rom. 3:20]] and [[Rom. 3:22]] |
| “Crucified with Christ” | 2:20 (5:24 and 6:14 link back) |
| Abraham's faith, and who his children are | 3:6–9 |
| The curse of the law; Christ made a curse | 3:10–13 |
| “And to thy seed, which is Christ” | 3:16 (3:29 links back) |
| Why the law was added; the mediator | 3:19–20 |
| The schoolmaster | 3:24 |
| Baptized into Christ, and put on Christ | 3:27 |
| “Neither Jew nor Greek” | 3:28 |
| The heir under age; “the elements of the world” | 4:1–3 (4:9 links back) |
| “The fulness of the time” | 4:4 |
| Adoption, and Abba | 4:5–6, in brief; [[Rom. 8:15]] has the full note |
| Paul's infirmity | 4:13–15; [[2 Cor. 12:7]] has the thorn |
| Hagar and Sarah | 4:22–31 |
| Liberty, and the yoke | 5:1; [[Acts 15:10]] |
| “Fallen from grace” | 5:4 |
| “Faith which worketh by love” | 5:6 |
| The offence of the cross; the harsh wish | 5:11–12 |
| The flesh and the Spirit | 5:16–17; [[Rom. 8:5]] has the terms |
| The works of the flesh | 5:19–21 |
| The fruit of the Spirit | 5:22–23 |
| Restoring someone who has sinned; burdens | 6:1–5 |
| Sowing and reaping | 6:7–9 |
| “How large a letter” | 6:11; scribes at [[Rom. 16:22]] |
| “The Israel of God” | 6:16 |
| “The marks of the Lord Jesus” | 6:17 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** Not known. The Bible Dictionary groups the letter with Corinthians and Romans and has it written “probably while traveling through Macedonia” (`bd-pauline-epistles` [32]), and the Church's newest help agrees, at about A.D. 57. Judd puts it first of all the letters, “ca. AD 49–50” (`judd-epistles-paul` [11]). **Proposed:** every chapter carries the same `when`: “Probably from Macedonia, about A.D. 55–57; some date it to 49–50.” Nothing in a chapter may depend on one of the two dates.
- **Which churches.** Either the towns of the first mission in the south ([[Acts 13]]–14) or the country farther north; the Bible Dictionary leaves it open. Chapter 1 says so in a sentence and no other chapter raises it.
- **What to call the other teachers.** “The teachers who had come to Galatia,” or “those who were troubling them” (1:7). They were Christians. “Judaizers” is a modern word: chapter 1 may give it once.
- **The Jews and the law.** Paul is a Jew writing about a law God gave. The law was good, and it was given to lead to Christ (3:21, 24). No note passes a judgment on Jews, then or now, or describes Judaism as a religion of earning heaven. Say what Paul denies (that anyone is made righteous by the works of the law) and no more. Agree with [[Acts 15:10]] and [[Rom. 7:7]].
- **Other Christians.** The Reformation leaned on this letter. Explain what Paul says and what the Church teaches; do not argue with Protestants or Catholics.
- **The Joseph Smith Translation.** The appendix has 3:19–20; the footnotes have 1:10, 2:4 and 3:24. 3:19–20 and 3:24 answer a reader's question and are used (below). Search the footnotes for the rest. Say what a change says and what difference it makes; never argue from the Greek that it is or is not what Paul wrote.
- **Greek** only where it pays off (`STANDARDS.md` §3). It does at 2:16 (*justify* and *righteousness* are one word-family: [[Rom. 3:20]]), at 3:16 (seed) and at 3:24 (the *paidagōgos* was not a teacher).
- **`christ` sections.** Take the chapter's own statement of Him: 1:3–5; 2:20–21; 3:13, 26–29; 4:4–7; 5:1, 24; 6:2, 14. 2:20 is the letter's great sentence: “who loved me, and gave himself for me.”
- **Long chapters: save in pieces.** The writers of 3 and 5 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit. Any writer may.

## Contested and sensitive questions

One approach for each. The writer reads the source again before writing the note and quotes from the page.

- **1:8–9, “though we, or an angel from heaven.”** The verse is often quoted against Joseph Smith and the Book of Mormon, and a Latter-day Saint reader knows it. **Proposed:** say first what Paul means: the gospel is tested by whether it is Christ's, not by who brings it, and he puts himself under the same test. Then, plainly and without heat: the verse does not say that no angel would ever come (Revelation 14:6 has one bringing “the everlasting gospel”), and the message of the Restoration is measured by the same test, the gospel Christ Himself defined in 3 Ne. 27:13–21. No argument with anyone, two or three sentences.
- **1:11–17, taught by no man.** Paul's authority came from God, which “do[es] not deny his priesthood ordination through the proper priesthood channels (although we have no scriptural account of it)” (`judd-epistles-paul` [14]). Ananias laid hands on him (Acts 9:17), and he was sent out by the laying on of hands (Acts 13:3). Say both.
- **1:17–2:1 and Acts.** The two accounts do not line up at every point. The site has said what can be said at [[Acts 9:23]], [[Acts 9:26]] and [[Acts 15:2]]: agree with those notes, link them, and add only what Paul's own telling is *for*: he is showing how little he owed to Jerusalem.
- **Peter and Paul at Antioch ([[Gal. 2:11–14]]).** Two Apostles disagreed in public. Read all of `strathearn-peter-paul-antioch`, above all [10], [44] and [48]–[56]. **Proposed:** the note says four things. We have only Paul's side. The question was eating together, which the council had not settled. Peter may have been trying to keep peace or to hold to his own stewardship, as Paul himself did elsewhere (1 Cor. 9:20). And what Paul feared was that Gentile Saints would conclude they were second-class. It does not decide that Peter was a coward, or that Paul was out of line, and it is not used to teach either criticism of leaders or silence about them. That Apostles are fallible and that the Lord led His Church through them are both true; 2 Pet. 3:15 has “our beloved brother Paul.” Whether it came before or after the council is not known (the note at Acts 15:2 says so); Strathearn argues for after.
- **Faith, grace and works (2:15–21; 3; 5:4–6).** The approach is Romans' (`content/romans/BRIEF.md`): say what Paul means with its full force, then what he does not mean. In Galatians *works* always stands in the phrase “the works of the law” (Ellison, `ellison-paul-james`), so he is speaking of the law of Moses. He is not against obedience: 5:6, “faith which worketh by love”; 5:21; 6:7–9.
- **“The faith of Jesus Christ” ([[Gal. 2:16]], 20; 3:22).** “Faith in Christ” or “Christ's faithfulness”: Strathearn, `strathearn-faith-christ` [34]–[37], argues for the second from this letter. [[Rom. 3:22]] sets out both readings: here a sentence on each, a link, and what 2:20–21 adds.
- **3:13, “made a curse for us.”** He took the curse that was ours; He was never displeasing to His Father. The note on [[Deut. 21:23]] has the verse and its history; `sc-knowhy-752` too. Beside it 2 Cor. 5:21 and its note.
- **3:16, seed and seeds.** In Genesis “seed” means descendants, as Paul knows (3:29 uses it so). He reads the singular as pointing to the one descendant through whom the promise comes, and then puts everyone who is in Him inside it. [[Gen. 22:18]] has the promise; `bowen-jewish-hermeneutics` [60] shows the method. Don't apologize for Paul and don't pretend the grammar proves it.
- **3:19–20, added to what, and who is the mediator?** The hardest verses in the letter, and Joseph Smith revised them: Moses was “ordained by the hand of angels to be a mediator of this first covenant,” and “there is one mediator of the new covenant, who is Christ” (JST Gal. 3:19–20, `jst-gal-3`). Explain the passage on that reading. What the law was added *to* is the gospel, which Abraham had (3:8): D&C 84:23–27; Mosiah 13:29–30; `brandt-law-moses` [94]; `hopkin-covenant` [38], [50].
- **3:24, the schoolmaster.** A household slave who took a boy to school and watched his conduct (`mickelson-slavery-nt` [25]), so a guardian for a time, not a teacher of lessons. JST: “until Christ.” Then Alma 25:15–16 and 2 Ne. 25:24–27, people who kept the law and looked to Christ.
- **3:28, “neither bond nor free, … neither male nor female.”** Paul says that baptism gives everyone the same standing as an heir; he does not say that the differences stop existing. 2 Ne. 26:33. **Proposed:** the note says that and stops. It does not rule on priesthood, marriage or gender, and it says in a sentence that Paul did not call for an end to slavery here (see [[1 Cor. 7:21]]).
- **4:3, 9, “elements of the world.”** The word is used of first lessons and of the world's basic substances or powers, and which he means is disputed. Give the first, say it is not certain, and keep the point: whether they had served idols or kept days as a means of being saved, going back is going back to being minors.
- **4:10, days and months.** Not against the Sabbath: it is about taking on a calendar as the way to be made righteous. D&C 59:9–10 if a reader would ask.
- **4:21–31, the allegory.** Paul says it is one (4:24). It is about two covenants, not a judgment on Hagar and Ishmael, whom God heard, blessed and stayed with ([[Gen. 16:11]]; [[Gen. 21:17]]), and not on Arabs, Muslims or Jews. “Cast out the bondwoman” is Sarah's demand, quoted for the choice before the Galatians; it is never a warrant to drive anyone out. 4:29: [[Gen. 21:9]] has what Ishmael did.
- **5:12, “I would they were even cut off which trouble you.”** Probably a bitter joke about the knife. Say so in a sentence, without detail, and that Paul was angry.
- **5:19–21, the works of the flesh.** Not an examination of each word. Say how the list is made (sexual sin, false worship, sins against one another, excess), that most of it is about how people treat each other, and that “they which do such things” are people who go on in them; repentance is open (6:1). Soares, “Seek Christ in Every Thought” (Oct. 2020), on desires.
- **6:2 and 6:5, burdens.** Two Greek words. Check them with `greek.mjs` and Thayer: the load too heavy for one person, and the pack each must carry. Mosiah 18:8.
- **6:7–9, reaping.** Not a rule by which to read someone else's suffering. D&C 6:33; D&C 64:33; Alma 41.
- **6:16, “the Israel of God.”** May mean the Church, or faithful Israel beside it. Say that both are held. It never means that God has finished with Israel: [[Rom. 11:1]].

## Restoration connections

Use each where the verse really meets it; don't add one to have one. JS—H 1:19, 23–26 with 1:11–16 (another man who could not deny a vision) in a sentence; 3 Ne. 27:13–21 with 1:6–9; Mosiah 5:7–10 with 2:20 and 4:5–7; 2 Ne. 25:23–27 and Mosiah 13:27–35 with 2:16 and 3:19–24; Abr. 2:9–11 with 3:7–9, 16 and 29; D&C 84:33–34 with 3:29; D&C 84:19–27 with 3:19; D&C 107:19 or 76:69 with 3:20 (Christ the mediator); 2 Ne. 26:33 and 4 Ne. 1:17 with 3:28; D&C 20:26 or Hel. 8:17–18 with 4:4; Mosiah 23:13 with 5:1 (Alma uses Paul's phrase; KnoWhys 525 and 540 and Frederick's study discuss it: do not argue how it came to be there, only what it says); D&C 88:34–35 and 2 Ne. 2:26–27 with 5:1, 13; D&C 20:32 with 5:4 (it is possible to fall from grace); Moro. 7:45–47 with 5:6 and 5:22; Mosiah 3:19 with 5:17–24; D&C 11:12–13 and 121:45–46 with 5:22; Mosiah 18:8–9 with 6:2; Alma 41:3–15 and D&C 6:33 with 6:7–9; D&C 64:33 with 6:9.

**The site's own notes to read, agree with and link:** [[Gen. 12:3]] (3:8), [[Gen. 15:6]] (3:6), [[Gen. 15:13]] and [[Rom. 4:1]] (3:17), [[Gen. 21:9]] and [[Gen. 21:12]] (4:29–30), [[Gen. 22:18]] (3:16), [[Lev. 18:5]] (3:12), [[Lev. 19:18]] (5:14), [[Deut. 21:23]] (3:13), [[Deut. 27:26]] (3:10), [[Isa. 54:1]] (4:27), [[Hab. 2:4]] (3:11), [[Acts 9]], [[Acts 15]], [[Acts 16:3]] (why Timothy was circumcised and Titus was not), [[Rom. 3]]–4 and 7–8, [[1 Cor. 6:9]] (5:21). Search the chapter files for `Gal.` and the verse before writing its note: about seventy chapters on the site already speak of this letter.

## Sources for Galatians

Searched for this brief: `search-lds.mjs` for sixteen of the letter's words and questions; `knowhys.mjs` and `footnotes.mjs` for all six chapters; the *Scripture Helps* chapter; the Bible Dictionary; two web searches of the RSC, BYU Studies, *Interpreter* and Scripture Central, and of general conference. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.** Romans, Acts and Genesis added most of what this letter needs.
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/40-galatians`; its endnotes name the studies. `nt-student-manual-43` is in `sources.yaml` from before the rule; don't cite it.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Galatians at [11]–[19], the best short walk through the letter).
  - `ministry-peter-chief-apostle/peter-paul-antioch` (`strathearn-peter-paul-antioch`; 2:1–14, the three meetings with Peter, the opponents at [28] and [36]).
  - `sperry-symposium-classics-new-testament/law-liberty-galatians-5-6` (`strathearn-law-liberty-galatians`; 5–6, and who the Galatians and their teachers were at [10]–[16]). The key's address is the other printing; either may be read.
  - `witness-restoration/faith-christ` (`strathearn-faith-christ`; 2:16–3:26 at [34]–[37]).
  - `vol-13-no-3-2012/paul-james-faith-works` (`ellison-paul-james`; works of the law, and Abraham).
  - `how-new-testament-came-be/pauls-use-old-testament-scripture` (`ludlow-paul-ot`; [20]–[24], [32], and its tables, for every quotation).
  - `new-testament-history-culture-society/jewish-hermeneutics-new-testament-period` (`bowen-jewish-hermeneutics`; 3:8, 16 at [60]).
  - `new-testament-history-culture-society/life-apostle-paul` (`frederick-life-of-paul`; 1:13–2:9 at [23]–[37]).
  - `sperry-symposium-classics-old-testament/law-moses-law-christ` (`brandt-law-moses`; 3:19, 24 at [92]–[94]) and `vol-23-no-2-2022/covenant-among-covenants` (`hopkin-covenant`; the Abrahamic covenant and the Mosaic).
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`; the mediator at [178]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; the pedagogue at [25], slaves and heirs in 4).
  - `creation-sinai/isaac-jacob` (`schade-isaac-jacob`; 4:24–29 at [147]).
  - `behold-lamb-god/glorying-cross-christ` (`millet-glorying-cross`; 2:20 and 6:14) and `jesus-christ-son-god-savior/jesus-christ-him-crucified-pauls-testimony-christ` (`strathearn-paul-testimony`; 1:15–17 at [15]).
  - `vol-6-no-3-2005/adoption-atonement-becoming-sons-daughters-christ` (4:5–7; Romans' brief has its key).
  - `sperry-symposium-classics-new-testament/jerusalem-council` (`matthews-jerusalem-council`; 2:1–10).
  - Found and not read: `vol-12-no-1-2011/jerusalem-conference-first-council-christian-church`; Frederick, “Liberties That Make Us Free,” on 5:1 (only its first page is online).
- **Scripture Central:** KnoWhys 680 (the council), 690 (the right hand of fellowship, 2:9; its temple section is not used), 683 and 684 (grace and faith), 752 (3:13). Brent J. Schmidt, *New Testament Minute: Galatians*, `scripturecentral.org/archive/books/book-chapter/galatians-0` (`schmidt-galatians-minute`†, `"verseByVerse": true`): it goes verse by verse, so it is opened last with the others.
- **Talks opened** (`…/study/general-conference/…`): Cook, “Personal Peace in Challenging Times” (2021/10/46cook; 5:19–23 and 6:2, 9 at [18]); Christofferson, “Why the Covenant Path” (2021/04/54christofferson; 3:27–29 at [28]–[31]); Soares, “Seek Christ in Every Thought” (2020/10/43soares; desires); Holland, “Lifted Up upon the Cross” (2022/10/41holland; the cross, though it does not cite this letter). The prophets have quoted 6:7–9 more than any other passage here (`rsc.byu.edu/vol-16-no-1-2015/prophetic-use-pauline-epistles-1970-2013` has a table [99], [113]): find one by the verse with WebSearch, and open it. Elder Soares (2:20) and Elder Stevenson (6:2) used the letter in April 2022; their pages did not open at the addresses tried.
- **The Church's reference works:** `bd-pauline-epistles` [32]–[43], `bd-galatia`, `bd-paul`, `bd-law-of-moses`, `bd-circumcision`, `bd-abraham-covenant`, `bd-adoption`, `bd-grace`; Bible Dictionary, “James,” “Peter,” “Titus,” “Schoolmaster” (check that the heading exists).
- **Greek:** `node scripts/greek.mjs galatians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/galatians/<c>-<v>.htm`.
- **Verse by verse, opened last:** the *Expositor's Greek Testament* (`egt-galatians`†), the *Cambridge Bible* (`cambridge-galatians`), Ellicott (`ellicott-galatians`) and Meyer (`meyer-galatians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/galatians/<c>.htm`. **One key per work, with chapter 1's address for a new one, and the chapter's own page in the ledger row's URL.** An existing key's address is another chapter's page; that is not a reason to propose it again. The BYU New Testament Commentary has no online volume on Galatians at the address tried.

## Theme candidates

None chosen. `PAGES.md` decides what earns a page. The volume's guide *Jews and Gentiles in the early Church* was held for this letter (`content/volumes/new-testament/GUIDES.md`); it is the author's to call for.

## The picture

As for Acts, Romans and the Corinthian letters: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/1-corinthians/visual.yaml` has it) and draws no person. It should not repeat Romans' olive tree, 1 Corinthians' sheaf, loaf, cup and mirror, or 2 Corinthians' jar and sown seed; sowing (6:7–9) is therefore not its main subject.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs galatians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs galatians <n>` for each chapter.
- **One batch:** 1–6 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `GA`), `sole-commentary.mjs galatians 1 2 3 4 5 6 --quiet` and `check-content.mjs galatians --repeats`.
- Look for these across chapters: the story told once, in chapter 1; the same `when`; the other teachers named alike; justification said the same way in 2, 3 and 5, and as Romans says it; Abraham explained once; Hagar and Ishmael spoken of with respect; nothing that reads as a judgment on Jews.
