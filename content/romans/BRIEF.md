# Romans brief

Book-level decisions for the Epistle to the Romans. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is Romans' own. It is the site's first epistle, so what works here is the model for Paul's other letters. Acts' brief (`content/acts/BRIEF.md`) is the nearest neighbor: the letter was written during [[Acts 20:3]].

**Status (2026-12-27):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Continue with the book of Romans”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs romans` prints what the repository shows; the history is `git log -- content/romans`. What a script can't see:

- **Set up in preview** on the branch `claude/romans`, which starts from `claude/acts` (Romans uses Acts' sources and its fix to `src/lib/pages.mjs`), in the worktree `.claude/worktrees/acts`. `data/kjv/romans.json` matches the Gospel Library edition (`check-kjv.mjs romans`: 0 verses differ).
- **All sixteen chapters** were written and reviewed on 2026-12-27, all ready, with the language pass. 13 of their 320 parts rest only on a verse-by-verse commentary (most in 12–14 and 16), few enough to leave. The history of the Church at Rome is told once, in chapter 1's `setting`; a later chapter keeps a sentence and links to [[Rom. 1]].
- **Waiting for the author:** reading the theme page and the chapters, and the word to merge and go live.
- **No period guide.** `book.yaml` lists chapters 1–16 under `noPeriod`, as Acts does. The guide on Rome planned with Acts and Paul's letters (`content/volumes/new-testament/GUIDES.md`) waits for the author; until then a chapter explains the Roman matter its own verses raise, in the note where it arises.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Romans is one long argument, and its readers get lost. So each chapter first makes the argument followable, then answers what a careful reader would stop and ask (a start, not a limit):

- *What is he saying, and how does it follow from what came before?* `thread` carries this. It says what the chapter argues and which step of the letter it is, in plain words. `setting` says where the argument stands when the chapter opens (what has just been shown), since nothing “happens” between chapters; the letter's occasion is told in chapter 1 and only recalled after that.
- *Who is speaking?* Paul argues with an imagined objector: he states the objection (“What shall we say then?”) and rejects it (“God forbid”). A reader who takes the objection for Paul's teaching reads him backwards. `plain` makes clear whose words are whose.
- *What does this word mean?* Righteousness, justify, faith, grace, law, flesh, propitiation, adoption, election, predestinate. Each is explained once, in full, where the table below says, and in a clause and a link anywhere else.
- *Does this mean works don't matter? Am I predestined? Is Israel cast off?* See “Contested questions.”
- *What is he quoting, and does he read it as its prophet meant it?* Romans quotes the Old Testament more than any other letter of Paul's, and nearly all those chapters are on the site with a note that already looks forward to Romans. Read that note first, agree with it, link it, and say here what the quotation does in *this* argument.
- *Where does Restoration scripture say the same thing more plainly?* Often. See “Restoration connections.”

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). Romans has more good Latter-day Saint studies than any other letter (below), and the Joseph Smith Translation works on it heavily, so there is little reason for a part to rest on Ellicott alone. Chapters 14–16 have the fewest studies. A chapter that needs fewer notes has fewer notes.

**Plain words.** `plain` is the hardest and most useful part of a chapter here. Break Paul's long sentences, name what “it” and “that” refer to, and keep the *for* and *therefore* that hold the argument together. Do not smuggle a settled answer to a contested question into it; the note does that openly.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `romrighteous` | 1–4 | Made Righteous by Faith |
| `romlife` | 5–8 | Life in Christ and the Spirit |
| `romisrael` | 9–11 | God's Promise to Israel |
| `romliving` | 12–16 | Living as Saints Together |

The Bible Dictionary's analysis (`bd-pauline-epistles` [39]–[42]) has the doctrinal part as 1:16–11:36 and the practical as 12:1–15:13, with personal matters after. **Proposed:** four divisions, breaking the doctrinal part where Paul turns from how anyone is made righteous to what life is then like (5:1, “Therefore being justified”), and again at Israel (9:1).

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| The Church at Rome, and why Paul wrote | 1 (`setting` and 1:7 or 1:13) |
| The gospel “to the Jew first” | 1:16 |
| “The righteousness of God”; faith as trust and faithfulness; “the just shall live by faith” | 1:17 |
| The wrath of God | 1:18 |
| The imagined objector | 2:1; “God forbid” at 3:4 |
| Judged according to deeds, beside justified without them | 2:6 and 2:13 |
| A law written in the heart; conscience | 2:14–15 |
| Circumcision, outward and of the heart | 2:25–29; Abraham's at 4:11 |
| Justify; “the deeds of the law” | 3:20 (28 links back) |
| “Faith of Jesus Christ” | 3:22 |
| Grace; redemption | 3:24 |
| Propitiation | 3:25 |
| “Counted” for righteousness; Paul and James on Abraham | 4:3 |
| Atonement as reconciliation | 5:11 |
| Adam's Fall, and what we do and do not inherit | 5:12 |
| Baptism as burial and rising | 6:3–4 |
| Slaves of sin, slaves of righteousness | 6:16 |
| The law as good, and unable to save; who the “I” is | 7 (7:7; 7:14–15) |
| “The flesh” and “the Spirit” | 8:4–5 (7:5 in a clause) |
| Adoption, Abba, heirs | 8:15–17 |
| Foreknow and predestinate | 8:29 |
| Election | 9:11 (11:5, 7 and 28 link back) |
| Hardening | 9:18 |
| The end of the law | 10:4 |
| Confess and be saved | 10:9 |
| The remnant | 11:5 (9:27 in a clause) |
| The olive tree | 11:17 |
| “All Israel shall be saved” | 11:25–26 |
| The powers that be | 13:1 |
| The weak and the strong | 14:1–2 (15:1 links back) |
| The gift for Jerusalem; Spain | 15:24–26 |
| Letters written by a scribe | 16:22 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** Written “from Corinth toward the end of the stay recorded in Acts 20:3” (`bd-pauline-epistles` [38]). **Proposed:** `when` reads “Written from Corinth, about A.D. 57,” as Acts' dates run (`content/acts/BRIEF.md`, “Dates”; Huntsman has the winter of 57–58, `huntsman-pauls-letters` [16]). Every chapter carries the same `when`.
- **The letter's occasion.** Paul had not been to Rome. Claudius had expelled the Jews, and after his death in A.D. 54 Jews and Jewish Christians came back to a Church that had gone on growing among Gentiles, “perhaps resulting in some tension” (`huntsman-pauls-letters` [17]–[18]). That is a likely background, stated as likely. The note on [[Acts 18:2]] has the expulsion's evidence; link it.
- **The Joseph Smith Translation matters more here than in any Gospel.** The appendix has 3:5–8; 4:2–5, 16; 7:5–27; 8:8, 29–30; 13:6–7. The footnotes have 1:5–6, 17, 18; 3:1–2, 24; 4:2, 16; 6:7, 14; 8:9, 10, 20, 31; 9:3, 7; 13:1; 14:15; 16:10, 11, 16; a change the footnotes leave out (3:28 and 13:2, both in Williams) is used only from a page that prints it. Use it where it answers the reader's question, and in these it does: 3:8, 4:16, 7 (all of it), 8:29–30, 9:3, 13:1. Say what it says and what difference it makes. Never argue from the Greek that a change is or is not what Paul wrote.
- **“The Jews.”** Paul is a Jew writing about his own people, whom he would give himself for (9:1–5; 10:1; 11:1). A note never lets his argument pass into a judgment on the Jewish people in any age, and never says or suggests that God has finished with them: chapter 11 says the opposite. Judaism is not described as a religion of earning heaven; say what Paul denies (that anyone is made righteous by the works of the law) and no more.
- **Other Christians.** The Reformation leaned on this letter. Explain what Paul says and what the Church teaches; do not argue with Protestants or Catholics, and name no reformer unless the reader's question is about the history of the reading.
- **Law.** It usually means the law of Moses, sometimes scripture, sometimes a principle (“the law of the Spirit of life,” 8:2). The note or `plain` says which, where it could be mistaken.
- **Greek** only where it pays off (`STANDARDS.md` §3). Here it often does: *righteousness* and *justify* are one Greek word-family; *faith* and *believe* are another. Say that once, at 1:17 and 3:20.
- **`christ` sections.** Christ is the subject of the letter, so the section takes the chapter's own statement of Him and stays with it. In 13, 14 and 16 keep it short and let the chapter's own verse carry it (13:14; 14:8–9; 16:20, 25).
- **Long chapters: save in pieces.** The writers of 1, 8, 9 and 11 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit. Any writer may.

## Contested and sensitive questions

One approach for each. The writer reads the source again before writing the note and quotes from the page.

- **Faith, grace and works.** Paul denies that “the deeds of the law” make anyone righteous (3:20, 28), and says God “will render to every man according to his deeds” (2:6). In Romans 3 “works” means “distinctively Jewish practices of the law of Moses” (Ellison, `ellison-paul-james` [44]); later in the letter, and in Ephesians, the word grows wider ([52], [54]). Faith is trust that acts: “the obedience of faith” (16:26; 1:5; Ellison [47]). The Church's answer: Christofferson, `christofferson-justification`; Uchtdorf, `uchtdorf-gift-of-grace`; the Bible Dictionary, `bd-grace`; JST 4:16, “justified of faith and works, through grace.” **Proposed:** the note says first what Paul means, with its full force (no one earns this), and then what he does not mean. It does not blunt 3:24 or 3:28 in the same breath, and JST 3:24 (“justified only by his grace”) is quoted beside JST 4:16, since the Prophet's own changes hold both.
- **Grace as a gift that binds.** Schmidt (`schmidt-relational-grace`; `sc-knowhy-683`, 684) reads *charis* and *pistis* from the world of patrons and clients: a gift that makes a relationship. Useful at 3:24 and 6:1; it is an argument, so it is one voice, and no chapter is built on it.
- **“Faith of Jesus Christ” ([[Rom. 3:22]], 26).** “Faith in Christ” or “Christ's faithfulness”: Strathearn, `strathearn-faith-christ`, argues for the second from Romans and Galatians; Ellison [46] says the King James wording “preserves both teachings.” Give both, and what each adds.
- **1:24–27.** Paul is describing what came of worshipping creatures in place of the Creator, and the list that follows (1:29–31) reaches everyone; 2:1 turns on the reader who has been nodding. The Church's position is on its topic page (`gt-same-sex-attraction`): it distinguishes attraction from behavior, says attraction is not a sin, teaches that sexual relations belong to a man and a woman who are married, and calls for kindness and compassion. **Proposed:** one note, brief and plain, which says what the verses say, gives the Church's teaching from that page in the site's words, and does not dwell, speculate about causes, or debate translations.
- **What people without the law can know (1:19–20; 2:14–15).** The Light of Christ from scripture (Moro. 7:16; D&C 84:46) and a prophet.
- **All under sin (3:9–23), and the Fall (5:12–21).** All have sinned by their own sins. Latter-day Saints do not teach inherited guilt: A of F 1:2; Moses 6:54; Moro. 8. “In whom”/“for that all have sinned” (5:12) is read so. From Adam come death and a fallen world; from Christ, life (1 Cor. 15:22; 2 Ne. 2; 2 Ne. 9; `christofferson-redemption`). The parallel is the point: what Christ gives is greater than what Adam lost (“much more”).
- **Who is the “I” of chapter 7?** The hardest page in the letter. The JST (7:5–27) makes Paul contrast himself under the law with himself in Christ: “when I was under the law, I was yet carnal... But now I am spiritual” (JST 7:14–15), and the power to do good is found “only in Christ” (JST 7:19). **Proposed:** the chapter is explained on the JST's reading, since Joseph Smith's reworking answers exactly the question the reader has; one note sets the two texts side by side in substance and says what changes. The King James wording is not called wrong: Nephi says nearly the same words of himself (2 Ne. 4:17–19), and a disciple recognizes the struggle (`frederick-language-paul` [10]–[16]).
- **Children of God by birth and by adoption ([[Rom. 8:14–17]]).** Every person is a spirit child of God; Paul here speaks of becoming His children by covenant, through Christ and the Spirit. Say both, and which one 8:15–16 is about, though prophets also quote 8:16 for the first. `bd-adoption`; Mosiah 5:7. On “joint-heirs”: D&C 84:35–38; 93:16–22; 76:55–59; Joseph Smith; the Church's essay “Becoming Like God.”
- **“All things work together for good” (8:28)** is not a promise that all things are good. Compare D&C 90:24; 122:7.
- **Foreknowledge, predestination, foreordination ([[Rom. 8:28–30]]).** The Church teaches foreordination, not unconditional predestination. JST 8:29–30 speaks of Him “whom he did foreknow,” to be conformed “to his own image,” and “sanctified” for “justified.” Alma 13:3–9; Abr. 3:22–23; `gt-foreordination` (the Guide to the Scriptures entry is only a pointer); `bd-election`. The Church edition's chapter headings use the same word: “God's elect are foreordained to eternal life” (8), “the law of election (foreordination)” (9). Read the appendix text of JST 8:29–30 whole before saying who “him” is in it.
- **Election, Jacob and Esau, Pharaoh, the potter ([[Rom. 9]]).** Joseph Smith read this chapter to the Saints on 16 May 1841 and answered it: “the election there spoken of was pertaining to the flesh, and had reference to the seed of Abraham”; “unconditional election of individuals to eternal life was not taught by the apostles” (`wjs-1841-05-16`, a report). God's choice in Romans 9 is of a people for a work, to bless every family of the earth (`bd-election` [1]–[4]). **That is the site's answer, and it carries the chapter.** “Esau have I hated” is Malachi's word about nations (the note on [[Gen. 25:23]] says so). On hardening, the JST of Exodus says Pharaoh hardened his own heart: the note on [[Ex. 4:21]] explains it; link it. The potter: [[Jer. 18:6]], where the clay's response matters.
- **9:3, “I could wish that myself were accursed.”** JST: “For once I could have wished.” Say what each reading means.
- **“Confess with thy mouth” ([[Rom. 10:9–13]]).** Paul is showing that Christ is near to everyone, Jew and Greek, by way of Deut. 30, not listing all that a disciple does; he has already taught baptism (6:3–4) and obedience (6:16–17). The note says that without belittling the promise, which is meant. President Oaks, “Have You Been Saved?” (Apr. 1998; `oaks-saved-1998`), answers the question as other Christians ask it.
- **Is Israel cast off? ([[Rom. 11]]).** “God forbid.” The olive tree warns *Gentiles* not to boast. Beside it Jacob 5; 1 Ne. 10:12–14; 15:12–18; Faulconer, `faulconer-olive-tree`, compares Jacob 5 and Romans 11 and is careful about how alike they are ([6]–[16]) and what may link them ([18]–[22]). His conclusion about a shared text is his; if used, it is stated as a possibility. “The fulness of the Gentiles” and “all Israel”: 1 Ne. 15:13; 3 Ne. 16:4–12; D&C 45:24–30; Joseph Smith. No date and no program for the last days beyond what those say.
- **“The powers that be” ([[Rom. 13:1–7]]).** Read with D&C 58:21–22, D&C 134 and A of F 1:12, and with the limits scripture itself gives ([[Acts 5:29]]). JST 13:1 has “no power *in the church* but of God,” and JST 13:6–7 speaks of consecrations; say what that does to the passage. The passage is not used to call any government righteous, and no modern government or party is mentioned.
- **The weak and the strong ([[Rom. 14]]).** Food and days, not commandments: Paul is not saying that moral law is a matter of opinion (13:9, 13). A note may say where the Word of Wisdom stands only if a reader would ask at 14:14 or 14:21, and then from the Doctrine and Covenants.
- **Women in chapter 16.** Phebe is a *diakonos* (“servant,” 16:1) and *prostatis* (“succourer,” 16:2) and probably carried the letter; Priscilla is named first; Junia (16:7) is “of note among the apostles.” Read together `taylor-women-nt-world` [35], [38], [41]; “Phebe” (*Ensign*, Aug. 2019; `ensign-phebe-2019`†, author from the page); Frederick [32], who has Junia and Andronicus “among the apostles” as people who had seen Christ; Judd, `judd-epistles-paul` [61]. **Proposed:** say what the words mean and what can and cannot be known, that “of note among the apostles” can be read two ways, and that nothing here shows an ordination or rules on one. No office of today is read back into the first century.
- **Erastus, and the slave names of 16.** Only if the reader would ask.

## Restoration connections

Use each where the verse really meets it; don't add one to have one. Beyond those above: 2 Ne. 2:5–8 with 3:20–26 and 10:4; 2 Ne. 25:23–27 with 3:24, 7 and 8:2; Mosiah 3:19 with 5 and 8:7; Mosiah 12–16, Abinadi on the law, with 7; Mosiah 5:7–8 with 8:15; Alma 34:14–16 with 3:25–26; Alma 42 with 3:26 (just, and the justifier); Mosiah 18:8–10 and Moses 6:59–60 with 6:3–5; D&C 20:30–31 with 3:24; D&C 76:51–60 with 6:4 and 8:17; D&C 88:6–13 with 10:6–8; D&C 84:98–102 with 11:5; 2 Ne. 30:1–2 with 2:28–29, 9:6 and 11:20; Moro. 7:16 with 2:15; D&C 64:9–11 with 12:19 and 14:10–13; D&C 38:24–27 with 15:5–7. `frederick-language-paul` lists the phrases the Book of Mormon shares with Romans ([73]–[91]): a list to look through, not a reason for a note.

## Sources for Romans

Searched for this brief: `search-lds.mjs` for the letter's words and questions (it searches RSC and Interpreter titles and KnoWhys, not the articles' text, so a chapter's own search may find more); `knowhys.mjs romans 1` to `16`; `footnotes.mjs` for every chapter; the Bible Dictionary and Guide to the Scriptures entries for the letter's words; Scripture Central's archive for the olive tree. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work before proposing it.** Chapters 1–8 added most of what the letter needs. A verse-by-verse commentary has one key for the whole book (`egt-romans`, `cambridge-romans`); its address in `sources.yaml` is one chapter's page, and that is not a reason to propose it again: the chapter's own page goes in the ledger row.
- **Finders, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/33-romans-1-6` and `34-romans-7-16` (both saved in `.cache/romans/`). They name the talks: Christofferson, “Redemption” (Apr. 2013); Uchtdorf, “The Gift of Grace” (Apr. 2015); Renlund, “Abound with Blessings” (Apr. 2019); Nelson, “Lessons from Eve” (Oct. 1987), on a living sacrifice; Ballard, “Giving Our Spirits Control over Our Bodies” (Oct. 2019; its page did not open with the address tried); Martino, “All Things Work Together for Good” (Apr. 2010); Monson, “The Race of Life” (Apr. 2012).
- **RSC studies read or outlined, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Romans at [49]–[61], the best short walk through the letter).
  - `how-new-testament-came-be/occasional-nature-composition-structure-pauls-letters` (`huntsman-pauls-letters`; the Church at Rome [16]–[18], scribes [26]–[29], greetings [40]).
  - `how-new-testament-came-be/pauls-use-old-testament-scripture` (`ludlow-paul-ot`; election [18]–[21], faith [22]–[25], ethics [32], tables of each quotation against the Greek and Hebrew [59]–[101]). Open it for every quotation.
  - `vol-13-no-3-2012/paul-james-faith-works` (`ellison-paul-james`; [44]–[59], [115]–[116]).
  - `witness-restoration/faith-christ` (`strathearn-faith-christ`; Romans [38]–[45]).
  - `sperry-symposium-classics-new-testament/walking-newness-life` (`millet-newness-of-life`; [9]–[25], [45]–[48]) and `…/sanctification-justification-are-just-true` (`lund-sanctification`; [8], [34]–[38], [60]–[61]).
  - `vol-25-no-2-2024/declared-guiltless` (`taeger-declared-guiltless`, Stephan Taeger) and `vol-25-no-2-2024/relational-grace` (`schmidt-relational-grace`).
  - `shedding-light-new-testament/we-have-now-received-atonement` (`richardson-received-atonement`; 5:11 at [11]) and `…/saved-enabled-grace-jesus-christ` (`olson-saved-enabled`†, Camille Fronk Olson; 8:26 at [40]).
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`, Clyde J. Williams; [118]–[147], [175]–[176]).
  - `they-shall-grow-together/language-paul-book-mormon` (`frederick-language-paul`, Nicholas J. Frederick; 7:24 and 2 Ne. 4:17 at [10]–[16]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; 6 at [44], 8:15 at [41], Tertius and Erastus [26]–[27]).
  - `vol-6-no-3-2005/adoption-atonement-becoming-sons-daughters-christ` (`ray-adoption-atonement`†, Brian K. Ray); `new-testament-history-culture-society/family-marriage-celibacy-new-testament` ([23] on 8:14–17; two keys exist, use `ellison-family-marriage`).
  - `new-testament-history-culture-society/women-world-new-testament` (`taylor-women-nt-world`), `…/life-apostle-paul` (`frederick-life-of-paul`), `…/roman-law-relating-new-testament` (`welch-roman-law`).
  - `creation-sinai/isaac-jacob` (`schade-isaac-jacob`; [134] and note 72, on 9:11–13); `ministry-peter-chief-apostle/honor-king-submission-civil-authority` (`marlowe-honor-king`†; on 1 Peter 2, with 13 beside it).
- **Scripture Central:** KnoWhys 683 (grace) and 684 (faith). Faulconer, “The Olive Tree and the Work of God,” `archive.bookofmormoncentral.org/content/olive-tree-and-work-god-jacob-5-and-romans-11` (`faulconer-olive-tree`†).
- **Joseph Smith:** `wjs-1841-05-16` (Romans 9; also 8:20), at `rsc.byu.edu/words-joseph-smith/16-may-1841-sunday-morning-meeting-ground`.
- **The Church's reference works:** `bd-pauline-epistles`, `bd-grace`, `bd-election`, `bd-adoption`, “Faith” (no key yet), `bd-circumcision`, `bd-law-of-moses`, `bd-atonement`; `gs-justification`, `gt-foreordination`; the topic page “Same-Sex Attraction” (`gt-same-sex-attraction`). There is no Bible Dictionary entry for Phebe or Tertius. Search `content/sources.yaml` for the URL before proposing any key.
- **Greek:** `node scripts/greek.mjs romans <c>:<v>`; Thayer (`thayer`) on the lexicon pages; editions side by side at `biblehub.com/texts/romans/<c>-<v>.htm`. 8:1 is shorter in modern editions, and the closing praise (16:25–27) stands in different places in the manuscripts: a sentence only where the King James reader would ask.
- **Verse by verse, opened last:** Ellicott, the *Expositor's Greek Testament*, Meyer and the *Cambridge Bible*, all at `biblehub.com/commentaries/<ellicott|egt|meyer|cambridge>/romans/<c>.htm`. One key per work: `cambridge-romans` exists; the others are `ellicott-romans`, `egt-romans` and `meyer-romans`†, with the chapter's page in the ledger row's URL.
- **Not readable:** Heward, “Conformed to the Body of His Glory,” and Wayment, “Latter-day Saint Engagement with Paul” (books not released online); Jackson's *Joseph Smith's Translation of the Bible* on Romans (a PDF only, not tried); Faulconer's *Romans 1* and Millet's “The Just Shall Live by Faith” (not found online).

## Theme candidates

One chosen (author, 2026-12-27), “Against Israel, for us,” is written (`themes/against-israel-for-us.md`; `THEME-CANDIDATES.md`). `PAGES.md` decides what earns a page.

## The picture

The New Testament does not use the Old Testament's house style (`content/volumes/new-testament/GOSPELS.md`). The art director copies the Gospels' `look:` word for word into `visual.yaml`, as `content/acts/visual.yaml` does, and draws no person. The picture is approved (candidate 2, 2026-12-27): Paul's olive tree with a wild branch and one of its own grafted in, beside a pool with steps, at daybreak. The author kept the pool and had only the grafts redrawn, which had looked like plants in pots.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs romans`; `PREVIEW=1` build with no warnings; `check-chapter.mjs romans <n>` for each chapter.
- After the batch: `batch-finish.mjs`, then `sole-commentary.mjs romans --quiet` and `check-content.mjs romans --repeats`.
- Look for these across chapters: each shared word explained once, where the table says; faith and works said the same way in 2, 3, 4, 6 and 10; election the same in 8, 9 and 11; “the Jews” never used of a people under judgment; the JST quoted alike wherever it appears; one `when`.
- Genesis 15 and 25, Exodus 4, 9 and 33, Deuteronomy 30 and 32, Isaiah 28 and 59, Jeremiah 18, Hosea 1–2 and Habakkuk 2 have notes that already speak of Romans: this book agrees with them and links.
