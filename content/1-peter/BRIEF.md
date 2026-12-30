# 1 Peter brief

Book-level decisions for the First Epistle of Peter. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. `content/2-peter/BRIEF.md` and `content/jude/BRIEF.md` are shorter and point here for what the three letters share.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, among the seven general letters (“Do all seven letters.”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 1-peter` prints what the repository shows; the history is `git log -- content/1-peter`. What a script can't see:

- **All five chapters are written, checked and reviewed** (2026-12-30), in one batch with nothing left open. Codex has read each one and all five side by side. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **The text** is `data/kjv/1-peter.json`, checked against the Gospel Library edition with `check-kjv.mjs`.
- **Its guide** is the volume's *The Roman World* (`/new-testament/guides/the-roman-world/`). Its map labels all five provinces of [[1 Pet. 1:1]] and Rome, and it tells of Nero's persecution of the Christians in the city, so the Context link opens it for every chapter.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” First Peter is a letter of comfort to Christians who are being slandered and hurt for their faith. Peter's method is always the same: he tells them who they are, points to Christ who suffered first, and then says what to do. A chapter should let the reader see that turn. A reader's questions (a start, not a limit):

- *Did Peter write this?* A Galilean fisherman, good Greek, and a letter from “Babylon.” 1:1; 5:12–13.
- *What were they suffering?* 1:6; 2:12; 3:14–16; 4:4, 12–16; 5:8–9. Mostly slander and local hostility.
- *What does “elect” mean, and does God choose some and not others?* 1:2; 2:8; 5:13.
- *What does this word mean?* “Lively hope,” “conversation,” “gird up the loins of your mind,” “sojourning,” “peculiar people,” “froward,” “the hidden man of the heart,” “railing,” “excess of riot,” “busybody,” “filthy lucre.”
- *Does Peter tell slaves to put up with beatings and wives to put up with anything?* 2:18–3:6. A hurt reader comes to these verses; write for that reader.
- *Who are the spirits in prison, and what did Christ do there?* 3:18–20; 4:6.
- *How does baptism save, and what has it to do with the Flood?* 3:20–21.
- *Whose sins does charity cover?* 4:8.
- *What does this have to do with me?* 1:3–9; 2:9–10; 3:15; 4:10, 16; 5:7.

**Christ is the subject of every chapter.** `christ` must not repeat the notes; it takes the chapter's own claim about Him, in the chapter's words, once. Proposed: 1, the Lamb foreordained, whose precious blood redeems; 2, the living stone, and the sufferer “by whose stripes ye were healed” (2:24); 3, the just who suffered for the unjust and went to the spirits in prison; 4, the one whose sufferings the Saints share (4:13); 5, the chief Shepherd, who “careth for you” (5:7).

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `onepetpeople` | 1–2 | A People of God |
| `onepetsuffer` | 3–5 | If Ye Suffer for Righteousness’ Sake |

Proposed. The letter's own turns fall inside chapters (2:11; 4:12), so no division by chapters is exact. Chapters 1–2 say what God has made of the readers. Chapters 3–5 are mostly about living among people who may hurt them. The household advice begins in 2:18 and runs to 3:7; chapter 3's `thread` says so.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. Each thing below is explained in full at its place, and every other verse gives it a clause and a link.

| Thing | Place |
|---|---|
| Who wrote the letter, its Greek, and when | [[1 Pet. 1:1]] |
| The five provinces and the “strangers scattered” | [[1 Pet. 1:1]], a second note (2:11 “strangers and pilgrims” links) |
| Election and foreknowledge | [[1 Pet. 1:2]] (2:9 and 5:13 link) |
| Christ foreordained | [[1 Pet. 1:20]] |
| New birth, the “lively hope” | [[1 Pet. 1:3]] (1:23 and 2:2 link) |
| Trials that refine faith | [[1 Pet. 1:7]] (4:12 adds only that they should not think it “strange”) |
| Who was persecuting them, and how far | [[1 Pet. 4:12]] (1:6, 2:12, 3:14–16 and 5:9 link) |
| Suffering as a Christian; the name | [[1 Pet. 4:16]] |
| Christ's own suffering as the pattern, and Isaiah 53 | [[1 Pet. 2:21–25]] (3:18 and 4:1 link) |
| The Lamb and redemption by blood | [[1 Pet. 1:18–19]] |
| “Conversation” means conduct | [[1 Pet. 1:15]] (2:12; 3:1, 2, 16 link or gloss in a word) |
| Living stones, spiritual house, holy priesthood | [[1 Pet. 2:5]] |
| The corner stone and the stone of stumbling; “whereunto also they were appointed” | [[1 Pet. 2:6–8]] |
| Royal priesthood, holy nation, peculiar people | [[1 Pet. 2:9]] |
| Submission to rulers | [[1 Pet. 2:13]] |
| Servants and masters | [[1 Pet. 2:18]] |
| Wives, and what these verses do not ask | [[1 Pet. 3:1]] |
| Husbands, “the weaker vessel,” heirs together | [[1 Pet. 3:7]] |
| Christ and the spirits in prison | [[1 Pet. 3:19]] |
| The gospel preached to the dead | [[1 Pet. 4:6]]: only what the verse adds, why they are taught and how they are judged |
| Noah and the eight | [[1 Pet. 3:20]] (2 Pet. 2:5 has Noah as preacher) |
| Baptism, “the like figure” | [[1 Pet. 3:21]] |
| “The end of all things is at hand” | [[1 Pet. 4:7]] (the delay of the Second Coming is at [[2 Pet. 3:8]]) |
| Charity and the multitude of sins | [[1 Pet. 4:8]] |
| Elders, oversight, Shepherd and Bishop | [[1 Pet. 5:2]] (2:25 has “Bishop of your souls” in a sentence) |
| Humility and grace | [[1 Pet. 5:5]] |
| The devil as a roaring lion | [[1 Pet. 5:8]] |
| Silvanus | [[1 Pet. 5:12]] |
| “Babylon” and Marcus | [[1 Pet. 5:13]] |

## Book-wide conventions

- **`when`, identical in all five chapters:** `Written probably from Rome, in the early to mid A.D. 60s`
- **References:** `[[1 Pet. 1:3]]`, `[[2 Pet. 1:4]]`, `[[Jude 1:6]]`.
- **The writer is called Peter** everywhere after 1:1. No later note reopens the question.
- **The readers are “the Saints” or “these Christians.”** Whether they had been Jews or Gentiles is one sentence at 1:1; much of the letter sounds as if many had been pagans ([[1 Pet. 1:18]]; [[1 Pet. 4:3–4]]).
- **Greek only when it changes what a reader sees.** Worth it: “lively” and “living” are one word in 2:4–5; *eperōtēma* (“answer”) at 3:21; *skeuos* (“vessel”) at 3:7. Take the form from `scripts/greek.mjs`.
- **The Old Testament is on every page.** Say what the quoted passage says where it stands, in a sentence, and link the site's note. Peter usually quotes the Greek Old Testament; say so only where the wording differs (2:9; 4:18).
- **What in this brief is a lead and not a fact:** everything not in quotation marks with a paragraph number. A writer opens the page before using it.

## The Joseph Smith Translation

The Church's edition has changes in chapters 1, 3 and 4 and none in 2 or 5. Use them where they answer something; don't list them.

- **1:9** “the object of your faith” for “the end of your faith”: the same sense as the Greek, which means goal. A clause at most.
- **3:1, 2, 16** “conduct” for “conversation.” [112] of `williams-jst-epistles` says this “more accurately corresponds to the Greek.” Mention once, at 1:15 or 3:1.
- **3:20** “Some of whom were disobedient in the days of Noah” ([appendix](https://www.churchofjesuschrist.org/study/scriptures/jst/jst-1-pet/3?lang=eng)). **Use it.** It makes the people of Noah's day one part of those in prison, and so answers whether Christ's message was for them alone.
- **4:2** recasts the verse as addressed to “you who have suffered in the flesh.” Use only if the note needs it.
- **4:6** “Because of this, is the gospel preached to them who are dead” ([appendix](https://www.churchofjesuschrist.org/study/scriptures/jst/jst-1-pet/4?lang=eng)). **Use it:** the present tense makes the preaching go on.
- **4:7** “But to you, the end of all things is at hand.” Useful: the end came near for these readers.
- **4:8** “charity preventeth a multitude of sins.” **Use it**, beside the King James reading and not in place of it; see below.

## Contested and sensitive questions

**Who wrote it (1:1).** Stated once, fairly. For Peter: the letter names him, and the early Church received it. Against: the polished Greek, and a writer who quotes the Greek Old Testament. The usual answer is that he used a trained scribe, as Paul did, and 5:12 names Silvanus. *Read:* `judd-petrine-authorship`, which gives the case for [9–19], the case against [20–46], scribes [48–54], and concludes [57] “Scholarship simply does not possess the tools to either absolutely prove or disprove this issue.” **The site's position:** the letter is Peter's, probably with help in the writing. Don't say Silvanus certainly wrote it: “by Silvanus” may mean he wrote it down or that he carried it (Judd [52]; `blumell-judd-pierce-hebrews` [46]).

**Babylon (5:13).** Probably Rome. The Bible Dictionary says it “may be the well-known city on the Euphrates, or more likely is a disguised name for Rome” (`bd-peter` [2]). Say why a Christian would call Rome that, and leave the claims later churches have built on Peter's being there alone.

**How bad was the persecution?** The Bible Dictionary dates the letter “soon after the outbreak of the Neronian persecution, A.D. 64” (*Peter, Epistles of* [1]). Judd calls the trials “localized, occasional, and unorganized” [18]. The site's guide says Nero's persecution was in the city of Rome. **Agree with the guide:** the readers in Asia Minor were slandered and mistreated by neighbors, and no empire-wide law against them is claimed.

**Election and foreordination (1:2, 20; 2:8).** Two different things. At 1:20 it is Christ who is foreordained, and that is the plain Restoration point: He was chosen before the world was. At 1:2 the readers are elect “according to the foreknowledge of God the Father.” Use `gt-foreordination` and `bd-election`, which says [2] “no one is unconditionally elected to eternal life.” Agree with [[Eph. 1:4]], [[Rom. 8:29]] and [[Abr. 3:23]]. At 2:8, “whereunto also they were appointed” sounds as if God made some people stumble. Cambridge [24] on the verse: “it is part of God's appointed order that the disobedient should stumble and be put to shame.” Say that disobedience comes first in the verse, and that God appointed the consequence.

**Royal priesthood and peculiar people (2:9).** Peter takes the words of [[Ex. 19:5–6]] and gives them to the Church. The note at [[Ex. 19:6]] already explains the three renderings and that Peter follows the Greek; link it and don't redo it. “Peculiar” means God's own possession: `bd-peculiar` [1], “One's very own, exclusive, or special.” Two mistakes to avoid: saying the verse proves that every member holds a priesthood office, and saying it has nothing to do with every member. `hopkin-peter-stones-seers` [66] treats the verse's use in the Reformation.

**Living stones (2:4–8).** Peter, whose own name means a rock, calls Christ the living stone and gives the title to everyone who comes to Him. Hopkin [66] is the study. Agree with [[Isa. 28:16]], [[Isa. 8:14]] and [[Ps. 118:22]]. The temple is the picture and may be named; no temple description.

**Rulers (2:13–17).** Agree with [[Rom. 13:1]]. `marlowe-honor-king` [6] sets the verse beside [[Acts 5:29]], “We ought to obey God rather than men.” Peter had said both. [[A of F 1:12]] and [[D&C 134:5]] give the Church's position. No modern politics.

**Servants (2:18–25).** The word means household servants, and most were slaves. Agree with [[Eph. 6:5]], [[Titus 2:10]] and [[Philem. 1:16]]: slavery is neither explained away nor defended, and [[D&C 101:79]] says that “it is not right that any man should be in bondage one to another.” Peter calls the beating wrong: he speaks of “suffering wrongfully” (2:19). He gives these people Christ's own company. Don't use the *New Testament Minute*'s sentence [96] that fear of a master need not mean abuse; the verse itself speaks of being “buffeted.” What a powerless person could do then is not a rule for someone who can get help now, and the note says so.

**Wives and husbands (3:1–7).** Agree with [[Eph. 5:22]], [[Col. 3:18]], [[1 Tim. 2:9]], [[1 Tim. 2:11]] and [[Titus 2:5]], and use the same frame: advice of this kind was common; Peter speaks to wives directly; he then tells husbands what they owe. What is particular here:
- The first case is a believing wife whose husband “obey not the word” (3:1). That was a precarious place to be, and Peter's counsel is about how she might win him.
- **Nothing here asks anyone to stay in danger.** “Likewise” joins 3:1 to a passage about unjust suffering, so a reader could take it that a wife should bear cruelty as Christ did. The note at 3:1 must close that reading in plain words, with the Church's teaching that “no one is expected to endure abusive behavior” as [[Eph. 5:22]] cites it (`gt-abuse`), and must not leave it to a link.
- “The weaker vessel” (3:7). Both husband and wife are vessels; *weaker* is a comparison of the two. Cambridge [21]: “all, men and women alike, are “instruments” which God has made for His service.” It most naturally means bodily strength, and it may include her weaker standing in that society. It says nothing of mind, spirit or worth. The verse's own point is the husband's duty: honor, because they are “heirs together of the grace of life,” and a husband who fails in it finds his prayers hindered. The *New Testament Minute* [123–124] says the phrase “seems demeaning” in English and that “joint heirs” own together equally. `ellison-family-celibacy` [10] sets the phrase beside “a partnership of equals.” `soares-partnership-2022` is the prophetic voice. **Don't use** the *New Rendition*'s “respecting her delicate feminine body”; the *Minute* itself finds it “difficult to swallow.”
- Outward adorning (3:3–4) is not a dress code; agree with [[1 Tim. 2:9]]. Sarah (3:6): agree with [[Gen. 23:1]].

**The spirits in prison (3:18–20; 4:6). This is the letter's great Restoration subject; give it the most room in the book.** The order for the note at 3:19:
1. *What Peter says.* Between His death and His resurrection Christ went, as a spirit, to spirits who were in prison.
2. *What others have made of it.* Two sentences. Some have read it of Christ preaching through Noah to people now in prison; Ellicott [117] sets out both readings and says that what Christ did while His body was dead is the reading of “(practically) all the Fathers” and “the most natural construction.” `esplin-wondering-words`† [14–17] tells the history, with Luther's remark that it is “as strange a text and as dark a saying as any in the New Testament.”
3. *What the Restoration adds.* Joseph F. Smith was reading these chapters on October 3, 1918 ([[D&C 138:5–10]]). He “wondered at the words of Peter” ([[D&C 138:28]]): how could so much be done in so short a time? He saw that the Lord “went not in person among the wicked and the disobedient” ([[D&C 138:29]]), but organized messengers from among the righteous ([[D&C 138:30]]). So “preached” is true by those He sent. Esplin [27–44] has the setting: his losses, and the earlier sermons in which he had used the passage since 1875.
4. *The people of Noah's day.* Enoch had already seen their prison and the promise to them ([[Moses 7:38–39]]; [[Moses 7:57]]). Link [[Gen. 7:21]] and [[Moses 7:39]].

At 4:6 say only what is added: they are taught so that they can be judged by the same measure as the living, and live. Some read “dead” as people who heard the gospel and have since died; Ellicott [32]: “No one with an un-preoccupied mind could doubt” that they were dead when preached to. Baptism for the dead gets a sentence and links [[1 Cor. 15:29]]; say nothing of how ordinances are done. Agree with [[Acts 2:27]], [[Luke 23:43]], [[Isa. 24:22]], [[Isa. 42:7]], [[Isa. 61:1]], [[Eph. 4:9]] and the theme page `/hebrews/themes/received-not-the-promise/`. **Don't promise that everyone taught there accepts,** and don't say that a person may as well wait.

**Baptism, “the like figure” (3:20–21).** The Flood was the picture and baptism is what it pictured. The water that ended an old world carried eight people into a new one. “Answer” (*eperōtēma*) is probably a pledge, as in the questions and answers that sealed a contract: *New Testament Minute* [160–161]; Cambridge [63] takes the same road. That fits baptism as a covenant ([[Mosiah 18:10]]). Peter says that washing the body does not save; Christ's resurrection does. The BYU Studies *New Rendition* [7]: “a covenantal promise made to God in good conscience made possible by the resurrection of Jesus Christ.”

**Charity and the multitude of sins (4:8).** Peter seems to be quoting [[Prov. 10:12]], “love covereth all sins,” and the site's note there says the sins covered are the neighbor's. **Lead with that:** love forgives and doesn't publish. The *Minute* [197] quotes D. A. Carson: “still less he is saying it is alright to cover up sins by refusal to deal with offenses that must be on occasion confronted.” Then the JST, “preventeth”: charity keeps sins from being committed at all; `williams-jst-epistles` [148]. Neither means that kindness pays for one's own unrepented sins. [[James 5:20]] has nearly the same words and is being written at the same time: link only.

**Suffering as a Christian (4:12–16).** One of three places the Bible has the word; link [[Acts 11:26]]. Peter separates suffering for the name from suffering one has earned (4:15). Don't tell a reader that all suffering is a test sent by God.

**The roaring lion (5:8).** The devil is real, and he can be resisted: the next verse says so. No speculation about his powers.

## Restoration connections

- [[D&C 138]] throughout 3:18–4:6; also [[D&C 76:73]] (“the spirits of men kept in prison, whom the Son visited”) and [[D&C 128:22]].
- [[Moses 7:38–39]], [[Moses 7:57]]: the prison foreseen before the Flood.
- [[Moses 4:2]] and [[Abr. 3:27]]: Christ chosen before the world, for 1:20.
- [[Mosiah 18:8–10]]: baptism as a covenant, for 3:21; [[Mosiah 5:7]]: new birth, for 1:3 and 1:23.
- [[D&C 121:41–42]]: leading without compulsion, for 5:2–3 (“Neither as being lords over God's heritage”).
- [[D&C 122:7–8]]: “The Son of Man hath descended below them all,” for 2:21 or 4:13.
- Joseph Smith's editorial on baptism for the dead quotes Peter on the prison: `jsp-times-seasons-1842-04-15` and `jsp-times-seasons-1842-04-15-p761`. His June 1843 sermon on the world of spirits is `ehat-cook-words-1843-06-11`.

**The site's own notes to agree with and link** (read each before writing on its subject; don't rewrite it):
- *Chapter 1:* [[Rom. 8:29]], [[Eph. 1:4]], [[Abr. 3:23]] (chosen); [[Ex. 24:8]] (sprinkling); [[Lev. 19:2]] (be holy); [[Ex. 12:5]] (the lamb); [[Ps. 49:7]] and `/psalms/themes/who-can-ransom/` and `/matthew/themes/the-price/` (ransom); [[Isa. 40:6–8]] (all flesh is grass); [[Eph. 3:10]] (what angels learn); [[Acts 16:6]] (Bithynia).
- *Chapter 2:* [[Ps. 34:8]]; [[Isa. 28:16]]; [[Isa. 8:14]]; [[Ps. 118:22]]; [[Ex. 19:5]]; [[Ex. 19:6]]; `/exodus/themes/offered-at-sinai/`; [[Hosea 2:23]]; [[Rom. 9:25]]; [[Rom. 13:1]]; [[Eph. 6:5]]; [[Isa. 53:5]]; [[Isa. 53:7]]; [[Isa. 53:9]]; [[Acts 5:30]] (the tree).
- *Chapter 3:* the household notes above; [[Ps. 34:12]]; the spirits-in-prison notes above; [[Gen. 7:17]]; [[Moses 8:24]].
- *Chapter 4:* [[Prov. 10:12]]; [[Prov. 11:31]] (4:18); [[Acts 11:26]]; [[Ezek. 9:6]] and [[Jer. 25:29]] (judgment begins at the house of God).
- *Chapter 5:* [[Prov. 3:34]]; [[Luke 14:11]]; [[Ps. 55:22]]; [[Acts 12:12]] (Mark); [[1 Tim. 3:1]] (bishop); [[John 21:15]] (feed my lambs), which stands behind 5:2.

## Sources for 1 Peter

† marks a key that is not in `content/sources.yaml`; the address was opened. Search the file by address again before adding one, since other books are being written at the same time.

**Books and chapters that treat the letter**
- `blumell-judd-pierce-hebrews`, “Hebrews and the General Epistles,” RSC: 1 Peter at [36]–[46]. The best short Latter-day Saint introduction: setting, converts of Pentecost [40], submission [43], the dead [44], Rome [46].
- `sc-ntm-1-peter-intro`†, `sc-ntm-1-peter-1-4`†, `sc-ntm-1-peter-5`†, *New Testament Minute: 1 Peter* (John W. Welch, with Taylor Halverson), Scripture Central: `https://scripturecentral.org/archive/books/book-chapter/introduction-1-peter`, `…/1-peter-14`, `…/1-peter-5`. Goes verse by verse. Good on Greek legal words. Its marriage readings go beyond the text in places, and it speaks of temple recommends at [112]: leave that.
- `byus-rendition-1-peter`†, *The First Epistle of Peter: A New Rendition*, BYU Studies: `https://byustudies.byu.edu/online-book/the-first-epistle-of-peter-a-new-rendition/1-peter-3-119` (chapters 1–5 follow the same pattern, `1-peter-N-119`). A modern translation with no notes. One use a chapter at most.
- `judd-petrine-authorship`: authorship only.
- `halverson-1-peter`†, “Reading 1 Peter Intertextually With Select Passages From the Old Testament,” *Interpreter*: `https://journal.interpreterfoundation.org/reading-1-peter-intertextually-with-select-passages-from-the-old-testament`. Peter's use of Leviticus 19, Isaiah and the Psalms; for 1:16 and 2:1–3:12.
- `balli-peters-principles`†, `https://rsc.byu.edu/go-ye-all-world/peters-principles-approach-first-epistle-peter`. How the letter argues from who the readers are to what they do. Loads; sampled only.

**On one passage**
- 2:4–9: `hopkin-peter-stones-seers`. 2:13: `marlowe-honor-king`. 2:18: `mickelson-slavery-nt`. 3:1–7: `ellison-family-celibacy`, `taylor-women-nt-world`, `olson-submit-yourselves`, `soares-partnership-2022`, `gt-abuse`, `family-proclamation`.
- 3:18–4:6: `esplin-wondering-words`†, `https://rsc.byu.edu/ministry-peter-chief-apostle/wondering-his-words-peters-influence-knowledge-salvation-dead` (**read this first**); `sc-knowhy-700`; `topics-spirit-world`; `mcguire-commonalities`; `brown-peters-keys`; `stuart-spirit-world`†, `https://rsc.byu.edu/joseph-f-smith-reflections-man-his-times/development-understanding-postmortal-spirit-world` (how the doctrine grew).
- 1:2, 20: `gt-foreordination`, `bd-election`.

**Commentaries** (Bible Hub, `https://biblehub.com/commentaries/<name>/1_peter/<chapter>.htm`; all of these load)
- **A lesson from James** (2026-12-30): the *Cambridge Bible* stood behind about half of that letter's parts, because it answers almost any question in one call. Open it for the questions it answers best, not first and not by habit: begin with the studies above, then the lexicon, the Bible Dictionary, and the other commentaries, each for what it is good at.
- `cambridge`†: plain English, sets out the readings and chooses. `ellicott` (`ellicott-1-peter` is in the file): the fullest on 3:19 and 4:6, warm and readable. `vws`† (Vincent): single words. `egt`† (Expositor's Greek): parallels, dense. `alford`† and `meyer`†: the grammar of the hard verses. `barnes` (`barnes-first-peter`): practical, older. `bengel`†: a phrase at a time. `pulpit`† and `jfb`†: a second opinion. `kad` has nothing on these letters.
- **One key per work,** with chapter 1's address (`cambridge-1-peter`†, `egt-1-peter`†, `alford-1-peter`†, `vincent-1-peter`†, `meyer-1-peter`†), and the chapter's own page in the ledger row's URL. Use several across the book, and not the same one first every time.

**Reference:** `bd-peter`; `bd-peter-epistles`†, `https://www.churchofjesuschrist.org/study/scriptures/bd/peter-epistles-of?lang=eng`; `bd-babylon`; `bd-silas`; `bd-mark`; `bd-peculiar`; `thayer`; `greek-nt`; `lxx-rahlfs`; `mcclellan-ot-in-nt`.

**Talks that explain a verse** (search-lds gives the address; use one only where it says something the note needs): 1:7, Neil L. Andersen, “Trial of Your Faith,” Oct. 2012; 1:20, Bruce R. McConkie, “God Foreordains His Prophets and His People,” Apr. 1974; 2:9, Russell M. Nelson, “Children of the Covenant,” Apr. 1995; 2:25, Quentin L. Cook, “Bishops—Shepherds over the Lord's Flock,” Apr. 2021; 3:18–4:6, Dallin H. Oaks, “Trust in the Lord,” Oct. 2019, and D. Todd Christofferson, “The Redemption of the Dead and the Testimony of Jesus,” Oct. 2000; 4:12, Neil L. Andersen, “Wounded,” Oct. 2018.

**Finders, never cited:** *Come, Follow Me*, *Scripture Helps*, the student manuals.

**Not readable:** BYU Studies chart 14-12 (no text); the RSC's parallel-column page of the Joseph Smith Translation for these letters (no text). The *New Rendition* is not at `online-book/1-peter-a-new-rendition`; use the address above.

## Theme candidates

None chosen; proposed at the end, after all five chapters are reviewed (`propose-themes`). A writer who sees one adds it to `THEME-CANDIDATES.md`. The spirits in prison crosses so many books that the proposer should first read `/hebrews/themes/received-not-the-promise/`.

## Checks

- One batch: chapters 1–5, with `lastBatch: true`.
- Open-question prefix: `1PE`.
- The reviewer reads 2:18–3:7 once as someone who has been hurt at home, and 3:18–4:6 beside the notes at [[Gen. 7:21]], [[Acts 2:27]] and [[Luke 23:43]].
- The reader of all five looks for the same subject explained twice (trials, persecution, “conversation,” Isaiah 53), and for any note after 1:1 that reopens authorship.
