# 2 Thessalonians brief

Book-level decisions for the Second Epistle to the Thessalonians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Read `content/1-thessalonians/BRIEF.md` beside it: what the first letter explains is linked here and not explained again.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“1–2 Thessalonians”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs 2-thessalonians` prints what the repository shows; the history is `git log -- content/2-thessalonians`. What a script can't see:

- **The text.** `data/kjv/2-thessalonians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 3 chapters are written and reviewed** (2026-12-29), in one batch with nothing left open.
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” The letter is short and hard. Chapter 1 has some of Paul's severest words, chapter 2 one of the most disputed prophecies in his letters, and chapter 3 a sentence (“if any would not work, neither should he eat”) that is often quoted without its setting. A reader's questions (a start, not a limit):

- *What had gone wrong since the first letter?* Say what the text shows (2:2; 3:11), and where it stops.
- *What does this word mean?* “Manifest token,” “falling away,” “son of perdition,” *withholdeth* and *letteth*, “mystery of iniquity,” delusion, *traditions*, *unreasonable*, *busybodies*.
- *How can this be good news?* It was written to steady frightened people: “be not soon shaken in mind, or be troubled” (2:2); “comfort your hearts” (2:17).
- *How is this about Christ?* He comes to give rest (1:7), He ends the reign of evil with “the brightness of his coming” (2:8), and He is faithful (3:3).
- *What does this have to do with me?* 1:3–4, 11–12; 2:10, 13–17; 3:5, 13, 15.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). Latter-day Saint studies treat 2:1–12 well and the rest very little: chapters 1 and 3 will rest on scripture, Restoration scripture above all, and on the prophets. **The Draper and Rhodes chapters on Scripture Central are a verse-by-verse commentary**, opened last with the rest of that class. If nothing else answers a question and no reader would stop to ask it, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `thesday` | 1–2 | Before That Day |
| `theswork` | 3 | Patient Waiting |

## Where each shared thing is explained in full

| Thing | Place |
|---|---|
| Why Paul wrote again | 1 (`setting`) |
| “A manifest token of the righteous judgment of God” | 1:5 |
| Tribulation and rest; “flaming fire,” “vengeance” | 1:6–8 |
| “Everlasting destruction” | 1:9 |
| “Counted worthy” | 1:5, 11 |
| “Our gathering together unto him”; the word *coming* | 2:1; [[1 Thes. 2:19]], [[1 Thes. 4:17]] |
| “By letter as from us”; “at hand” | 2:2 (3:17 links back) |
| The falling away | 2:3 |
| The man of sin, the son of perdition; the temple of God | 2:3–4 |
| What withholds; “he who now letteth” | 2:6–7 (with the JST) |
| The brightness of His coming | 2:8 |
| Signs and lying wonders | 2:9 |
| “Strong delusion” | 2:11–12 |
| “From the beginning chosen you” | 2:13; [[1 Thes. 1:4]], [[Eph. 1:4]] |
| Traditions | 2:15 (3:6 links back) |
| “Free course” | 3:1 |
| “The patient waiting for Christ” | 3:5 |
| The disorderly; “if any would not work” | 3:6–12; Paul's own labor is at [[1 Thes. 2:9]] |
| “Be not weary in well doing” | 3:13; [[Gal. 6:9]] |
| “Have no company with him”; an enemy and a brother | 3:14–15; [[1 Cor. 5:11]] |
| Paul's own hand | 3:17 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** From Corinth, not long after the first letter: `bd-pauline-epistles` [8]; `judd-epistles-paul` [22], “probably composed not long after the first letter.” **Proposed:** every chapter carries the same `when`: “Written from Corinth on the second mission, about A.D. 50–52, not long after the first letter.”
- **Did Paul write it?** Some scholars doubt it, chiefly because of chapter 2. `anderson-paul-witness-gospels` [47] answers them. **Proposed:** one or two sentences at 3:17, where the letter itself raises the question of forged letters; nothing elsewhere. The site reads it as Paul's.
- **The Joseph Smith Translation matters here more than in any other letter to one church.** The footnotes and appendix have 1:1; 2:2, 3 and 7–9 (`https://www.churchofjesuschrist.org/study/scriptures/jst/jst-2-thes/2?lang=eng`, read in full for this brief). 2:7: “For the mystery of iniquity doth already work, and he it is who now worketh, and Christ suffereth him to work, until the time is fulfilled that he shall be taken out of the way.” 2:9: “Yea, the Lord, even Jesus, whose coming is not until after there cometh a falling away, by the working of Satan with all power, and signs and lying wonders.”
- **Spelling of the reference.** `[[2 Thes. 2:3]]`, as the Church's edition has it.
- **Greek** only where it pays off (`STANDARDS.md` §3). It pays off at 2:3 (*apostasia*) and 2:6–7 (*katechō*; *let* in 1611 meant hinder).
- **Long chapters: save in pieces.** The writer of 2 saves the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then adds two or three notes at a time by Edit.

## Contested and sensitive questions

- **1:6–9, vengeance, fire, everlasting destruction.** A reader will flinch. Paul is speaking to people who are being hurt, and he puts judgment in the Lord's hands and not theirs ([[Rom. 12:19]]). D&C 19:4–12 on *endless* and *eternal* punishment bears directly on 1:9; D&C 76 and 2 Ne. 9 on who suffers it. “From the presence of the Lord”: separation, or a destruction that comes from His presence; say which the words allow. Don't soften the verses into nothing, and don't enlarge on them.
- **2:2, “at hand.”** `jackson-nt-prophecies-apostasy` [17]: the basic meaning of the verb “is ‘is present.’” They may have been told that the day had already come. The JST tells them how to know a true letter.
- **2:3, the falling away.** The site's fullest note on the Apostasy in Paul. *Apostasia* is rebellion, not drifting: `jackson-nt-prophecies-apostasy` [18]; `belnap-process-apostasy` [5]; `judd-epistles-paul` [26]. President Nelson, “The Gathering of Scattered Israel” (`nelson-gathering`), quotes the verse and turns to the Restoration, as apostles usually have (`farnsworth-pauline-use`† [122]). [[Acts 20:29]] has the site's note on the wolves; Acts 3:21; 1 Ne. 13; JS—H 1:19. What was lost was authority and truth; good people and much truth remained. **No church is named or blamed**, and nothing is said that a Catholic, Orthodox or Protestant friend would read as an insult.
- **2:3–4, the man of sin.** Proposed identifications are many (an emperor, a pope, a future Antichrist). The Joseph Smith Translation reads the passage as Satan, whom Christ “suffereth” to work, and `jackson-nt-prophecies-apostasy` [19] says that Latter-day Saint commentators generally do too. Say so as the reading, say in one clause that others have been proposed, and name no pope or church. *Son of perdition* is also Judas's title ([[John 17:12]]); D&C 76:26.
- **2:4, “the temple of God.”** The Church, as in [[1 Cor. 3:16]] and [[Eph. 2:21]] (`jackson-nt-prophecies-apostasy` [19]; `anderson-paul-witness-gospels` [48]), with an echo of Antiochus and the desecrated temple (`judd-epistles-paul` [26]; [[Matt. 24:15]]; Dan. 11:36). Give the first as the reading and the second as where the picture comes from. Isa. 14:13–14 and Moses 4:1 for the one who would be God.
- **2:6–7, what withholds.** The Thessalonians knew; we don't. “It is not altogether clear whether he is referring to the Lord, the collective power of the apostleship, or something or someone else” (`jackson-nt-prophecies-apostasy` [22]). Give the two or three that matter in a sentence, say that no one knows, then what the JST does with the verse.
- **2:11, “God shall send them strong delusion.”** The question every reader asks. They have already refused “the love of the truth” (2:10), and God leaves them to what they chose. Alma 12:9–11; D&C 93:39; [[Rom. 1:24]]; D&C 1:33; [[1 Kgs. 22:23]] and [[Isa. 6:10]] if the site's notes help. God doesn't lie (Ether 3:12), and no one is deceived who wants the truth (JS—M 1:37; D&C 45:57).
- **2:13, “from the beginning chosen you.”** Not that others were chosen to be lost. [[Eph. 1:4]]; Alma 13:3; D&C 138:55–56. Some old copies read “firstfruits”; only if a reader would need it.
- **3:6–12, work and welfare.** *Would not* work, not *could not*. Paul is speaking to people who had stopped, perhaps because they thought the end was near (`judd-epistles-paul` [24]; `huntsman-pauls-letters` [13]); the text doesn't give the reason, so say *perhaps*. It is no rule for the poor, the sick or the unemployed: Mosiah 4:16–23; D&C 42:42; 56:16–17; 68:30–31. King Benjamin and Paul agree.
- **3:14–15, “have no company with him.”** Correction meant to bring a person back: “admonish him as a brother.” D&C 121:43–44; 3 Ne. 18:28–32. Nothing in it licenses shunning a family member who has left the Church.

## Restoration connections

Use each where the verse really meets it. Mosiah 2:21 with 1:3; D&C 58:2–4 and 121:7–8 with 1:4–5; Alma 14:10–11 with 1:6; D&C 45:44–50 and 133:50–53 with 1:7–10; D&C 19:4–12 with 1:9; D&C 88:95–98 with 2:1; 1 Ne. 13:26–29 and JS—H 1:19 with 2:3; Moses 4:1–4, 2 Ne. 2:17–18 and D&C 76:25–28 with 2:3–4; Hel. 16:21–22 or D&C 10:63 with 2:7; D&C 5:19 or 133:41 and JS—H 1:37 with 2:8; JS—M 1:22 with 2:9; Alma 12:9–11 and D&C 93:39 with 2:10–12; Alma 13:3 with 2:13; D&C 21:4–5 and 1:38 with 2:15; D&C 65:2 with 3:1; D&C 54:10 or 2 Ne. 31:20 with 3:5; Mosiah 18:24 and 27:4–5, Alma 1:26 and D&C 42:42 with 3:8–12; D&C 64:33 with 3:13; D&C 121:43–44 with 3:15.

**The site's own notes to read, agree with and link:** [[Matt. 24:15]], [[Matt. 24:24]], [[JS—M 1:22]], [[Acts 20:29]], [[Rom. 1:24]], [[Rom. 12:19]], [[1 Cor. 3:16]], [[1 Cor. 5:11]], [[Gal. 6:9]], [[Gal. 6:11]], [[Eph. 1:4]], [[Eph. 2:21]], [[Dan. 11:36]], [[Isa. 14:12]], and 1 Thessalonians throughout. Search the chapter files for `2 Thes` and the verse before writing its note.

## Sources for 2 Thessalonians

What was searched is in `content/1-thessalonians/BRIEF.md`; the two letters were surveyed together. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/43-1-and-2-thessalonians`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `sperry-symposium-classics-new-testament/new-testament-prophecies-apostasy` (`jackson-nt-prophecies-apostasy`; 2:1–12 at [17]–[23], the fullest Latter-day Saint study).
  - `sperry-symposium-classics-new-testament/pauls-witness-historical-integrity-gospels` (`anderson-paul-witness-gospels`; chapter 2 beside Matthew 24 at [47]–[50]).
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; [24]–[26]; Paul's own hand at [105]).
  - `how-new-testament-came-be/occasional-nature-composition-structure-pauls-letters` (`huntsman-pauls-letters`; [12]–[13]).
  - `shedding-light-new-testament/process-apostasy-new-testament-book-mormon` (`belnap-process-apostasy`; [5], [10]).
  - `go-ye-all-world/apocalyptic-imagination-new-testament` (`wayment-apocalyptic`†, Thomas A. Wayment; the letter as comfort and not a puzzle at [10]).
  - `vol-16-no-1-2015/prophetic-use-pauline-epistles-1970-2013` (`farnsworth-pauline-use`†; 2:3 in general conference at [122]).
- **Talks opened:** Nelson, “The Gathering of Scattered Israel” (`nelson-gathering`, Oct. 2006); Callister, “Joseph Smith—Prophet of the Restoration” (2009/10/joseph-smith-prophet-of-the-restoration; 2:3 at [10]). Find more by the verse with `search-lds.mjs` and WebSearch: Maxwell on patience for 3:5, and a talk on self-reliance for 3:10.
- **The Church's reference works:** `bd-pauline-epistles` [8], [12]–[18]; Gospel Topics, “Apostasy.”
- **Greek:** `node scripts/greek.mjs 2-thessalonians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/2_thessalonians/<c>-<v>.htm`.
- **Verse by verse, opened last:** Draper and Rhodes (`draper-rhodes-2-thessalonians`†, `"verseByVerse": true`; Richard D. Draper and Michael D. Rhodes, *New Testament Minute: 2 Thessalonians*, ed. Taylor Halverson, Scripture Central, 2023; `https://scripturecentral.org/archive/books/book-chapter/2-thessalonians-13`, whose outline gives each verse's paragraphs); the *Expositor's Greek Testament* (`egt-2-thessalonians`†), the *Cambridge Bible* (`cambridge-2-thessalonians`†), Ellicott (`ellicott-2-thessalonians`†) and Meyer (`meyer-2-thessalonians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/2_thessalonians/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

No theme page (author, 2026-12-29: “Leave it out”). The one shown was “Glorified in His Saints” (1:10, 1:12 and 2:14 beside the man of sin's self-exaltation, 2:4).

## The picture

Approved (author, 2026-12-29: “Approve the picture”): `visual.yaml`. The first candidates had a hand mill, which the author set aside as too big to turn by hand and then as unrealistic; the letter never mentions one. A tentmaker’s half-finished sewing took its place, since it shows Paul’s own work (3:8–9) and explains the tent.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs 2-thessalonians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs 2-thessalonians <n>` for each chapter.
- **One batch:** 1–3 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `2TH`), `sole-commentary.mjs 2-thessalonians 1 2 3 --quiet` and `check-content.mjs 2-thessalonians --repeats`.
- Look for these across chapters: the same `when`; the Apostasy explained once, in 2; no church named or blamed; the man of sin given one reading; 3:10 not turned against the poor.
