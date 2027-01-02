# Revelation brief

Book-level decisions for the Revelation of John. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`; the voice of its guides is in `PAGES.md`.

**Status (2026-12-30):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a number in brackets is `source.mjs`'s paragraph. **The author chose this book and asked for guides with it** (“Let's do the book of Revelation. Because of it's nature, I think it will need some guides to help the reader understand what's going on”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs revelation` prints what the repository shows; the history is `git log -- content/revelation`. What a script can't see: the first three guides were written, reviewed and read by Codex before the chapters (2026-12-30), so that the notes link to them from the first draft; the fourth came after the book was live (2027-01-01). All 22 chapters are written, reviewed and committed (2026-12-31). The author approved the picture (2026-12-31). The book went live on 2026-12-31 (author: “Put it live”).

## The guides

Four, in `content/revelation/guides/`. They belong to the book and not to the volume, because their content is true of this book only (`PAGES.md`, “How a guide is written”).

| File | Title | What it holds | Section ids the chapters link to |
|---|---|---|---|
| `01-reading-revelation` | Reading Revelation | What kind of book this is and who wrote it, to whom; how a vision in symbols speaks; its numbers; what the Restoration explains (D&C 77, the JST, 1 Nephi 14); what is not explained | `kind-of-book`, `symbols`, `explained`, `numbers`, `restoration`, `not-explained` |
| `02-the-visions-in-order` | The Visions in Order | The whole book as one walk: what comes after what, where the story pauses, where it goes back, and which parts D&C 77 dates; ends with a table | `the-whole`, `seals`, `trumpets`, `pause`, `vials`, `babylon-and-the-king`, `new-jerusalem`, `table` |
| `03-the-seven-churches` | The Seven Churches and Rome | Patmos and the seven cities, with a map; meat offered to idols, the worship of the emperors, Nero and Domitian: the pressure the first readers were under | `map`, `patmos`, `the-cities`, `idols`, `emperor`, `persecution`, `when` |
| `04-the-pictures-john-saw` | The Pictures John Saw | What each picture is and who explained it (the book, D&C 77, the JST, the Old Testament, a scholar, or nobody), grouped by whose the pictures are; each links to the essay that goes further | `using`, `christ`, `heaven`, `his-people`, `enemy`, `judgments`, `city` |

**A chapter answers its own verse and links; it does not retell a guide.** A note whose question is “what does seven mean?” or “where are we in the vision?” answers in a sentence and links to the section: `[Reading Revelation](/revelation/guides/reading-revelation/#numbers)`.

**Held, not planned:** a guide to where John's images come from in the Old Testament. Each chapter says it at the verse and links to the site's note there. It is written only if the notes are seen to repeat themselves.

**The guide to the symbols (2027-01-01).** This brief had refused a glossary, because a list of meanings teaches a reader to decode this book rather than to read it. The author then asked for one: “It is a complicated book that readers (ahem, me) need help with. Particularly with the symbolism. Can we write a guide that will help them. The guide can help make connections with the theme too.” *The Pictures John Saw* keeps the old concern in its shape: the pictures are grouped as Christ's, His people's and the enemy's, and every entry says who gave the meaning or that nobody has. The Old Testament decision of 2026-10-23 is untouched.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” A reader of Revelation is lost in three ways: not knowing where in the vision they are, not knowing what an image is, and not seeing what it has to do with Jesus Christ or with them. A chapter answers all three, in that order of urgency.

- **`setting` says where we are:** what John has just been shown and what is about to open. One or two sentences, then the world outside the chapter if it needs any. This is the one book where the setting's main work is to place the reader in the vision.
- **For each image, in this order:** what John says he sees; what the text itself says it is, if it says; what the Restoration says; where the Old Testament had it first; then what is not known. Say plainly which of these is speaking. A reading of a scholar's is given as possible (“may,” “perhaps”), never as the meaning.
- **Say what the image is *for*.** Not only that horns mean power, but why the Lamb has more of them than the dragon (`draper-understanding-images` [25]).
- **Then stop.** The Prophet: “Never meddle with the visions of beasts and subjects you do not understand” (`wjs-1843-04-08` [7]), and God “always holds himself responsible to give revelations of his visions & if he does it not, we are not responsible” ([21]). A note may say “this is not explained,” and does so without apology.
- **The theme can be had without the details.** `bd-revelation-of-john` [1]–[2]: the message is the victory of God over the devil “through Jesus Christ,” and “the theme can be perceived even if the details are not completely identified.” Never let the machinery push that off the page.

Questions a reader will ask (a start, not a limit): *Is this already past, or still to come? Is any of it literal? Who are the four beasts, the elders, the 144,000, the two witnesses, the woman, the child? What is the mark of the beast, and could I take it by accident? What is Babylon? Why is the gentle Savior of the Gospels covered in blood? What happens to me? Why so much destruction from a God of love? When?*

**Christ is on nearly every page, and the notes should let the reader see Him:** among the candlesticks (1), knowing each church's works (2–3), knocking (3:20), the slain Lamb (5), the Shepherd who is a Lamb (7:17), the child's kingdom (12), the King (19), the light of the city (21). `christ` takes the chapter's own sight of Him and says it once. In chapters of plagues (8, 9, 16) it says honestly what the chapter shows, His patience and His justice among them, without inventing a likeness.

**Fear.** Many come to this book frightened, or have been frightened with it. It was written to people in danger, to steady them: seven times it says “Blessed.” Don't write to alarm, and don't hide what it warns of.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `revchurches` | 1–3 | The Lord among the Churches |
| `revseals` | 4–11 | The Lamb and the Sealed Book |
| `revdragon` | 12–16 | The Dragon and the Beasts |
| `revking` | 17–20 | The Coming of the King |
| `revcity` | 21–22 | The New Jerusalem |

The Bible Dictionary divides the book in two: 1–3, “things at the time the Revelation was given,” and 4–22, “things yet future for John” ([3]–[4]). The first division keeps that line; the others are the site's own.

The Context link of chapters 1–3 opens *The Seven Churches and Rome* and its map; of 4–22, *The Visions in Order* (`content/volumes/new-testament/periods.yaml`).

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The place named here explains the thing; every other chapter says it in a clause and links to the verse or to the guide.

| Thing | Place |
|---|---|
| Who John was, Patmos | 1:1, 1:9 |
| “Kings and priests unto God” | 1:6 (5:10; 20:6 link back) |
| Alpha and Omega; “which is, and which was, and which is to come” | 1:8 |
| The Lord's day | 1:10 |
| The Son of man among the candlesticks; the sword from His mouth | 1:12–16 (19:15 has the sword at His coming) |
| The keys of hell and of death | 1:18 |
| The “angels” of the churches | 1:20, with the JST |
| “To him that overcometh” | 2:7 (every later promise links back); how it is done, 12:11 |
| The second death | 2:11; 20:14 |
| The Nicolaitans, Balaam, meat offered to idols | 2:6, 14–15; the guide |
| The hidden manna, the white stone, the new name | 2:17 |
| “Jezebel” | 2:20 |
| Ruling with a rod of iron | 2:27, with the JST (12:5; 19:15 link back) |
| The book of life | 3:5 (13:8; 20:12 link back) |
| The key of David | 3:7; [[Isa. 22:22]] |
| Lukewarm | 3:15–16 |
| The throne, the sea of glass, the elders, the four beasts | 4:2–8 |
| The sealed book | 5:1 |
| The Lion who is a Lamb | 5:5–6, with the JST (7:17; 13:8; 14:1 link back) |
| The seals as thousands of years | 6:1; the guide |
| The four horses | 6:2–8; [[Zech. 6:1]] |
| “How long, O Lord?” | 6:9–11 |
| The sun darkened, the stars falling | 6:12–14; [[Joel 2:31]] |
| The seal in the forehead | 7:3 (9:4; 14:1; 22:4 link back; 13:16 is its counterfeit) |
| The 144,000 | 7:4–8 (14:1–5 links back) |
| The multitude in white | 7:9–17 |
| Silence in heaven | 8:1 |
| The trumpets, and the plagues of Egypt behind them | 8:6–7; [[Ex. 7:17]] (16 links back) |
| The locusts; Abaddon and Apollyon | 9:3–11; [[Joel 2:2]] |
| The little book | 10:8–11; [[Ezek. 3:3]] |
| Forty-two months, 1,260 days, three and a half | 11:2–3 and the guide (12:6, 14; 13:5 link back) |
| The two witnesses | 11:3–12; [[Zech. 4:14]] |
| The woman, the child, the dragon | 12:1–6, with the JST |
| The War in Heaven; “the accuser” | 12:7–11 |
| The beast from the sea | 13:1–8; [[Dan. 7:3]] (17:3, 8–13 link back) |
| The mark and the number | 13:16–18 |
| The angel with the everlasting gospel | 14:6–7 |
| Babylon fallen | 14:8 announces it; 17–18 explain it; [[Jer. 51:7]], [[Isa. 21:9]] |
| The harvest and the winepress | 14:14–20; [[Isa. 63:3]], [[Joel 3:13]] |
| The song of Moses and the Lamb | 15:3; [[Ex. 15:1]] |
| Armageddon | 16:16 |
| Babylon the woman; the seven heads and ten horns | 17:1–18 |
| “Come out of her, my people” | 18:4 |
| The marriage supper of the Lamb | 19:7–9 |
| “The testimony of Jesus is the spirit of prophecy” | 19:10 |
| The rider and His red robe | 19:11–16; [[Isa. 63:2]] |
| The Millennium; the first resurrection | 20:1–6 |
| Gog and Magog | 20:8; [[Ezek. 38:2]] |
| The books and the judgment | 20:11–15 |
| New heaven and new earth; New Jerusalem | 21:1–2; 21:10–27; [[Isa. 65:17]], [[Ezek. 48:35]] |
| Tears wiped away | 21:4 (7:17 points forward) |
| The river and the tree of life | 22:1–2; [[Ezek. 47:1]] |
| Adding to this book | 22:18–19 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **The writer is John, one of the Twelve.** Settled for this site by [[1 Ne. 14:18–27]]; Ether 4:16; D&C 77 and 7. `bd-revelation-of-john` [17]. Said once, at 1:1. That many scholars doubt it is a sentence in the guide at most.
- **When.** “The exact date is not known” (`bd-revelation-of-john` [17]). Two dates are proposed: the 60s under Nero, and about A.D. 90–96 under Domitian (Irenaeus, `irenaeus-against-heresies`). `kirby-revelation` [27] has “probably late in the reign of Domitian (AD 81–96).” **Proposed:** every chapter carries the same `when`: “Written on Patmos or soon after, probably in the A.D. 90s; some put it in the 60s.” The guide weighs it; no chapter does. Don't build a reading on one date.
- **What the first readers were suffering.** Say what the text says (1:9; 2:9–13; 6:9). How widely Domitian persecuted Christians is disputed: a claim about it needs a source and its caution.
- **The seven seals are the seven thousand years of the earth's temporal existence** (D&C 77:6–7; the Church's helps say the same). Give it as revealed. **Reckon no dates from it**, don't say where in the sixth or seventh seal we are, and don't open the age of the earth.
- **Which chapters D&C 77 places:** 7 in the sixth seal (77:10); 8–9 “after the opening of the seventh seal, before the coming of Christ” (77:12–13). Nothing after chapter 11 is dated by it. Say so rather than extend the scheme.
- **The order of the telling is not always the order of the events.** Chapter 12 goes back to the War in Heaven; 14:8 announces what 18 tells. A chapter that steps back says so in its setting and links to the guide.
- **No event, person, nation, church or technology of our own time or of later history is named as the fulfilment of an image,** except where scripture or a prophet speaking for the Church has done it (the angel of 14:6; the Restoration). Not as an example, and not to deny it at length. This holds for the locusts, the beasts, the mark, the number, the kings of the east and Armageddon.
- **Babylon is Rome to John's first readers and more than Rome.** 17:9 and 17:18 point to the city; `kirby-revelation` [20]: such symbols “can usually be identified with something in John's first-century world but that does not exhaust their meaning.” With 1 Nephi 13–14, D&C 29:21 and 88:94 it is every power and order that fights the Lamb. **It is never a particular church,** and the site says so once, at 17:5.
- **Women as images.** The mother (12), the harlot (17), the bride (19; 21). Say that cities and peoples are pictured as women in the prophets ([[Isa. 1:21]], [[Hosea 2:2]]) and let nothing read as said of women. At 14:4, the same care: the men “not defiled with women” are an image of faithfulness to the Lamb.
- **Violence.** Describe, don't dwell. `kirby-revelation` [9]–[13] is the fairest treatment found: the Lamb conquers by His witness and His death, the sword is in His mouth, the Saints never fight. It is one scholar's reading; the Second Coming is a real judgment (D&C 133:46–51), and the note says both.
- **The Father and the Son.** “He that sat on the throne” (4–5) is the Father, and the Lamb comes to Him (5:7). Chapters 1 and 22 have the Son as Alpha and Omega. Where the speaker is uncertain (21:5–7), say so.
- **The temple** is on most pages: candlesticks, incense, altar, ark, white robes, a new name, a pillar in the temple. Say what scripture and the prophets have said in public. Describe no modern ordinance and hint at none.
- **The Old Testament** is John's language, though he never quotes it by name. When an image comes from there, name the place in a sentence and link to the site's note. Before writing a note run `grep -rn "Rev\. <c>" content/*/chapters`: the site has already said much, at [[Dan. 7:9]], [[Ezek. 1:10]], [[Isa. 6:3]], [[Isa. 63:3]], [[Jer. 51:7]], [[Zech. 4:2]] and others. Agree with it, and don't write it again.
- **“Beast” is two Greek words.** The four before the throne are *zōon*, a living creature; the ones that make war are *thērion*, a wild beast. Said once, at 4:6, and at 13:1 in a clause.
- **Greek** only where it pays off: *zōon* and *thērion*; *stephanos* and *diadēma* (12:1, 3; 19:12); *pantokratōr* (1:8); *charagma* (13:16). Key for the text `greek-nt`; for the lexicon `thayer`.
- **Spelling.** Nicolaitans; Pergamos and Smyrna as the King James Version has them. References `[[Rev. 5:6]]`.
- **Long chapters: save in pieces** (1, 2, 3, 12, 14, 18, 19, 20, 21). Every writer saves the chapter as a small skeleton first, then adds two or three notes at a time by Edit.

## The Joseph Smith Translation

The Church's edition has it at 1:1–8; 1:20; 2:1, 22, 26–27; 4:4–6; 5:6; 6:1, 14; 9:1; 12:1–17; 13:1; 19:15, 18, 21; 20:6, among others; `footnotes.mjs revelation <n>` lists each chapter's. Appendix pages exist for 1, 2, 5, 12 and 19 (`…/study/scriptures/jst/jst-rev/<n>`): keys `jst-rev-12` (in `sources.yaml`), and `jst-rev-1`, `jst-rev-2`, `jst-rev-5`, `jst-rev-19`†. `lund-jst-revelation` discusses most of them. These answer a reader's question:

- **1:4, 20.** The seven spirits and the seven angels are the seven “servants” over the churches.
- **1:7.** He comes “with ten thousands of his saints.”
- **2:26–27.** The rod of iron is the word of God, and the nations are clay “in the hands of a potter,” governed “by faith, with equity and justice.”
- **5:6.** Twelve horns and twelve eyes, “which are the twelve servants of God, sent forth into all the earth.”
- **9:1.** The key of the pit is given to the angel.
- **12.** The verses are reordered; the woman is “the church of God,” who “brought forth the kingdom of our God and his Christ”; the 1,260 days are years.
- **13:1.** The beast is “in the likeness of the kingdoms of the earth.”
- **19:15, 21.** The sword is the word of God.

## Contested and sensitive questions

- **4:6–8, the four beasts.** D&C 77:2–4: both figurative of heaven's happiness and four individual beasts. `wjs-1843-04-08` has the Prophet's own humor and candor on them. Beasts are redeemed (5:13; D&C 77:2–3). Don't bring in the four evangelists.
- **4:4, the elders.** D&C 77:5.
- **6:1–8, the horsemen.** The first rider is not named in scripture. Elder McConkie, and after him Draper and Rhodes, take the first seal as the days of Enoch, and the others as Noah, Abraham, and the warring empires; the Church's helps give these as “possible interpretations.” Many others take the white horse for Christ or for conquest. **Proposed:** give D&C 77:7 as revealed, the Enoch reading as a possible one with its source, and leave it there.
- **The seals and the Prophet's sermon.** In 1843 he said the things John saw had no allusion to the days of Adam, Enoch or Abraham, “only as far as is plainly represented by John and clearly set forth” (`wjs-1843-04-08` [5]). Beside D&C 77:7 a careful reader will see a strain. One sentence at 6:1: the seals touch the past briefly and the weight of the book is on what was still to come (`mcconkie-understanding-revelation` [37]).
- **7:4–8, the 144,000.** D&C 77:11: high priests ordained out of every nation, to bring as many as will come to the church of the Firstborn. **It is not the number of the saved:** 7:9 follows at once with a multitude no man could number. Whether the number is literal is not revealed (`draper-understanding-images` [13] thinks not; `lund-jst-revelation` [78] thinks it more than a symbol): say that both have been held.
- **9, the locusts and the horsemen.** Not explained. Joel's locusts stand behind them. No guesses at armies or machines.
- **10, the little book.** D&C 77:14. John's own mission; D&C 7 and [[John 21:22]] for his tarrying. Where he is or what he has done since is not said beyond what a source read says.
- **11:1–13, the two witnesses.** D&C 77:15: “two prophets that are to be raised up to the Jewish nation in the last days.” **Proposed:** give that, and not the opinion that they will be Apostles or members of the First Presidency (`lund-jst-revelation` [82], reporting Elder McConkie). Nothing about the present politics of Jerusalem, and nothing that could be read as contempt for the Jews. 11:8: the city where the Lord was crucified is called Sodom and Egypt for what was done there, as Isaiah called it ([[Isa. 1:10]]).
- **2:9; 3:9, “the synagogue of Satan.”** Of particular opponents in two cities who said they were Jews “and are not.” Say plainly that it is no word about the Jewish people, and that the writer was a Jew himself.
- **12, the child.** The King James text sounds like Christ (12:5 with Ps. 2:9), and most readers outside the Church take it so. The JST says the kingdom of God and His Christ. Give the JST as the site's reading and say why a reader thinks of the Savior: it is His kingdom, and He rules with that rod (19:15). `bd-revelation-of-john` [12] has “the political kingdom of God growing out of the Church.”
- **12:7–11, the War in Heaven.** Moses 4:1–4; D&C 29:36–38; 76:25–29; Abr. 3:27–28. A war of ideas (Russell M. Nelson, “The Canker of Contention,” Apr. 1989). “The accuser”: Dale G. Renlund, “Choose You This Day” (Oct. 2018). Say nothing of any people's conduct in the premortal life beyond that all who are born chose the Father's plan; the old speculations about race are false and are not mentioned here.
- **13:1, the beast.** The JST and the Church's heading (“degenerate earthly kingdoms controlled by Satan”) are followed. The 1843 sermon speaks of “an actual beast” in heaven that will have power ([8]); it is one report of a sermon that also told the elders to let the subject alone. **Proposed:** not raised in the chapter.
- **13:16–18, the mark and the number.** It is about worship (13:12, 15) and stands against God's seal in the forehead (7:3; 14:1): no one takes it by accident. *666:* ancient letters served as numbers; “Nero Caesar” in Hebrew letters gives 666, and some manuscripts have 616 (`sc-knowhy-666`); others see a number that falls short of seven each time (`draper-understanding-images` [39]–[40]). Give both as possible.
- **14:6, the angel.** Church leaders have most often identified him as Moroni; D&C 133:36 speaks of the angel as having come; D&C 27:5 and 128:20–21, and `bd-revelation-of-john` [13]: “may be representative of all the angels involved in the Restoration.” Give both. `sc-knowhy-703`; Gordon B. Hinckley and Russell M. Nelson by `cited-by.mjs revelation 14:6`.
- **14:9–11; 20:10, torment “for ever and ever.”** D&C 19:4–12: endless punishment is God's punishment, and does not mean it has no end. D&C 76:44–48 for the sons of perdition. Name no one's fate.
- **14:13.** “Blessed are the dead which die in the Lord.” Write it for someone who is grieving.
- **16:16, Armageddon.** The word, the place (Megiddo) and what the text says happens: the kings gather, and God speaks. [[Zech. 14:2]]; [[Ezek. 38:2]]. No forecast.
- **17, the kings and the horns.** “Five are fallen, and one is” (17:10): attempts to count the emperors differ, and the note says so in a sentence rather than give a list. Verse 14 is what the chapter is for.
- **19:13, the vesture dipped in blood.** Both senses, and both have a source: the winepress (D&C 133:48–51; [[Isa. 63:3]]) and His own blood (Neal A. Maxwell, “Overcome … Even as I Also Overcame,” Apr. 1987).
- **20, the Millennium.** 1 Ne. 22:26 with D&C 43:30–31; 45:55; 101:26–31; 88:96–116 (which tells the order of the resurrections and the last battle). JST 20:6.
- **20:12.** “The dead, small and great.” D&C 128:6–8 explains the books. Dallin H. Oaks, “The Challenge to Become” (Oct. 2000), and “Cleansed by Repentance” (Apr. 2019).
- **21:8; 22:15.** The lists of those outside. D&C 76:98–106 says who they are and that they too are heirs of a glory after they have suffered. Say that repentance is offered to every one of them (22:17).
- **21:2, the New Jerusalem.** Ether 13:2–12; Moses 7:62–64; D&C 84:2–5; the tenth article of faith; two cities and a renewed one (`sc-knowhy-247`). Keep the site's reading at [[Isa. 2:3]] and [[Isa. 60:14]].
- **22:18–19.** Of this book, not of the Bible: it was not yet bound with the others; [[Deut. 4:2]] says the same of Moses' law. `sc-knowhy-704`; Jeffrey R. Holland, “My Words … Never Cease” (Apr. 2008).
- **“Shortly,” “at hand,” “quickly” (1:1, 3; 22:20).** Two thousand years on, a reader asks. JST 1:3 has “the time of the coming of the Lord draweth nigh.” [[2 Pet. 3:8]]. Say it once, at 1:3.

## Restoration connections

Use each where the verse really meets it. 1 Ne. 14:18–27 with 1:1; D&C 110:2–4 with 1:13–17; D&C 76:50–70 with 2–3 and 20:6; D&C 130:6–11 with 2:17 and 4:6; D&C 88:3–5 and 1 Ne. 8 and 11 with 2:7 and 22:2; 3 Ne. 27:19 and Alma 5:21 with 7:14; D&C 77 with 4–11; D&C 88:87–116 with 6, 8–11 and 20; D&C 45:39–53 and 133:36–56 with 6, 14 and 19; D&C 29:9–21 with 8–9 and 16; D&C 121:1–6 with 6:10; D&C 135:7 with 6:9; Moses 4:1–4 and D&C 76:25–29 with 12; D&C 86:1–7 with 12 and 14:14–20; 1 Ne. 13–14 with 17–18; D&C 133:5–14 with 18:4; D&C 65 and 58:8–11 with 19:7–9; Moses 7:62–65 and Ether 13 with 21; D&C 130:9 and 88:17–26 with 21:1; D&C 20:35 with 22:18.

## Sources for Revelation

Searched 2026-12-30: `search-lds.mjs` for fourteen of the book's subjects; the KnoWhys and `cited-by.mjs` for every chapter; the Church's headings, footnotes and *Scripture Helps*; the web for *Interpreter* (nothing on Revelation found) and for Scripture Central's archive. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page. Search `content/sources.yaml` for a work, by its address, before proposing it.

This book is unusually well served by Latter-day Saint scholarship, but much of it is by one author. **Richard D. Draper wrote or shared in the commentary, the articles and most of what the Church's helps cite. Don't lean on him throughout:** take the question first to scripture and D&C 77, then to whoever answers it best.

- **Finders, never cited:** *Scripture Helps: New Testament*, `50-revelation-1-5`, `51-revelation-6-14`, `52-revelation-15-22`; the Student Manual, chapters 53–56.
- **RSC studies, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/book-revelation` (`kirby-revelation`; D. Jill Kirby, “The Book of Revelation: Following the Lamb,” 2019): the best short survey, on symbols, violence, the seven churches ([34]–[36]) and Babylon ([37] on).
  - `vol-22-no-2-2021/section-77-book-revelation-scholarship` (`frederick-section-77`): each answer of D&C 77 set beside six commentaries. The place to see what others make of 4–11.
  - `thou-art-christ-son-living-god/paradoxical-lamb-christology-johns-apocalypse` (`frederick-paradoxical-lamb`, in `sources.yaml`): 5; 19.
  - `joseph-smith-translation/insights-jst-book-revelation` (`lund-jst-revelation`).
  - `shedding-light-new-testament/understanding-images-symbols-book-revelation` (`draper-understanding-images`).
  - `vol-14-no-1-2013/teaching-book-revelation-five-considerations` (`draper-five-considerations`).
  - `sperry-symposium-classics-new-testament/apocalyptic-witness-messiah` (`draper-apocalyptic`, in `sources.yaml`): 1; 5; 19.
  - `jesus-christ-son-god-savior/message-behind-passive-voice-book-revelation` (`passive-voice-revelation`): who “gives” power in the visions.
  - `go-ye-all-world/apocalyptic-imagination-new-testament` (`apocalyptic-imagination`).
  - `new-testament-history-culture-society/christianity-second-century` (`drake-christianity-second-century`) and `…/understanding-physical-metaphysical-geography-new-testament` (`pierce-nt-geography`, in `sources.yaml`): Rome, the emperors' cult, Asia.
- **BYU Studies:** `byustudies.byu.edu/article/its-not-the-end-of-the-world-its-just-the-apocalypse-the-book-of-revelation-in-the-book-of-mormon` (`revelation-in-book-of-mormon`†): John's language in the Book of Mormon.
- **Scripture Central:** KnoWhys 702 (the letters and the temple; `sc-knowhy-702`), 666 (`sc-knowhy-666`), 703 (`sc-knowhy-703`), 704 (`sc-knowhy-704`), 541 (the sealed book; `sc-knowhy-541`), 784 (`sc-knowhy-784`), 247, 645, 734. `knowhys.mjs revelation <n>` for a chapter's own.
- **Joseph Smith on Revelation:** 8 April 1843 (`wjs-1843-04-08`, `rsc.byu.edu/words-joseph-smith/8-april-1843-saturday-morning`; the Joseph Smith Papers has the reports, each on several pages); 12 May 1844 (`wjs-1844-05-12`). A passage in *Teachings of the Prophet Joseph Smith* is looked up in the Joseph Smith Papers before it is called his.
- **Bruce R. McConkie, “Understanding the Book of Revelation,”** *Ensign*, Sept. 1975 (`mcconkie-understanding-revelation`).
- **The Church's reference works:** `bd-revelation-of-john`; Bible Dictionary, “John,” “Antichrist,” “Babylon,” “Patmos,” “Ephesus,” “Thyatira” and “Laodicea” (it has no entry for the other four cities); Guide to the Scriptures, “Apocalypse,” “Devil,” `gs-millennium`; Gospel Topics, “War in Heaven,” “Second Coming,” “Millennium.” Check the heading: a missing entry still returns a page.
- **Commentaries, each for what it is good at** (all load; use several across the book, and not the same one first every time). In `sources.yaml` each is one key, and the chapter's own page goes in the ledger row's URL:
  - Draper and Rhodes (`draper-rhodes-revelation`, `"verseByVerse": true`; *New Testament Minute: Revelation*, ed. Taylor Halverson, Scripture Central, 2023): `scripturecentral.org/archive/books/book-chapter/revelation-15` is chapters **1–5**, `…/revelation-614` is 6–14, `…/revelation-15-22` is 15–22. The outline gives each passage's paragraphs. Their full volume (BYU Studies, 2016) is not readable here: don't cite it.
  - W. M. Ramsay, *The Letters to the Seven Churches of Asia* (1904; `ramsay-seven-churches`), whole at `https://www.ccel.org/ccel/r/ramsay/letters.xml` (long: use `--find`): the cities of 2–3. Old, and fond of finding a city's history in every phrase: use it for the cities, and call his links between a city and its letter possible.
  - On Bible Hub, `biblehub.com/commentaries/<name>/revelation/<c>.htm`: `cambridge` (`cambridge-revelation`), `ellicott` (`ellicott-revelation`, in `sources.yaml`), `egt` (`egt-revelation`; the Greek and the Jewish background), `vws` (`vincent-revelation`; single words), `alford` (`alford-revelation`; competing readings weighed), `barnes` (`barnes-revelation`). **Several of these find the popes, the Saracens or the French Revolution in the visions.** Use them for words, places and the Old Testament, never for a fulfilment.
- **Talks.** `cited-by.mjs revelation <n>`. A talk is cited where it explains the verse or settles what it teaches. Likeliest: 3:12, 21: Neil L. Andersen, “Overcoming the World” (Apr. 2017); 3:15–16; 19:10: D. Todd Christofferson, “The Testimony of Jesus” (Apr. 2024); 5: Gerrit W. Gong, “Good Shepherd, Lamb of God” (Apr. 2019); 7:9–17: Ronald A. Rasband, “Hosanna to the Most High God” (Apr. 2023), Neil L. Andersen, “Wounded” (Oct. 2018); 12:10: the Renlund talk above; 13:8: Jeffrey R. Holland, “Behold the Lamb of God” (Apr. 2019); 17:14; 19:16: Russell M. Nelson, “The Lord Jesus Christ Will Come Again” (Oct. 2024); 21:4: Evan A. Schmutz, “God Shall Wipe Away All Tears” (Oct. 2016). None since 1995 cites chapters 8–11, 15 or 16: that is no gap to fill.
- **Didn't load:** `rsc.byu.edu/new-testament-insights/overcoming-world`; BYU Studies' *Come, Follow Me* pages by the addresses tried; the Appendix JST pages for 4, 6, 13 and 20 (their changes are in the footnotes).

## Theme candidates

The author chose nine on 2026-12-31 (“I like all 9 of them”): seven that explain a known insight and two new connections. `THEME-CANDIDATES.md` has them, with which page tells each scene they share. All nine are written, reviewed and linked from the notes, and are unread by the author.

## Checks after a change

- `node scripts/check-kjv.mjs revelation`; `PREVIEW=1` build with no warnings; `check-chapter.mjs revelation <n>` for each chapter; `check-page.mjs revelation <file>` for each guide.
- **Two batches:** 1–11, then 12–22 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `REV`), `source-spread.mjs revelation --quiet` and `check-content.mjs revelation --repeats`.
- Look for these across chapters: the same `when`; no modern fulfilment named; the seals, the 144,000, three and a half, the beast and Babylon each explained once and in agreement; the guides linked, not retold; no church named; no contempt for the Jews; Draper not behind every note.
