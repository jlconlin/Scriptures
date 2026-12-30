# James brief

Book-level decisions for the General Epistle of James. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`.

**Status (2026-12-30):** drafted from a survey made with the research scripts that night. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book**, as one of seven letters (“Do all seven letters.”): James, 1–2 Peter, 1–3 John and Jude, each with a brief of its own. Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs james` prints what the repository shows; the history is `git log -- content/james`. What a script can't see:

- **All five chapters are written, checked and reviewed** (2026-12-30), in one batch with nothing left open. Codex has read each one and all five side by side. The book went live on 2026-12-30 (author: “Now”, asked when the seven letters should go live).
- **The text.** `data/kjv/james.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **Its guide** is the volume's *Paul's Journeys and Letters*, for the council at Jerusalem and Paul's last visit there, the two scenes in which Acts shows James leading. The guide does not discuss this letter.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” James is easy to read a verse at a time, so the sayings look unconnected and the hard ones are met without the sentence that explains them. A chapter shows what each saying is doing. A reader's questions (a start, not a limit):

- *Who is this James, and who are the twelve tribes?*
- *How can anyone be glad of trials?* 1:2–4. *And does God send temptation or not?* 1:12–15.
- *If I ask with some doubt, will God refuse me?* 1:5–8.
- *Does James contradict Paul?* 2:14–26.
- *Is one sin as bad as breaking every commandment?* 2:10.
- *What does this word mean?* “Divers temptations,” “upbraideth not,” “superfluity of naughtiness,” “the engrafted word,” “respect of persons,” “vile raiment,” “masters,” “the course of nature,” “conversation,” “sensual,” “cankered,” “sabaoth,” “grudge not,” “effectual fervent.”
- *Did Christians really fight and kill?* 4:1–2. *What scripture is 4:5 quoting?*
- *Is it a sin to be rich?* 1:9–11; 2:5–7; 5:1–6.
- *I was given a blessing and was not healed. Was my faith too weak?* 5:14–16. A grieving reader comes to these verses; write for that reader.
- *Where is Christ in this letter?* He is named only at 1:1 and 2:1, but His teaching is under almost every paragraph.
- *What does this have to do with me?* 1:5, 19, 22, 27; 2:1, 8, 15–16; 3:2, 17–18; 4:7–10, 17; 5:7–8, 13–16, 19–20.

**`christ` must do its own work.** James names Him twice, so each chapter's section takes what that chapter owes to Him, and no two take the same thing. Proposed: 1, the giver who does not upbraid, and the word that must be done (Matt. 7:7–11, 24); 2, “the Lord of glory” who took the poor man's place, and mercy; 3, the one who never offended in word, “meek and lowly in heart” (Matt. 11:29); 4, grace to the humble; 5, the coming of the Lord, who is “very pitiful, and of tender mercy.”

**Where answers come from** is `STANDARDS.md` §1's order, and **a variety of sources** (§4 rule 11): the studies and commentaries below are the ordinary place to look, and a talk is cited where it explains the verse, as at 5:14–16, never because it quotes it. **Two sources could take it over:** the *Cambridge Bible*, which answers nearly every question at length, and Ellison for chapter 2. Take a question to the source that answers it best, and leave out a note no reader would stop to ask for.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `jasdoers` | 1–2 | Doers of the Word |
| `jaswisdom` | 3–4 | The Wisdom from Above |
| `jaspatience` | 5 | Patient unto the Coming of the Lord |

Proposed: these follow the letter's own words (1:22; 3:17; 5:7) and are for finding one's way. One seam falls elsewhere: 4:13 and 5:1 both open “Go to now,” so chapter 5's warning to the rich continues chapter 4's to the traders. Chapter 5 says so where it opens.

**The thread through all five.** The “double minded” man of 1:8 returns at 4:8. Between them James finds divided people everywhere: hearing without doing, faith without works, blessing God and cursing men with one mouth, friends of the world who pray. What he wants is the opposite, a person who is “perfect and entire” (1:4). The word is explained at 1:8.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The place named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Which James wrote; “a servant” and not “the Lord's brother” | 1:1; [[Gal. 1:19]], [[Acts 15:13]], [[Acts 21:18]] |
| “The twelve tribes which are scattered abroad” | 1:1 |
| Date, and the troubles of the readers | 1 (`setting`); other settings give only what their chapter needs |
| “Divers temptations” and joy | 1:2 (with the JST) |
| “Perfect,” the Greek word | 1:4; [[Matt. 5:48]] (1:17, 25; 2:22; 3:2 link back) |
| Asking for wisdom; “liberally, and upbraideth not” | 1:5; [[JS—H 1:11]] |
| “Nothing wavering”; “double minded” | 1:6–8 (4:8 links back) |
| Rich and poor turned over | 1:9–11 the reversal; 2:5–7 the poor as heirs; 5:1–6 the oppressors. Three different points: none repeats another |
| “The crown of life” | 1:12 |
| God tempts no one; lust, sin, death | 1:13–15; [[Gen. 22:1]], [[Matt. 6:13]] |
| “The Father of lights” | 1:17 |
| The new birth, “firstfruits” | 1:18 |
| “The engrafted word”; hearing and doing; the mirror | 1:21–25 |
| “The perfect law of liberty” | 1:25 (2:12 links back) |
| “Pure religion” | 1:27 |
| James and the Sermon on the Mount | 1:22, with the pattern in two or three sentences; each later echo is named where it stands (2:13; 3:12; 4:11–12; 5:2–3, 12) |
| James and Proverbs | 1:5 in a clause; 4:6 for the quotation; elsewhere the single verse |
| “Respect of persons”; the assembly and its seats | 2:1–4 (with the JST) |
| “The royal law” | 2:8; [[Lev. 19:18]] |
| “Guilty of all” | 2:10–11 |
| Judgment and mercy | 2:13; Matt. 5:7 |
| What kind of faith is dead | 2:14–20 (with the JST) |
| Abraham; James beside Paul | 2:21–24; [[Rom. 4:3]], [[Gen. 15:6]], [[Gen. 22:12]] |
| “The Friend of God” | 2:23; [[Isa. 41:8]] (4:4 links back) |
| Rahab | 2:25; [[Josh. 2:1]], [[Josh. 2:4]], [[Heb. 11:31]] |
| “Many masters,” that is, teachers | 3:1 (with the JST) |
| The tongue: bit, helm, fire, beast, spring | 3:2–12, in two or three notes and not one for each image (1:26 and 4:11 point here) |
| Two wisdoms; the peacemakers | 3:13–18 |
| “Wars and fightings,” “ye kill” | 4:1–2 |
| “Ye ask amiss” | 4:3 |
| Friendship with the world; “adulterers and adulteresses” | 4:4 |
| “The spirit that dwelleth in us lusteth to envy” | 4:5 |
| Grace to the humble | 4:6; [[Prov. 3:34]] |
| Speaking evil and judging | 4:11–12; [[Matt. 7:1]] |
| “If the Lord will”; life a vapour | 4:13–16; Prov. 27:1; [[Eccl. 6:12]] |
| Knowing to do good and not doing it | 4:17 |
| Wages kept back; “the Lord of sabaoth” | 5:4; [[Jer. 22:13]] |
| “Ye have condemned and killed the just” | 5:6 |
| The coming of the Lord; the two rains | 5:7–9; [[Deut. 11:14]], [[Philip. 4:5]] |
| The patience of Job; “the end of the Lord” | 5:11 |
| “Swear not” | 5:12; [[Matt. 5:34]] |
| Elders, oil and the prayer of faith | 5:14–15; [[Mark 6:13]], [[Acts 14:23]] |
| Sickness and sin; “confess your faults one to another” | 5:15–16 |
| Elias's prayer | 5:17–18; [[1 Kgs. 17:1]], [[1 Kgs. 18:42]] |
| “Hide a multitude of sins” | 5:19–20; [[Prov. 10:12]] |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The writer.** The letter says only “James.” `bd-james` [3] says the Lord's brother “was probably the writer of the Epistle of James”; `blumell-judd-pierce-hebrews` [26] says that he “is typically understood” to be. James the brother of John was killed about A.D. 44 (Acts 12:2). `whitchurch-discipleship-james`† [9]–[11] sets out the disagreement, with Elder McConkie's sentence that the author “is not known for certain.” **Proposed:** one note at 1:1 says that he was probably James the Lord's brother, who led the Church in Jerusalem, that the letter does not say so, and that some think another wrote it. After that the chapters say “James.” Don't build an argument on his having grown up with Jesus; at most a clause, with “probably.” That he had not believed (John 7:5) and then saw the risen Lord (1 Cor. 15:7) belongs at 1:1. Children of Joseph and Mary: `bd-brethren-of-the-lord`.
- **Apostle?** `bd-apostle` leaves open in what sense he was one, and [[Gal. 1:19]] and [[Acts 14:4]] already say so.
- **Date and place.** `blumell-judd-pierce-hebrews` [26] thinks it possible that he wrote in the mid to late 40s, which would make this one of the earliest books of the New Testament; `ellison-paul-james` [71] also allows the end of his life, about A.D. 62. Josephus tells of his death (*Antiquities* 20.9.1, `josephus-antiquities`; `…/josephus/ant-20.html` [56]). **Proposed:** every chapter carries the same `when`: “Written probably between the mid-40s and about A.D. 62, perhaps from Jerusalem; the year and place are uncertain.” No argument may depend on whether he had read Paul.
- **The readers.** Followers of Jesus living outside the land, most of them Jews (`blumell-judd-pierce-hebrews` [28]). The “twelve tribes” is Israel's own name for the whole people, scattered; [[1 Pet. 1:1]] opens in a similar way. `manscill-lack-wisdom`† [10] says that the Jews had “proved themselves unworthy” and that God took the Christians in their place: **the site does not say this** ([[Rom. 11:1]]; [[Jer. 31:36]]). The Restoration takes the scattering and gathering of the tribes literally (A of F 1:10); say that in a sentence and don't make the letter a prophecy of it.
- **The rich.** Those of 2:6 and 5:1–6 are oppressors, and probably outside the congregation; the one of 1:10 may be a brother. James condemns what they do with wealth and to whom.
- **Spelling of the reference.** `[[James 1:5]]`. “Elias” only inside a quotation; “Elijah” elsewhere.
- **Greek** only where it pays off (`STANDARDS.md` §3): *peirasmos*, trial and temptation in one word (1:2, 12–14); *haplōs* (1:5); *dipsychos* (1:8); *teleios* (1:4); *synagōgē* behind “assembly” (2:2); *didaskaloi* behind “masters” (3:1); *phthonos* (4:5); *telos* (5:11). Not a Greek word for every note.
- **James is nearly all commands, so a writer slides into exhortation.** The notes state what he asks and why; `christ` says where it reaches a life now.

## The Joseph Smith Translation

The Church's edition has it at 1:2, 12, 27; 2:1, 4, 14–21; 3:1. Appendix pages: `…/study/scriptures/jst/jst-james/<1|2>`, proposed as `jst-james-1`† and `jst-james-2`†; 1:12, 1:27, 2:4 and 3:1 are footnotes only (`lds-scriptures`). `williams-jst-epistles` [118], [143] and [147] discusses 1:2, 1:12, 2:4 and 2:19. Use it where it answers the reader's question:

- **1:2** “many afflictions” for “divers temptations.” **1:12** “resisteth temptation” for “endureth.” Between them they keep apart the two things the one Greek word covers. This is the answer to the question most readers bring.
- **1:27** “the vices of the world”: what a Saint is to be unspotted from is the world's wrongs, not its people.
- **2:1** makes the command a statement: “ye cannot have the faith of our Lord Jesus Christ, the Lord of glory, and yet have respect to persons.”
- **2:14–21** reorders the passage. The objector's challenge comes before the hungry brother, and there are two plain additions: such faith “is dead and cannot save you,” and the believing devils are “like unto” the man, “not being justified.” Use it to show whose voice is whose at 2:18.
- **3:1** “strive not for the mastery.” The Greek word is *teachers* (`vincent-james`† 3 [4]). Give both in two sentences: the wish to be over others is what the warning is about.

## Contested and sensitive questions

- **1:2–4, joy in trials.** Not joy at pain: joy at what tried faith becomes. Never tell a sufferer to feel glad. Lamentation is in scripture too (5:13, “Is any among you afflicted? let him pray”).
- **1:5–8 and Joseph Smith.** The site's note at [[JS—H 1:11]] tells how the verse reached him and that he trusted the condition in verse 6. **Agree with it, link it, and don't retell the First Vision.** What James 1:5 needs is James's own point: God gives simply and does not reproach the asker. That the same promise is made to everyone is in D&C 42:68 and 46:7 and 2 Ne. 4:35. One sentence for what the verse began.
- **1:6–7, does doubt cancel a prayer?** James is describing divided loyalty, not a believer with questions: `sc-knowhy-699`† [8] (it quotes a commentary; cite the KnoWhy for what it says). A father prayed “help thou mine unbelief” and was heard ([[Mark 9:24]]).
- **1:13–15.** God tries people and does not entice them to sin; [[Gen. 22:1]] and [[Matt. 6:13]] have the site's answer. “Lust” is any desire that has taken hold, not only sexual desire. A temptation is not yet a sin: the verses mark the steps. Moro. 7:12.
- **2:10, “guilty of all.”** He does not say that all sins are equally grave, or that one failure undoes a life. The commandments have one giver (2:11), and a person who picks which to keep has set himself over the law; in context he is speaking to people who thought favoritism a small matter. `cambridge-james`† 2 [30], `barnes-james`† 2 [69]. Go on to 2:12–13, where the last word is mercy. An anxious, scrupulous reader comes to this verse; D&C 1:31–32 keeps its two halves together.
- **2:14–26, faith and works.** The approach is that of [[Rom. 4:3]], [[Eph. 2:8]]–10 and [[Gal. 2:16]]; agree with those notes and link them. In short: James asks what living faith looks like, not how a person earns salvation. In 2:14 the Greek asks “Can [that sort of] faith save him?” (`ellison-paul-james` [75]); his “works” are deeds of mercy and obedience, not the rites of Moses ([74]). “James did not oppose Paul; he opposed only the false idea that faith was passive” ([80]). **Proposed:** say that James may be answering a distortion of Paul's teaching, as a possibility and once ([68]–[73]; the date is open). Grace is what saves, here as in Paul. **No argument with other Christians:** no “faith alone” as someone's error, and nothing about Martin Luther's opinion of the letter, which answers no question about the text.
- **2:18, who is speaking?** The King James wording is hard to divide between the objector and James. `ellison-paul-james` [77] and `cambridge-james`† 2 [54] differ. Take the plain sense, that the two can't be shown apart, and use the JST.
- **2:19.** Belief that God exists is good, “thou doest well,” and is not yet faith. The verse is not a gibe at Jewish worship, though Israel's creed stands behind it ([[Deut. 6:4]]).
- **2:21–24, Abraham.** Genesis 15:6 first, Genesis 22 years afterward: the deed fulfilled the word. Don't retell the binding of Isaac; [[Gen. 22:12]] has it.
- **2:25, Rahab.** Keep “harlot,” as James does, and say why he pairs her with Abraham: the patriarch and the outsider, one faith shown by what each did. The New Testament praises her for sheltering the men and says nothing of her words to the king ([[Josh. 2:4]]).
- **3:6, “the course of nature”; “set on fire of hell.”** Literally the wheel of birth, or of nature; `cambridge-james`† 3 [18] gives the readings. One is enough. `bd-hell`.
- **4:1–2, “wars and fightings,” “ye kill.”** Most likely quarrels among members put in the strongest words (`blumell-judd-pierce-hebrews` [33], “interpersonal rather than armed conflicts”), as 1 John 3:15 calls hatred murder; `cambridge-james`† 4 [6] takes the killing literally, from the violence of the time. **Proposed:** the first reading, the second in a clause. No Greek copy has “envy” for “kill” here ([6]). Name no modern war.
- **4:4, “adulterers and adulteresses.”** The prophets' image for a covenant people that has left the Lord ([[Hosea 2:2]]; [[Jer. 3:14]]), not a charge about marriages. “The world” is what sets itself against God ([[John 15:19]]; Oaks, “The Plan and the Proclamation” [6]). It does not license contempt for neighbors.
- **4:5, the puzzling quotation.** Two difficulties, and the note should say so plainly: no such sentence is found in the Old Testament, and the Greek can be read in opposite ways. (a) The spirit in us, our own, is prone to envy: so the King James reads, and verse 6 answers with “more grace.” (b) God longs jealously for the spirit He put in us: `cambridge-james`† 4 [15], `ellicott-james`† 4 [20]–[21], which fits the unfaithful wife of verse 4 and Ex. 34:14. **Proposed:** give both and lean to neither beyond saying that (b) fits verse 4 and (a) fits verses 1–3 and Prov. 3:34. The “scripture” may be the sense of several passages, as [15] thinks; say “may.” Neither Restoration scripture nor the JST settles it. The `plain` follows the King James wording and points to the note.
- **4:11–12.** Judging a brother is what is forbidden; bishops' judgments, and telling the truth about a wrong, are not. Nothing here may be used to silence someone who has been harmed.
- **4:17.** Sin by leaving undone. Light brings responsibility (D&C 82:3), and nobody is asked to do every good thing at once (Mosiah 4:27).
- **5:1–6.** James speaks like an Old Testament prophet against people who held back wages while they feasted. The law is Lev. 19:13 and [[Deut. 24:15]]; D&C 56:16–17 speaks to the rich in the same words and then to the poor. No politics, and no praise of poverty for itself. **5:6, “the just”:** a class, the innocent poor, or Christ. `cambridge-james`† 5 [18] argues for the class. **Proposed:** follow it, and let `christ` say in a sentence that what was done to them had been done to Him (Acts 7:52).
- **5:7–9, “the coming of the Lord draweth nigh.”** The Saints hoped for it soon. Deal with it as [[Philip. 4:5]] does, and link 2 Pet. 3:8.
- **5:11, “the patience of Job.”** Job complained at length; the word is endurance, not calm silence. “The end of the Lord” is the outcome He brought about ([[Job 42:10]]).
- **5:12.** Ordinary speech and careless or evasive oaths; it does not forbid covenants or an oath in court (`cambridge-james`† 5 [36]; [[Matt. 5:34]]).
- **5:14–16, the sick.** The most tender verses in the book. The note gives these things, in this order:
  - *What is done, and that it is done still.* Elders are called, they pray, they anoint in the Lord's name. `bd-anoint` [1], [4]; `bd-elders` [2]; `oaks-2010-healing` [13]–[18]; D&C 42:43–44. Oil was also medicine in that world, and prayer and medical care belong together. Say only what the Church says publicly about the ordinance.
  - *What the promise is.* “The prayer of faith shall save the sick, and the Lord shall raise him up.” It is the Lord who raises, and by His will: “he that hath faith in me to be healed, and is not appointed unto death, shall be healed” (D&C 42:48). President Oaks: “faith and the healing power of the priesthood cannot produce a result contrary to the will of Him whose priesthood it is” (`oaks-2010-healing` [26]).
  - *What it does not say.* **No reader who was not healed, and no one who prayed for someone who died, is to be told or left to infer that their faith was short.** The same revelation says of those without faith to be healed that they “shall be nourished with all tenderness” (D&C 42:43), and of those blessed, “if they die they shall die unto me” (D&C 42:44). `oaks-2010-healing` [28] tells of a girl who died though her family had faith enough, and of a family whose faith “is not dependent on outcomes.” `bednar-lords-will-timing` for the faith *not* to be healed, and `wickman-but-if-not`, by a father who lost a child; [[Dan. 3:18]]; [[Heb. 11:35]]. D&C 42:48 is itself about faith: don't quote it without the clause “not appointed unto death.”
  - *Sickness and sin.* James says “**if** he have committed sins.” Sickness is not evidence of sin ([[John 9:3]]; Job). The Lord forgives; the verse doesn't make the anointing a substitute for repentance.
- **5:16, “confess your faults one to another.”** Mutual, among people who pray for one another. Hold it with D&C 59:12, 58:43, 64:7 and 42:88–92: confession to God always, to a person one has wronged, and to the bishop where the sin is serious. No history of the confessional, and no word against another church's practice. The verse asks no one to tell private sins in public.
- **5:17–18.** Kings does not say that Elijah prayed for the drought, and gives “the third year” (1 Kgs. 18:1); “three years and six months” is also the Lord's figure (Luke 4:25). One or two sentences, with no attempt to prove a harmony. The point is “subject to like passions as we are”: a man, not a marvel. The sealing power is at [[1 Kgs. 17:1]].
- **5:19–20.** The soul saved is the wanderer's, and probably the sins are too (`cambridge-james`† 5 [59]). Christ saves; [[1 Tim. 4:16]] and [[Prov. 10:12]] have the site's answer. Don't promise that bringing someone back pays for one's own sins. Don't blame the parents or friends of one who has not come back.

## Restoration connections

Use each where the verse really meets it. A of F 1:10 with 1:1; Ether 12:6 and D&C 98:3 with 1:2–4; D&C 42:68, D&C 46:7 and 2 Ne. 4:35 with 1:5 (the last also with 4:3); Alma 13:28 with 1:12–14; Moro. 7:12 with 1:13, 17; D&C 67:9 with 1:17; Mosiah 5:7 with 1:18; Alma 32:28 with 1:21; Mosiah 4:10 or D&C 41:5 with 1:22; D&C 52:40 and Mosiah 18:8–9 with 1:27; 2 Ne. 26:33, Alma 1:30 and Jacob 2:17 with 2:1–5; Alma 41:14 with 2:13; Mosiah 4:16–22 and Alma 34:28 with 2:15–16; Moro. 7:6–8 with 2:14–20; D&C 84:77 with 2:23; D&C 123:16 with 3:4; Alma 12:14 with 3:2–6; Alma 7:23 with 3:17 (“easy to be entreated”); 3 Ne. 11:29–30 with 3:14–16 or 4:1; Morm. 8:37 with 4:4 or 5:1; Ether 12:27 with 4:6; D&C 88:63 with 4:8; D&C 88:124 with 4:11; Hel. 12:5 with 4:13–16; D&C 82:3 with 4:17; D&C 56:16 (“your riches will canker your souls”) with 5:3; D&C 87:7 and `bd-sabaoth` with 5:4; D&C 121:10 with 5:11; 3 Ne. 12:33–37 with 5:12; D&C 25:12 with 5:13; D&C 42:43–52 and 46:19–20 with 5:14–15; Hel. 11:3–17 with 5:17–18; D&C 18:10–16 with 5:19–20.

**The site's own notes to read, agree with and link.** Before writing a note, run `grep -rn "James <c>:<v>" content/*/chapters`. These speak of the verse already: [[JS—H 1:11]] (1:5–6); [[Gen. 22:1]] (1:13); [[Prov. 19:27]] (1:22); [[Isa. 1:17]], [[Ex. 22:23]] and [[John 14:18]] (1:27); [[Luke 6:20]] (2:5); [[Lev. 19:18]] (2:8); [[Ps. 109:17]] (2:13); [[Rom. 4:3]] (2:15–24); [[Gen. 15:6]] and [[Gen. 22:12]] (2:21–23); [[Isa. 41:8]] (2:23); [[Josh. 2:1]] and [[Josh. 2:4]] (2:25); [[Prov. 3:34]] (4:6); [[Matt. 10:28]] (4:12); [[Eccl. 6:12]] (4:14); [[Jer. 22:13]] and [[Mark 10:19]] (5:4); [[Philip. 4:5]] (5:8); [[Mark 6:13]] (5:14); [[Acts 14:23]] (5:14–15); [[1 Kgs. 18:42]] (5:16–18); [[1 Kgs. 17:1]] (5:17); [[1 Tim. 4:16]] and [[Prov. 10:12]] (5:20). On the man: [[Gal. 1:19]], [[Gal. 2:9]], [[Acts 15:13]], [[Acts 21:18]], [[Matt. 13:55]], [[John 7:5]]. *Stand in the Gap*, a theme page of Ezekiel, uses 5:16.

**The other letters of tonight.** 1 Peter has the same thoughts in several places (James 1:2–3 with 1 Pet. 1:6–7; 4:6–10 with 1 Pet. 5:5–9; 5:20 with 1 Pet. 4:8), and its writers are at work at the same time. Explain James's verse here and link the other.

## Sources for James

Searched: `search-lds.mjs` for some eighteen of the letter's words and questions; `cited-by.mjs` and the KnoWhys on each chapter; *Scripture Helps* and its endnotes; Scripture Central's archive, *Interpreter* and BYU Studies by web search; the Bible Dictionary and Guide to the Scriptures. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page. “Opened” means the page loads and was sampled, not read through; read what you cite.

- **Where it is thin.** One KnoWhy has James as its main reference. No *New Testament Minute* chapter on James was found on Scripture Central, by search or at the addresses its other letters use. *Interpreter* has no article on the letter. Chapters 3–5 have no study of their own: read them with the letter's surveys, the commentaries, and studies of the subject.
- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `47-james`.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/hebrews-general-epistles` (`blumell-judd-pierce-hebrews`; James at [24]–[35]): the best short survey; author and date [26], readers [28], Paul [31], quarrels [33], the Sermon [34].
  - `vol-13-no-3-2012/paul-james-faith-works` (`ellison-paul-james`; James at [66]–[82]): 2:14–26.
  - `go-ye-all-world/discipleship-epistle-james` (`whitchurch-discipleship-james`†): authorship [8]–[11], date [13], double-mindedness and perfection.
  - `go-ye-all-world/if-any-you-lack-wisdom-jamess-imperative-israel` (`manscill-lack-wisdom`†): wisdom in 1:5 and 3:13–17 ([8], [14]–[18]); landless laborers [12], for 5:4. See the caution under “The readers.”
  - `sperry-symposium-classics-new-testament/body-without-spirit` (`hauglid-body-without-spirit`†): the words *faith* and *works* [12]–[17], Elder Talmage [19]–[22], and faith at work through the whole letter. The same study is in *Go Ye into All the World*; use this printing.
  - `sermon-mount-latter-day-scripture/echoes-sermon-mount` (`welch-echoes-sermon`†; James at [111]–[125]): James and the Sermon on the Mount, verse by verse. Its view that the Sermon was used in preparing converts is the author's own.
  - `vol-12-no-1-2011/jerusalem-conference-first-council-christian-church` (`judd-jerusalem-conference`; [34]–[37]): James as leader.
  - `joseph-smith-translation/jst-new-testament-epistles` (`williams-jst-epistles`).
- **Scripture Central:** KnoWhy 699, on 1:5 (`sc-knowhy-699`†); 356, trials of faith (`sc-knowhy-356`†); 750, Nephi's famine and Elijah's (`sc-knowhy-750`); 780, the title Lord of Sabaoth (`sc-knowhy-780`†). Of these only 699 was opened. S. Kent Brown, “Out of the Dust: The Ossuary of ‘James, . . . Brother of Jesus’” loads, and the inscription's date is disputed there: leave the ossuary out.
- **Talks.** `cited-by.mjs` lists about 250 citations since 1990, most in passing. These explain a verse; opened unless marked:
  - 1:5–6: `bednar-ask-in-faith`. 1:8: `christofferson-firm-steadfast-2018`. 1:20: `oaks-loving-others` [12].
  - 2:14–17: `oaks-saved-1998`, which names 2:14–17 ([14]); `bd-faith` [3] does more.
  - 3:2–10: Holland, “The Tongue of Angels” (Apr. 2007; [6]–[10]), the fullest reading of the passage. 3:2: `nelson-perfection-pending` [9].
  - 4:3: Renlund, “A Framework for Personal Revelation” (Oct. 2022; seen in the index, not opened). 4:4: Oaks, “The Plan and the Proclamation” (Oct. 2017; [6]).
  - 4:11–12: Cree-L Kofford, “Your Name Is Safe in Our Home” (Apr. 1999; [21]–[22]).
  - 5:14–15: `oaks-2010-healing`; `oaks-priesthood-blessings-1987`; `bednar-lords-will-timing`; `wickman-but-if-not`.
  - Joseph Smith's use of the letter is in *Teachings of the Prophet Joseph Smith* (the index lists passages at 5:14–17 above all): look each up in the Joseph Smith Papers before calling it his.
- **The Church's reference works:** `bd-james`, `bd-brethren-of-the-lord`, `bd-apostle`, `bd-general-epistles`†, `bd-dispersion`, `bd-faith`, `bd-prayer` ([7]–[8], for 4:3), `bd-hell`, `bd-sabaoth`, `bd-rain`, `bd-anoint`, `bd-elders`, `bd-elijah`, `bd-elias`; Bible Dictionary, “Firstfruits”; Guide to the Scriptures, “Administration to the Sick,” “Confess, Confession,” “Oath,” “Tempt, Temptation.” There is no Bible Dictionary entry at `epistle-of-james`, `temptation`, `adversity` or `oath`.
- **Greek:** `node scripts/greek.mjs james <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`. The Greek Old Testament is `lxx-rahlfs`, for 4:6.
- **Commentaries, each for what it is good at** (all load at `https://biblehub.com/commentaries/<name>/james/<c>.htm`; use several across the book, and not the same one first every time):
  - `cambridge` (`cambridge-james`†), Plumptre's: history, customs, and a fair weighing of the hard verses (3:6; 4:5; 5:6). The likeliest to be overused.
  - `ellicott` (`ellicott-james`†): plain and brief on the sense; its long arguments with Rome at 5:14–16 are not for us.
  - `egt`, the *Expositor's Greek Testament* (`egt-james`†): Jewish parallels and the synagogue behind 2:2–3. It holds 5:14 to be late ([43]); don't follow it there.
  - `vws`, Vincent's *Word Studies* (`vincent-james`†): single words, the letter's rare vocabulary and its pictures from Palestine; good at 3:1 and at 5:16 ([106], on “effectual fervent”).
  - `meyer` (`meyer-james`†) and `alford` (`alford-james`†): competing readings of a hard verse, for 2:18, 4:5 and 5:14.
  - `barnes` (`barnes-james`†): the ordinary reader's questions; the two rains (5 [57]), 2:10.
  - `bengel` (`bengel-james`†): short remarks, sometimes the best sentence on a verse.
  - Their doctrine is their own: use them for words, customs and the argument. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**
- **Not readable:** BYU Studies' chart 13-12, “The Sermon on the Mount and the Epistle of James” (no text; Welch's study has more); Mayor's commentary (not on Bible Hub); the RSC's parallel-column page of the JST of James (a PDF link only). Hauglid's “Anti-Pauline Rhetoric or a New Emphasis?” was not found online. Cite none of them.

## Theme candidates

None chosen; proposed at the end.

## Checks after a change

- `node scripts/check-kjv.mjs james`; `PREVIEW=1` build with no warnings; `check-chapter.mjs james <n>` for each chapter.
- **One batch:** 1–5 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `JAM`), `source-spread.mjs james --quiet` and `check-content.mjs james --repeats`.
- Look for these across chapters: the same `when`; the author discussed nowhere after 1:1; “perfect” and “double minded” explained once; the three passages on the rich saying three different things; 2:14–26 in agreement with Romans, Ephesians and Galatians; the First Vision linked and not retold; five `christ` sections about five different things; and nothing at 5:14–16, or anywhere else, that makes an unhealed reader's faith the reason.
