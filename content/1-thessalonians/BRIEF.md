# 1 Thessalonians brief

Book-level decisions for the First Epistle to the Thessalonians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. `content/2-thessalonians/BRIEF.md` is its companion: the two letters return to the same subjects, and the table below says which letter explains what.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“1–2 Thessalonians”), with the second letter to follow it. Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 1-thessalonians` prints what the repository shows; the history is `git log -- content/1-thessalonians`. What a script can't see:

- **The text.** `data/kjv/1-thessalonians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ, after two spellings were added to `fetch-kjv.mjs`).
- **All 5 chapters are written and reviewed** (2026-12-29), in one batch with nothing left open.
- **No theme page** (author, 2026-12-29: “Leave it out”). The one shown was “He Comes Himself” (Paul hindered and sending Timothy, 2:17–3:6, beside “the Lord himself shall descend,” 4:16, and 5:10).
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Paul writes to people he taught for a few weeks and was forced to leave. They are new, most of them were lately worshipping idols (1:9), their neighbors are hurting them (2:14), and some of their friends have died (4:13). Most of the letter is affection and thanks, and a reader may pass over it as mere courtesy. A reader's questions (a start, not a limit):

- *Why does he say so much about how he behaved?* Chapters 2–3 defend something. Say what the text shows; we do not have the accusation.
- *What does this word mean?* Election, ensamples, “in much contention,” “allowed of God,” “his vessel,” concupiscence, *prevent*, “study to be quiet,” feebleminded, prophesyings, “appearance of evil.”
- *What will happen when Jesus comes, and what happens to those who have died?* 4:13–5:11, the heart of the letter. Paul wrote it so that they would “comfort one another with these words” (4:18): keep it a comfort, not a timetable.
- *How is this about Christ?* He is awaited in every chapter (1:10; 2:19; 3:13; 4:15–17; 5:23). `christ` should not say the same thing five times: take each chapter's own words.
- *What does this have to do with me?* 1:5–8; 2:7–8; 3:12–13; 4:9–12; 5:14–22.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). Few Latter-day Saint studies treat this letter alone, and most of those treat 4:13–5:6. Chapters 1–3 will rest on Acts 16–18, the letter itself, Restoration scripture and the prophets. **The Draper and Rhodes chapters on Scripture Central are a verse-by-verse commentary**: they will answer almost any question here in one call, and for that reason they are opened last, with the rest of that class. If nothing else answers a question and no reader would stop to ask it, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `thesmemory` | 1–3 | Standing Fast in the Lord |
| `theswaiting` | 4–5 | Until the Lord Comes |

Chapter 3 ends with a prayer, and 4:1 opens with “Furthermore then we beseech you.”

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| The founding of the church, the mob, the flight | [[Acts 17:1]]–10 has the notes; 1 (`setting`) in two sentences |
| Silvanus (Silas) and Timothy as fellow writers | 1:1 (with the JST) |
| Faith, love and hope together | 1:3 (5:8 links back); [[1 Cor. 13:13]] |
| “Your election of God” | 1:4; [[Rom. 9:11]], [[Eph. 1:4]] |
| The gospel “in power, and in the Holy Ghost” | 1:5 |
| Followers and ensamples; affliction with joy | 1:6–7 |
| Turning “to God from idols” | 1:9 |
| “The wrath to come” | 1:10 (5:9 links back) |
| Paul's boldness after Philippi; “much contention” | 2:2; [[Acts 16:22]] |
| Nurse and father | 2:7–8, 11 |
| Working night and day | 2:9; [[1 Cor. 9:12]], [[Acts 18:3]]; 2 Thes. 3 links here |
| The word of God, not of men | 2:13 |
| “The Jews: who both killed the Lord Jesus” | 2:14–16 |
| “Satan hindered us” | 2:18 |
| “Crown of rejoicing”; the word *coming* (*parousia*) | 2:19 (4:15 and 2 Thes. 2:1 link back) |
| Timothy's errand | 3:1–6; [[Acts 17:14]] has the route |
| “We are appointed thereunto”: affliction expected | 3:3–4 |
| “That which is lacking in your faith” | 3:10 |
| The coming “with all his saints” | 3:13 (4:14 links back) |
| Sanctification and chastity | 4:3–8 |
| “Taught of God to love one another” | 4:9 |
| Quiet work | 4:11–12; [[2 Thes. 3:10]] has the full note on idleness |
| Those who are asleep; sorrow and hope | 4:13–14 |
| “We which are alive”: did Paul expect to live to see it? | 4:15 (with the JST); [[1 Cor. 15:51]], [[Rom. 13:11]] agree |
| Shout, archangel, trump; the dead rise first; caught up | 4:16–17 |
| The day of the Lord; the thief | 5:2; [[Matt. 24:43]] |
| Travail; children of light | 5:3–5 |
| Armor | 5:8, in brief; [[Eph. 6:11]] |
| Leaders in the Church; the unruly, the feebleminded, the weak | 5:12–14 |
| “Pray without ceasing”; “in every thing give thanks” | 5:17, 18 |
| “Quench not the Spirit”; prophesyings; “prove all things” | 5:19–21; [[1 Cor. 14:29]] |
| “Appearance of evil” | 5:22 |
| “Spirit and soul and body” | 5:23 |
| The holy kiss | 5:26, in a sentence; [[1 Cor. 16:20]] has the note |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** From Corinth on the second mission: `bd-pauline-epistles` [8], “These epistles were written from Corinth during Paul's first visit to Europe,” on Timothy's return (3:6; [[Acts 18:5]]). Judd heads both letters “ca. AD 50–52” (`judd-epistles-paul` [20]) but calls the first “possibly written from Athens” ([22]); his own note [115] says that the note printed after the letter in the King James Version, which names Athens, was added by later scribes and doesn't take account of Acts 18:1–5. **Proposed:** every chapter carries the same `when`: “Written from Corinth on the second mission, about A.D. 50–52,” which is what the guide has.
- **The earliest letter.** `huntsman-pauls-letters` [12]: the two “are generally considered to be the earliest of his preserved writings.” Galatians may be earlier. Say it once, in chapter 1, with that caution.
- **How long Paul was there.** [[Acts 17:2]] has the site's note (three Sabbaths, perhaps longer). Don't reopen it.
- **Who they were.** Mostly Gentiles (1:9; `judd-epistles-paul` [23]), with some Jews and God-fearing Greeks (Acts 17:4).
- **Spelling of the reference.** `[[1 Thes. 4:14]]`, as the Church's edition has it.
- **The Joseph Smith Translation** changes 1:1, 4:15, 4:17 and 5:26 (footnotes) and other verses the edition doesn't print. `footnotes.mjs` for the chapter gives them. At 4:15 and 17 it turns “we which are alive” into “they who are alive.”
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **Long chapters: save in pieces.** The writers of 4 and 5 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit.

## Contested and sensitive questions

- **2:14–16, “the Jews: who both killed the Lord Jesus.”** The most sensitive verses in the letter, and they have been used against Jews. The convention is Acts' (`content/acts/BRIEF.md`, “‘The Jews,’ the Pharisees, the council”): name the group the verse names, and never let a note's wording pass from a group in a scene to a people in every age. Paul was a Jew, and so were Jesus, Silas and the churches in Judæa he is praising here; he is speaking of particular opponents, who had driven him out (Acts 17:5, 13), and in the same sentence says that the Thessalonians' own countrymen, Gentiles, have done the same. [[Rom. 9:1]]–5 and [[Rom. 11:1]], 26–29 say what he felt and hoped for his people. The Church's teaching: no people is to be blamed for the death of Jesus (find the statement in Gospel Topics or a talk; 2 Ne. 29:4–5; 3 Ne. 29:8). Say it plainly, in the note, with no hedge.
- **2:16, “the wrath is come upon them to the uttermost.”** What Paul means isn't known. Don't name an event, and don't read it as a verdict on a people.
- **4:3–8, chastity.** Brief, plain and without embarrassment. *Vessel* (4:4) is one's own body or, less likely, a wife: say both, prefer the first and say why. Elder Bednar, “We Believe in Being Chaste” (Apr. 2013). 4:6 is about wronging another person by it. Nothing here blames a person who has been wronged.
- **4:13, sorrow.** Paul doesn't forbid grief. He says it is not to be like the grief of people “which have no hope.” D&C 42:45–46; [[John 11:35]]; Mosiah 18:9.
- **4:14–17, the dead and the living.** What the Thessalonians feared, as far as the text shows it. D&C 88:95–98; 45:44–46; 76:63; 101:31; 133:56. `anderson-paul-witness-gospels` [44]–[46] sets the passage beside Jesus's own words on the Mount of Olives. `perez-raised`† [60], [64] on the cloud and the ascension.
- **4:15, “we which are alive.”** Say that Paul may have hoped for it, that he sets no date (5:1–2), and what the JST does.
- **4:17, the “rapture.”** Some Christians read here that the Saints will be taken away secretly before a time of trouble. A Latter-day Saint reader will have heard of it. Paul describes a public coming with a shout and a trumpet, and D&C 88:95–98 has the Saints caught up to meet Him and descending with Him. State what the text says; don't argue with anyone by name.
- **5:2, 4, the thief.** No one knows the day (Matt. 24:36; D&C 49:7), and it need not surprise those who watch (D&C 106:4–5). Both are in the text; keep both.
- **5:3, travail.** `perkins-jst-second-coming`† [60]: the hour isn't known, the season is.
- **5:20–21, prophesyings.** The gift was in the congregation, and what was said was to be tested. Link [[1 Cor. 14:29]]. Joseph Smith on trying prophecies, if a readable source has it; Article of Faith 13 echoes the letter's “that which is good” (don't claim that it quotes it without a source).
- **5:22, “all appearance of evil.”** The Church's footnote: “GR kinds.” Every *form* of evil. The common reading, avoiding whatever might look bad, isn't what the word says; say so kindly.
- **5:23, “spirit and soul and body.”** D&C 88:15 says that the spirit and the body are the soul. Paul isn't giving an anatomy of three parts: the prayer is for the whole person. Say how the two fit, without forcing them.

## Restoration connections

Use each where the verse really meets it. D&C 121:45 (confidence) or 2 Ne. 33:1 and D&C 50:17–22 with 1:5; Mosiah 27:25 or Alma 5:14 with 1:9; Mosiah 18:26 and 27:5 with 2:9; Alma 26:35–37 or D&C 18:15–16 with 2:19–20 (a missionary's joy in the people); D&C 121:7–8 or 58:2–4 with 3:3–4; Moro. 7:47–48 with 3:12–13; D&C 45:45–46 and 88:95–98 with 3:13 and 4:14–17; Alma 38:12 or D&C 121:45 with 4:4; D&C 42:45–46 with 4:13; Alma 40:11–14, 23 and Mosiah 15:20–24 with 4:14; D&C 106:4–5 and 45:56–57 with 5:4–6; 3 Ne. 12:14–16 with 5:5; D&C 27:15–18 with 5:8; D&C 107:22 with 5:12–13; Alma 34:19–27 and 3 Ne. 19:24 with 5:17; D&C 59:7, 21 and 78:19 with 5:18; Moro. 10:8 and D&C 46:7 with 5:19–21; Moro. 7:12–19 with 5:21–22; Moro. 10:32–33 and D&C 88:15 with 5:23.

**The site's own notes to read, agree with and link:** [[Acts 17:2]], [[Acts 17:5]], [[Acts 17:7]], [[Acts 17:14]], [[Matt. 24:30]], [[Matt. 24:36]], [[Matt. 24:43]], [[JS—M 1:36]], [[Rom. 13:11]]–12, [[1 Cor. 15:20]], [[1 Cor. 15:51]], [[Isa. 59:17]], [[Eph. 6:11]], [[Philip. 2:17]] and [[Philip. 4:16]]. Search the chapter files for `1 Thes` and the verse before writing its note.

## Sources for 1 Thessalonians

Searched for this brief: `search-lds.mjs` for nineteen of the two letters' words and questions; the KnoWhys on each chapter (none has either letter as its subject); BYU Studies' *Come, Follow Me* page for the letters; Scripture Central's archive and *Interpreter*, by web search (Scripture Central has the Draper and Rhodes chapters; nothing on these letters was found in *Interpreter*); the *Scripture Helps* chapter and its endnotes; the Bible Dictionary. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/43-1-and-2-thessalonians`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; both letters at [20]–[26], the best short walk through them; letters and scribes at [9], [105]).
  - `how-new-testament-came-be/occasional-nature-composition-structure-pauls-letters` (`huntsman-pauls-letters`; [12]–[13]; fellow writers at [25]).
  - `sperry-symposium-classics-new-testament/pauls-witness-historical-integrity-gospels` (`anderson-paul-witness-gospels`; 4:15–5:6 beside Matthew 24 at [44]–[46]; “by the word of the Lord” at [45]).
  - `go-ye-all-world/paul-witness-work-god` (`gibbons-paul-witness`; chapter 2 at [34], [50]).
  - `vol-22-no-1-2021/raised-unto-eternal-life` (`perez-raised`†, William Perez; [60], [64]).
  - `joseph-smith-translation/jst-second-coming-christ` (`perkins-jst-second-coming`†, Keith W. Perkins; [60]).
  - `sperry-symposium-classics-doctrine-covenants/second-coming-christ-0` (`millet-second-coming`†, Robert L. Millet; the thief at [12], 4:13–17 with the JST at [23]).
  - `new-testament-history-culture-society/worship-ritual-practices-new-testament` and `…/nonverbal-communication-new-testament` for the holy kiss (found, not opened).
- **Talks named by *Scripture Helps*, not opened unless it says so:** Bednar, “We Believe in Being Chaste” (opened: 2013/04/we-believe-in-being-chaste); Monson, “The Divine Gift of Gratitude” (opened; `monson-divine-gift-gratitude`); Holzapfel, “The Lord Guides His Church According to Our Language and Understanding” (*Liahona*, Aug. 2022, on the kiss and the JST's “salutation”); Andersen, “Thy Kingdom Come” (Apr. 2015). Find more by the verse with `search-lds.mjs` and WebSearch.
- **The Church's reference works:** `bd-pauline-epistles` [8]–[11]; `bd-thessalonica`.
- **Greek:** `node scripts/greek.mjs 1-thessalonians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/1_thessalonians/<c>-<v>.htm`.
- **Verse by verse, opened last:** Draper and Rhodes (`draper-rhodes-1-thessalonians`†, `"verseByVerse": true`; Richard D. Draper and Michael D. Rhodes, *New Testament Minute: 1 Thessalonians*, ed. Taylor Halverson, Scripture Central, 2023; `https://scripturecentral.org/archive/books/book-chapter/1-thessalonians`, whose outline gives each verse's paragraphs); the *Expositor's Greek Testament* (`egt-1-thessalonians`†), the *Cambridge Bible* (`cambridge-1-thessalonians`†), Ellicott (`ellicott-1-thessalonians`†) and Meyer (`meyer-1-thessalonians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/1_thessalonians/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

None chosen. `PAGES.md` decides what earns a page.

## The picture

Approved (author, 2026-12-29: “The open gate”): `visual.yaml`. The first candidate, stone coffins under bright clouds, was set aside: it made the picture about death, when the letter is about people who are waiting for someone they love.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 1-thessalonians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 1-thessalonians <n>` for each chapter.
- **One batch:** 1–5 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `1TH`), `sole-commentary.mjs 1-thessalonians 1 2 3 4 5 --quiet` and `check-content.mjs 1-thessalonians --repeats`.
- Look for these across chapters: the same `when`; the flight from Thessalonica told once; the Second Coming in five `christ` sections that don't repeat one another; 2:14–16 with nothing that reads as a judgment on Jews; 4:13–18 still a comfort.
