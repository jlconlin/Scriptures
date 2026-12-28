# 1 Corinthians brief

Book-level decisions for the First Epistle to the Corinthians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Its nearest neighbors are Romans (`content/romans/BRIEF.md`), the model for Paul's letters, and Acts, where [[Acts 18]] tells how the Church at Corinth began and [[Acts 19]] the stay at Ephesus during which this letter was written.

**Status (2026-12-27):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Let's start on 1 Corinthians in a worktree while Romans themes are being finished in another worktree”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 1-corinthians` prints what the repository shows; the history is `git log -- content/1-corinthians`. What a script can't see:

- **Set up in preview** on the branch `claude/1-corinthians`, in the worktree `.claude/worktrees/1-corinthians`. The branch starts from `claude/romans` at `df7b2d32`, because the letter leans on the Acts and Romans chapters and their sources, which are not in `main`. Romans' theme pages are being finished on `claude/romans` at the same time: nothing under `content/romans` or `content/acts` is changed here, and Romans is merged first. `data/kjv/1-corinthians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **Chapters 1–10** were written and reviewed on 2026-12-27, all ready, with the language pass. 37 of their 205 parts rest only on a verse-by-verse commentary, most of them on the BYU New Testament Commentary and 30 of them in chapters 3, 4 and 9. The author chose to leave them (2026-12-27): few studies treat those chapters, and in about half of the 37 scripture and the lexicon carry at least as much as the commentary.
- **Chapters 11–16** were written and reviewed on 2026-12-27, all ready, with the language pass. 15 of their 138 parts rest only on a verse-by-verse commentary, 10 of them in chapter 16, which is mostly travel plans and greetings. For the whole letter the figure is 52 of 343.
- **The picture** is approved (2026-12-27): candidate 4, the barley sheaf of 15:20 before the uncut field, the loaf and cup, and the bronze mirror of 13:12, which faces the viewer and so reflects the dim sky opposite the sunrise (the author's correction), with its key.
- **Its guides** (2026-12-27) are the volume's: *Paul's Journeys and Letters*, whose map every chapter's Context link opens, and *The Roman World*. *Jews and Gentiles in the early Church* waits on this letter and Galatians (`content/volumes/new-testament/GUIDES.md`).

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” This letter is half of a correspondence. A reader hears the answers without the questions, so each chapter first says what Paul is answering, then what a careful reader would stop and ask (a start, not a limit):

- *What had happened, or what had they asked?* `setting` says which it is: a report (1:11; 5:1; 11:18), a question in the Corinthians' letter (7:1; “now concerning” at 7:25, 8:1, 12:1, 16:1), or something Paul raises himself. Where the text does not say, the setting does not guess.
- *Who is speaking?* Paul seems to repeat the Corinthians' own sayings and then answer them (6:12–13; 7:1; 8:1, 4; 10:23). A reader who takes the saying for Paul's teaching reads him backwards. See “The Corinthians' own words.”
- *Is this a commandment for always, or counsel for them?* Paul himself marks the difference in chapter 7 (7:6, 10, 12, 25, 40). A note says which, where he does.
- *Did he really say that about women? about marriage?* See “Contested questions.” These are the questions most readers bring, and they are met directly.
- *What does this have to do with Christ?* Paul answers nearly every practical question from Christ: divisions from the cross (1:13), sexual sin from the Resurrection and the price paid (6:14, 20), idol meat from the brother “for whom Christ died” (8:11), the supper from the night He was betrayed (11:23). `thread` shows that movement.
- *Where does Restoration scripture say the same thing more plainly?* Often in 12–15. See “Restoration connections.”

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). The BYU New Testament Commentary on this letter is one of those, though Latter-day Saint: it is opened after the studies, not first. Chapters 4, 9 and 16 have the fewest studies; a chapter that needs fewer notes has fewer notes.

**Plain words.** `plain` keeps Paul's *for* and *therefore*, and marks a saying he is quoting as a quotation only where the case is strong and a note explains it. It does not settle a contested question silently; the note does that openly.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `coronebody` | 1–4 | Is Christ Divided? |
| `corbought` | 5–7 | Bought with a Price |
| `coridols` | 8–10 | Knowledge and Love |
| `corworship` | 11–14 | When Ye Come Together |
| `corrisen` | 15–16 | Now Is Christ Risen |

The Bible Dictionary's analysis (`bd-pauline-epistles` [21]–[25]) has a rebuke for lack of unity (1:10–6:20), replies to inquiries (7:1–14:40), the doctrine of the Resurrection (15) and closing directions (16). **Proposed:** its two long parts are each broken by subject. Chapter 7 goes with 5 and 6 because all three are about the body and marriage, and “ye are bought with a price” stands in both 6:20 and 7:23. The section on idols runs to 11:1, so chapter 11's first verse closes the argument of chapter 10; say so there in a clause.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Corinth, its Church, and why Paul wrote | 1 (`setting`); the city itself at [[Acts 18]] |
| The parties; Chloe's household | 1:11–12 |
| Christ crucified, a stumblingblock and foolishness | 1:23 |
| “The wisdom of this world” | 1:20 (2:6 and 3:19 link back) |
| “Things which God hath prepared” | 2:9; Isaiah's words at [[Isa. 64:4]] |
| The natural man | 2:14 |
| The Church as God's temple | 3:16; the body as a temple at 6:19 |
| Saved “so as by fire” | 3:15 |
| Delivered “unto Satan”; excommunication | 5:5 |
| Christ our Passover; the leaven | 5:7 |
| “All things are lawful unto me” | 6:12 (10:23 links back) |
| “It is good for a man not to touch a woman” | 7:1 |
| Counsel for those called to the ministry (JST) | 7:29 |
| The lost letter | 5:9 |
| Meat offered to idols, and where it was met | 8:1 (10:25 links back) |
| “Gods many, and lords many” | 8:5 |
| The weak | 8:7; Romans' own discussion at [[Rom. 14:1]] |
| The Isthmian games | 9:24 |
| That spiritual Rock | 10:4; the rock itself at [[Ex. 17:6]] |
| Head coverings; “the head of the woman” | 11:3–10 |
| “Neither is the man without the woman” | 11:11 |
| The supper at Corinth; eating unworthily | 11:20–29 |
| Spiritual gifts | 12:1–11 |
| The body of Christ | 12:12–27; [[Rom. 12:4]] |
| What *charity* means | 13:1 |
| The glass | 13:12 |
| Tongues, and prophecy above them | 14:1–5 (12:10 in a clause) |
| “Let your women keep silence” | 14:34 |
| The witnesses of the risen Christ | 15:5–8 |
| Firstfruits | 15:20 |
| Baptism for the dead | 15:29 |
| Celestial and terrestrial bodies; degrees of glory | 15:40–42 |
| Natural body and spiritual body; “flesh and blood” | 15:44, 50 |
| The first Adam and the last | 15:22 and 45; [[Rom. 5:12]] |
| The gift for Jerusalem | 16:1; [[Rom. 15:25]] |
| Anathema Maran-atha | 16:22 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** Written from Ephesus (16:8), “toward the end of Paul's three years' stay” there, between A.D. 55 and 56 (`bd-pauline-epistles` [19]). **Proposed:** every chapter carries the same `when`: “Written from Ephesus, about A.D. 55–56.”
- **The letter's occasion** is told once, in chapter 1's `setting`: an earlier letter, now lost (5:9), the report of Chloe's people (1:11), the Corinthians' own letter (7:1), and the men who came from Corinth (16:17). A later chapter keeps a sentence and links to [[1 Cor. 1]].
- **The Corinthians' own words.** The Joseph Smith Translation marks 7:1 as theirs (“saying, It is good for a man not to touch a woman”) and turns 6:12 and 10:23 into denials (“All things are not lawful for me”). Huntsman (`huntsman-wisdom-of-men` [18]–[21], and on 8:1–4) reads these and 8:1, 4 as sayings Paul quotes in order to answer. The Greek has no quotation marks: say “seems to be quoting” except at 7:1, where the verse itself points to their letter.
- **The Corinthian “wise.”** Huntsman's account of a wealthy, philosophically minded group explains much of the letter and is a reconstruction. It is stated as likely, in chapter 1 or where a verse needs it, and is not made the key to every chapter (`STANDARDS.md` §4 rule 11).
- **Corinth's reputation.** Say what Paul says about these people (6:9–11). The story of a thousand temple prostitutes, and “Corinthianize,” are repeated in several studies and doubted by others (`johnson-women-1-corinthians`† [8]): leave them out.
- **The Joseph Smith Translation.** The appendix has 7:1–2, 5, 26, 29–33, 38 and 15:40. The footnotes have 1:24, 26; 2:11; 3:15; 4:4; 5:4; 6:12; 7:9; 8:4; 10:11, 23, 24; 11:20; 14:2 (“another” for “an unknown,” throughout), 34, 35; 15:31; 16:20. A change the footnotes leave out (11:10, “covering” for “power,” reported by Johnson [57]) is used only from a page that prints it. Use it where it answers the reader's question; in these it does: 5:4, 6:12, 7, 11:20, 14:34, 15:40. Say what it says and what difference it makes. Never argue from the Greek that a change is or is not what Paul wrote.
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **`christ` sections.** Take the chapter's own statement of Him: 1:30; 2:2; 3:11; 4:5; 5:7; 6:20; 7:22–23; 8:6, 11; 9:12; 10:4, 16; 11:26; 12:27; 15:3–4, 20–22; 16:22. Chapter 13 never names Him: read it beside [[Moro. 7:47]], “charity is the pure love of Christ.”
- **Graphic matter** (5:1; 6:9, 15–18; 7:2–5) is said plainly and briefly.
- **Long chapters: save in pieces.** The writers of 7, 11, 12, 14 and 15 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit. Any writer may.

## Contested and sensitive questions

One approach for each. The writer reads the source again before writing the note and quotes from the page.

- **6:9–10.** The list names many sins, greed and drunkenness among them, and ends in 6:11: “And such were some of you: but ye are washed.” **Proposed:** one note, brief and plain, on the list as a whole, with 6:11 as its point. If the reader's question is what the two words on homosexual acts mean, say it in a sentence and give the Church's teaching from its topic page (`gt-same-sex-attraction`) in the site's words, as the note on [[Rom. 1:26]] does; link that note, and do not dwell or debate translations.
- **Lawsuits (6:1–8).** Brothers taking petty disputes before unbelievers. It is not a rule against courts, and never a reason to keep a crime or abuse from the authorities. Say that in a sentence.
- **Did Paul think it better not to marry? (7).** No single sentence settles it, so set out what he says to whom: the married (1–5, 10–11), those married to unbelievers (12–16), the widowed (8–9, 39–40), the unmarried in “the present distress” (25–28). The Joseph Smith Translation makes 7:1 the Corinthians' saying and addresses 7:29–33 to “you who are called unto the ministry.” `sc-knowhy-685`†; Huntsman, `huntsman-wisdom-of-men` [37]–; Ellison, `ellison-family-marriage` [43]–[47], who says fairly that it is not clear whether the JST restores Paul's intent or reframes it. **Proposed:** the chapter is explained on the JST's reading, since it answers the reader's question; a note says what the King James text says without it. Paul's own words mark some of this as his judgment (7:6, 25, 40). The Church's teaching on marriage comes from scripture and the prophets (D&C 49:15–17; 131:1–4; the family proclamation), not from this chapter alone.
- **Was Paul married?** The text does not say. 7:8 and 9:5 in one short note, in chapter 7; state it as unknown.
- **7:3–5, marital intimacy.** What Paul says is mutual, word for word, of husband and wife. A sentence says it gives neither a claim to compel the other, from a prophet's words (Hunter, “Being a Righteous Husband and Father,” Oct. 1994).
- **7:14, holy children.** D&C 74 explains this verse, and `sc-knowhy-798`† the history. No child is born unclean.
- **7:20–24, slaves.** Paul does not defend slavery; he says a slave is the Lord's freeman and may take his freedom (7:21). `mickelson-slavery-nt`. No excuse is made for the institution.
- **8:5, “gods many, and lords many.”** Joseph Smith said on 16 June 1844 that Paul was not speaking of the heathen gods (`ehat-cook-words-1844-06-16`; `jsp-discourse-1844-06-16-mcintire`; read the reports). In the letter the verse stands in an argument about idols. **Proposed:** give the verse's place in the argument, then what the Prophet taught from it, and let 8:6 speak: “to us there is but one God, the Father.” Do not set the two against each other.
- **Idol meat (8; 10).** Paul says an idol is nothing (8:4), yet forbids the table of devils (10:20–21), and allows the market (10:25). `adamson-greco-roman-religion` [21]–[23] sets the three situations out. The note at 8:1 gives them in order, so the reader sees that he does not contradict himself. The Jerusalem council's rule is at [[Acts 15:20]].
- **10:13, “above that ye are able.”** It is about temptation. The common saying that God never gives anyone more than they can bear is not what the verse says; put that kindly.
- **Head coverings (11:2–16).** Say first what is plain: women prayed and prophesied in the meetings (11:5), and Paul cares how, not whether. Then the custom, as far as it is known: Huntsman [32]–[36]; `huntsman-christians-corinth`† [9]–[10]; *Scripture Helps* agrees in substance. What the covering meant is debated, and “because of the angels” (11:10) is not explained: Johnson, `johnson-women-1-corinthians`† [52]–[57], argues that it is a sign of power and not of subjection, which is one voice. 11:11–12 corrects any reading that makes one sex less. **Proposed:** no office, dress rule or temple practice of today is read into the passage, and temple clothing is not mentioned.
- **“The head of the woman is the man” (11:3).** The Greek words also mean husband and wife (`judd-epistles-paul` [35]). Presiding is explained as the Church explains it: the family proclamation has fathers preside “in love and righteousness” and calls husband and wife “equal partners.”
- **Eating unworthily (11:27–30).** The fault Paul names is how they treated one another at the supper (11:20–22, 33). The verse is not turned into a warning that frightens the penitent away. `strathearn-communal-meals` [33]–[40]; `ellison-setting-sacrament` [44]–[51]; `unity-through-sacrament`† [24], [45]; 3 Ne. 18:28–32; D&C 46:4. JST 11:20 makes the sentence a question; say what that changes.
- **Tongues (14).** Church teaching: Joseph Smith, 26 December 1841 (`wjs-1841-12-26`) and 28 April 1842 to the Relief Society (`wjs-1842-04-28`†), who read chapters 12–14 with the Saints; D&C 46; `gt-spiritual-gifts`†. Do not describe or judge the practice of other Christians today.
- **“Let your women keep silence” (14:34–35).** Paul has just told women how to pray and prophesy in the same meetings (11:5), so this cannot be a rule that they never speak. JST has “rule” for “speak.” The word for *keep silence* is the one used in 14:28 and 30 of others told to stop for the moment (check with `greek.mjs`). Some scholars doubt that Paul wrote the verses; say so in one sentence, as a question scholars raise. The Church's practice is plain: President Nelson, “A Plea to My Sisters” (Oct. 2015; `nelson-plea-sisters`†); D&C 25:7. **Proposed:** the note says outright that women teach, pray and speak in the Church, that we do not know what occasioned the words, and does not pretend the verse is easy.
- **13:10, “that which is perfect.”** Some Christians read it as the end of spiritual gifts with the Apostles or the finished Bible. The verse says “face to face” (13:12). Answer from Moroni 10:19–25 and D&C 46, without arguing with anyone.
- **Baptism for the dead (15:29).** Paul uses a practice his readers know, to argue for the Resurrection; he does not explain it, and he does not condemn it. `larsen-baptism-nt` [77]–[85]; `sc-knowhy-687`†; D&C 128:15–18; Joseph Smith's first discourse on it, 15 August 1840, known from a later recollection (`wjs-1840-08-15`†); `gt-baptisms-for-the-dead`†. **Proposed:** say what the verse shows (it was done) and what it does not (who did it, how, how widely), then what the Lord restored. Do not claim that early Christian texts prove more than they do.
- **Celestial, terrestrial, telestial (15:40–42).** In the King James text Paul sets heavenly bodies beside earthly ones, then sun, moon and stars. JST 15:40 adds the telestial, and D&C 76:70–98 uses the same images for the three kingdoms. Parker and Parker, `parker-jst-1-corinthians-15`†, weigh whether the JST restores Paul's words or gives new revelation, prefer the second, and say it cannot be proved ([104]–[124]). **Proposed:** the doctrine rests on the revelation, which is certain; how much of it stood in Paul's letter is left open in a sentence.
- **“Flesh and blood cannot inherit” (15:50).** Not a denial of a body of flesh and bones: [[Luke 24:39]]; D&C 130:22; Joseph Smith, 12 May 1844 (`wjs-1844-05-12`†). “Spiritual body” (15:44): D&C 88:27–28; Alma 11:45.
- **15:28, the Son “subject.”** The Father and the Son are distinct and one. Say what the verse says of Christ's work finished and given to the Father (D&C 76:106–108).
- **“The Jews”** (1:22–23): as in Romans, never a judgment on a people. Paul says the same of Greeks in the same breath.

## Restoration connections

Use each where the verse really meets it; don't add one to have one. Beyond those above: D&C 38:24–27 with 1:10; D&C 76:98–101 with 1:12 and 3:4 (the Lord names those who say they are “of Paul, and of Apollos, and of Cephas”); D&C 1:19–23 and 35:13 with 1:27; 2 Ne. 9:28–29 with 1:20 and 3:19; D&C 76:10 and 133:45 with 2:9; Mosiah 3:19 and Alma 26:21 with 2:14; Hel. 5:12 with 3:11; D&C 93:35 with 3:16 and 6:19; D&C 42:80–93 and Mosiah 26 with 5; Moses 7:18 and D&C 38 with 12; Moro. 10:8–18 and D&C 46:11–29 with 12:1–11; D&C 84:109–110 with 12:14–27; Moro. 7:44–48 with 13; A of F 1:13 with 13:7; D&C 50:13–24 with 14; 2 Ne. 9:6–13, Mosiah 16:7–10, Alma 11:42–45 and Alma 40 with 15; D&C 88:14–32 with 15:35–50; D&C 128 with 15:29, 46–48; D&C 63:49–51, 88:96–98 and 101:31 with 15:51–52. `frederick-language-paul` lists phrases the Book of Mormon shares with Paul: a list to look through, not a reason for a note.

**The site's own notes to read, agree with and link:** [[Isa. 64:4]] (2:9), [[Isa. 28:11]] (14:21), [[Ex. 12]] and [[Lev. 23]] (5:7; 15:20), [[Ex. 17:6]], [[Num. 20]] and [[Deut. 32]] (10:4), [[Ex. 14]] (10:1–2), [[Num. 21]] and [[Num. 25]] (10:8–9), [[Gen. 2]] (6:16; 11:8; 15:45), [[Hosea 13]] (15:55), [[Luke 22]] (11:23–25), [[John 14:2]] (15:40), [[Lev. 21:1]] (15:29), [[Rom. 5]], [[Rom. 12]] and [[Rom. 14]]. Search the chapter files for `1 Cor.` and the verse before writing its note.

## Sources for 1 Corinthians

Searched for this brief: `search-lds.mjs` for the letter's words and questions (it searches titles, and the RSC's full text; a chapter's own search will find more); `knowhys.mjs` and `footnotes.mjs` for all sixteen chapters; the three *Scripture Helps* chapters; the Bible Dictionary on the letter and the city. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.** Acts and Romans added many of Paul's.
- **Finders, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/35-1-corinthians-1-7`, `36-1-corinthians-8-13`, `37-1-corinthians-14-16`. They name the talks: Holland, “Of Souls, Symbols, and Sacraments” (on 6:19–20; a BYU devotional, 12 Jan. 1988, speeches.byu.edu); Nelson, “Decisions for Eternity” (Oct. 2013); Hunter (Oct. 1994); Wirthlin, “The Great Commandment” (Oct. 2007); Oaks, “Spiritual Gifts” (*Ensign*, Sept. 1986); Craig, “Divine Discontent” (Oct. 2018); Holland, “Where Justice, Love, and Mercy Meet” (Apr. 2015); Christofferson, “The Resurrection of Jesus Christ” (Apr. 2014) and “One in Christ” (Apr. 2023); Aburto, “The Grave Has No Victory” (Apr. 2021). Not opened for this brief except Wirthlin and Nelson's “A Plea to My Sisters.”
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `shedding-light-new-testament/wisdom-men-greek-philosophy-corinthian-behavior-teachings-paul` (`huntsman-wisdom-of-men`; the whole letter's setting: the parties [9]–[13], slogans [18]–[22], idol meat, head coverings, marriage [37]–).
  - `shedding-light-new-testament/pauls-teachings-1-corinthians-women` (`johnson-women-1-corinthians`†, Sherrie Mills Johnson; 7 at [30]–[33], 11 at [40]–[58], 14 at [61]).
  - `shedding-light-new-testament/unifying-power-spiritual-gifts` (`whitchurch-spiritual-gifts`†, David M. Whitchurch).
  - `sperry-symposium-classics-new-testament/stumbling-blocks-first-corinthians` (`nyman-stumbling-blocks`†, Monte S. Nyman; chapters 5–11).
  - `go-ye-all-world/corinth-modern-problems-not-new` (`woodger-is-of-corinth`†, Mary Jane Woodger; the parties).
  - `go-ye-all-world/pauls-inspired-teachings-marriage` (`brooks-pauls-marriage`†, Kent R. Brooks) and `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (`ellison-family-marriage`; [43]–[47]); `household-god/marriage-divorce-remarriage-new-testament-world` (`frederick-divorce`; [19], [41]).
  - `household-god/communal-settings-meals-new-testament` (`strathearn-communal-meals`; [30]–[40]); `go-ye-all-world/setting-sacrament-christian-community` (`ellison-setting-sacrament`; [34]–[51]); `vol-27-no-2-2026/unity-through-sacrament` (`unity-through-sacrament`†, author from the page; [24]–[25], [45]).
  - `new-testament-history-culture-society/greco-roman-religion-new-testament` (`adamson-greco-roman-religion`; [21]–[23], [31]–[34]); `…/baptism-new-testament` (`larsen-baptism-nt`; [76]–[85]); `…/women-world-new-testament` (`taylor-women-nt-world`; [38], [46], [59]); `…/epistles-apostle-paul` (`judd-epistles-paul`; the best short walk through the letter, from [27]).
  - `vol-19-no-2-2018/analysis-joseph-smith-translation-1-corinthians-1540` (`parker-jst-1-corinthians-15`†, Jared T. Parker and Todd B. Parker, *Religious Educator* 19, no. 2, 83–117).
  - `vol-6-no-1-2005/temple-symbolism-body` (`temple-symbolism-body`†, author from the page; 6:19).
  - `living-book-mormon-abiding-its-precepts/pure-love-christ-divine-precept-charity-moroni-7` (`pure-love-moroni-7`†, author from the page).
  - Found and not read: `vol-6-no-2-2005/gifts-spirit`, `winter-2017/many-gifts-one-spirit`, `life-beyond-grave/death-resurrection-time-between`, `jesus-christ-son-god-savior/resurrection-ultimate-triumph`, `behold-lamb-god/resurrection-olive-branch-meditation`. `hansen-paul-resurrection` and `anderson-paul-witness-gospels` (11:23; 15:3–8) are already in `sources.yaml`.
- **Scripture Central:** KnoWhys 685 (marriage), 687 and 821 (baptism for the dead), 686 (the right hand, a small point), 798 (holy children), 299 (gifts in Moroni 10), 680 (the Jerusalem council). **Interpreter:** “Through a Glass Darkly” (`journal.interpreterfoundation.org/through-a-glass-darkly-was-there-a-twentieth-century-corruption-of-1-corinthians-1312/`; `interpreter-glass-darkly`†), on 13:12.
- **Joseph Smith on this letter,** at `rsc.byu.edu/words-joseph-smith/<date>`: `15-august-1840-saturday`, `26-december-1841-sunday-old-homestead`, `28-april-1842-thursday-afternoon-upper-room-red-brick-store`, `11-june-1843-sunday-morning-temple-stand`, `12-may-1844-sunday-morning-temple-stand`. The address guessed for 16 June 1844 was not found; use the one in `sources.yaml`. These are reports by hearers: say so when the wording matters.
- **The Church's reference works:** `bd-pauline-epistles`, `bd-corinth`, `bd-resurrection`, `bd-baptism`; Topics and Questions, “Baptisms for the Dead,” “Spiritual Gifts,” “Women in the Church,” “Same-Sex Attraction” (`gt-same-sex-attraction`); *Liahona*, Sept. 2023, “Christians in Corinth” (`huntsman-christians-corinth`†); Jackson, “Early Signs of the Apostasy,” *Ensign*, Dec. 1984 (`jackson-early-signs`†); JST 1 Cor. 7 (`jst-1-cor-7`†) and 15 (`jst-1-cor-15`†).
- **Greek:** `node scripts/greek.mjs 1-corinthians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/1_corinthians/<c>-<v>.htm`.
- **Verse by verse, opened last:** `byu-ntc-1-corinthians`; Ellicott, the *Expositor's Greek Testament*, Meyer and the *Cambridge Bible*, at `biblehub.com/commentaries/<ellicott|egt|meyer|cambridge>/1_corinthians/<c>.htm`. One key per work, with the chapter's page in the ledger row's URL: `egt-1-corinthians` and `cambridge-1-corinthians` are in `sources.yaml` with chapter 1's address, which is not a reason to propose them again; `ellicott-1-corinthians` and `meyer-1-corinthians` are proposed only if the search of `sources.yaml` finds none.
- **Not readable:** Jackson's *Joseph Smith's Translation of the Bible* on 1 Corinthians (a PDF only, not tried); BYU Studies' `online-book/1-corinthians` page (opened with no text).

## Theme candidates

None chosen. Writers report candidates; `propose-themes` runs with the last batch. `PAGES.md` decides what earns a page.

## The picture

As for Acts and Romans: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/acts/visual.yaml` has it) and draws no person.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 1-corinthians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 1-corinthians <n>` for each chapter.
- **Two batches:** 1–10, then 11–16 with `lastBatch: true`. After each: `batch-finish.mjs` (prefix `C`), then `sole-commentary.mjs 1-corinthians <chapters> --quiet` and `check-content.mjs 1-corinthians --repeats`.
- Look for these across chapters: each shared thing explained once, where the table says; the same `when`; the slogans treated alike in 6, 7, 8 and 10; women in worship said the same way in 11 and 14; the JST quoted alike wherever it appears.
