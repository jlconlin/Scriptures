# Colossians brief

Book-level decisions for the Epistle to the Colossians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. Read `content/ephesians/BRIEF.md` beside it: the two letters share many sentences, and what Ephesians explains is linked here and not explained again.

**Status (2026-12-28):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Galatians to Colossians,” one book at a time). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs colossians` prints what the repository shows; the history is `git log -- content/colossians`. What a script can't see:

- **The text.** `data/kjv/colossians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 4 chapters are written and reviewed** (2026-12-28), in one batch with nothing left open; none of its 96 parts rests only on a verse-by-verse commentary.
- **No theme page** (author, 2026-12-28: “Leave it out”). The one shown was “The Triumph and the Chain” (2:14–15 with Paul's own bonds, 4:3, 18, and 1:11).
- **Live** (2026-12-28, author: “repair phillippians first, then go live with all five”).
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Colossians is written to people Paul has never met (2:1), because someone is telling them that Christ is not enough: that they need rules about food and days, visions, and the worship of angels besides (2:16–23). Paul answers by saying who Christ is (1:15–20) and what they already have in Him (2:9–15). A reader's questions (a start, not a limit):

- *What is he answering?* We hear only his half. Say what the text shows, and where it stops.
- *What is he saying?* 1:9–20 and 2:8–15 are long sentences packed with ideas; `plain` does most of its work there.
- *What does this word mean?* Firstborn, fulness, mystery, rudiments, “the handwriting of ordinances,” “spoiled principalities,” “voluntary humility,” “will worship,” mortify.
- *How is this about Christ?* The letter's whole argument is that He is before all things and that they are complete in Him (2:10). `christ` has more to say here than in almost any letter; say it from the chapter's own words.
- *What does this have to do with me?* 1:10–11; 2:6–7; 3:1–2, 12–17, 23.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). Latter-day Saint studies cover 1:15–20 well and 2 a little; 3–4 rest on the parallels in Ephesians, scripture and the prophets. In Philippians, 18% of the parts ended with a verse-by-verse commentary as their only outside source, because such studies ran out. Before a note here rests on one, look for the point in the scriptures the verse echoes, the note on its twin in Ephesians, the Bible Dictionary, Thayer, and a talk that quotes the verse; if none has it and no reader would stop to ask, leave the note out.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `colabove` | 1–2 | Christ before All Things |
| `colrisen` | 3–4 | Risen with Christ |

The Bible Dictionary's analysis (`bd-pauline-epistles` [53]–[56]) has a doctrinal part that runs to 3:4 and an exhortation from 3:5. **Proposed:** the division falls at the chapter, since 3:1–4 (“If ye then be risen with Christ”) opens what follows as much as it closes what went before.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Colosse, Epaphras, and why Paul wrote | 1 (`setting`; 1:7–8) |
| The false teaching as a whole | 2 (`setting` or 2:8); 1 has one sentence |
| “The power of darkness” and the kingdom of His Son | 1:13; [[Luke 22:53]] |
| The image of the invisible God | 1:15 |
| “The firstborn of every creature” | 1:15; “the firstborn from the dead” at 1:18; [[Ps. 89:27]] |
| “By him were all things created” | 1:16–17; [[Prov. 8:22]]; [[John 1:3]] |
| Thrones, dominions, principalities, powers | 1:16, in a clause; [[Eph. 1:21]] |
| “In him should all fulness dwell” | 1:19 (2:9 links back) |
| Peace through the blood of His cross | 1:20–22 |
| “That which is behind of the afflictions of Christ” | 1:24 |
| The mystery; “Christ in you, the hope of glory” | 1:26–27; [[Eph. 3:3]] |
| Philosophy, the rudiments of the world | 2:8 (2:20 links back); [[Gal. 4:3]] |
| “All the fulness of the Godhead bodily” | 2:9 |
| Circumcision made without hands; buried in baptism | 2:11–13; [[Rom. 6:3]] |
| “The handwriting of ordinances” nailed to the cross | 2:14; [[Eph. 2:15]] |
| He “spoiled principalities and powers” | 2:15; [[2 Cor. 2:14]] |
| Meat, drink, holy days, sabbaths; a shadow | 2:16–17; [[Rom. 14:5]] |
| “Worshipping of angels” | 2:18 |
| “Touch not; taste not; handle not” | 2:21–23 (with the JST) |
| “Set your affection on things above” | 3:1–4 |
| Mortify; the old man and the new | 3:5–11; [[Eph. 4:22]] |
| Neither Greek nor Jew; Barbarian, Scythian | 3:11; [[Gal. 3:28]] |
| Charity, “the bond of perfectness” | 3:14; [[1 Cor. 13:4]] |
| Psalms and hymns | 3:16, in brief; [[Eph. 5:19]] |
| Wives, husbands, children, fathers, servants, masters | 3:18–4:1, in brief; [[Eph. 5:21]]–6:9 have the full notes |
| A door of utterance | 4:3; [[Acts 14:27]], [[1 Cor. 16:9]] |
| The people named | 4:7–17 (Onesimus at 4:9; Marcus at 4:10; Luke at 4:14) |
| The epistle from Laodicea | 4:16 |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** `bd-pauline-epistles` [44] has it from Rome. Judd gives “ca. AD 58–62,” “possibly in Rome,” and notes that an earthquake devastated Colossae about A.D. 61, which the letter does not mention (`judd-epistles-paul` [73]–[74]). **Proposed:** every chapter carries the same `when`: “Written in prison, probably at Rome, about A.D. 60–62.”
- **Spelling.** The KJV has *Colosse*. The site writes “Colosse,” with “Colossae” in a quotation that has it.
- **Did Paul write it?** Some scholars doubt it. **Proposed:** say nothing unless a chapter needs it; the letter names Paul (1:1; 4:18), and the site reads it as his.
- **The false teaching.** `bd-pauline-epistles` [52] describes it: “the careful observance of external ordinances” and “special devotion to a host of angelic mediators.” Judd: these teachers “seem to have been Judaizers” ([75]). No one knows whether it was one group or a name for it. Don't call it Gnosticism, and don't reconstruct it beyond the verses.
- **Jews and the law.** The holy days and sabbaths of 2:16–17 were “a shadow of things to come”: a shadow of something real. No judgment on Jews, then or now.
- **Ephesians beside it.** Where a passage has a twin (3:5–4:1 above all), write the short note this letter needs, say what is different here, and link.
- **The Joseph Smith Translation.** The appendix has 2:21–22, which makes the rules a question and says that they do not honor God. `footnotes.mjs` for each chapter gives the rest.
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **Long chapters: save in pieces.** The writers of 1 and 2 save the chapter as a small skeleton first (the YAML frame, `setting`, section titles, no notes), then add two or three notes at a time by Edit.

## Contested and sensitive questions

- **1:15, “the image of the invisible God.”** The question a Latter-day Saint reader asks. *Invisible* is unseen, not without a body or impossible to see. D&C 130:22; JS—H 1:17; D&C 67:11; Moses 1:11; Ether 3:15–16. President Holland, “The Grandeur of God” (Oct. 2003): the Son shows what the Father is like. Say what Paul means first.
- **1:15, “the firstborn of every creature.”** Restoration teaching: the firstborn of the Father's spirit children (D&C 93:21–23; “The Living Christ”). In the letter it also says rank: He is over all creation, because all things were made by Him (1:16–17). Give both, and say which source teaches which. He is never one of the things created by Himself.
- **1:16–17, the Creator, “by him all things consist.”** `frederick-judd-revelation-paul` [17]–[18]; D&C 88:6–13; 76:23–24; Moses 1:32–33.
- **1:20, “reconcile all things.”** D&C 76:40–43. Don't argue universal exaltation from it.
- **1:24, “that which is behind of the afflictions of Christ.”** Not that His Atonement lacked anything: 1:19–22 and 2:10 have just said the opposite. Paul's own suffering in carrying the gospel. The note says what it can't mean, then the likeliest sense.
- **2:8, philosophy.** Not learning. Teaching “after the tradition of men … and not after Christ.” 2 Ne. 9:28–29; D&C 88:118.
- **2:9, “the fulness of the Godhead bodily.”** All that God is lives in the risen Christ, who has a body. *Godhead* here is *deity*, not the three members: check it with `greek.mjs`. D&C 93:12–17.
- **2:11–12, baptism.** Linked to [[Rom. 6:3]]–5 for burial; `larsen-baptism-nt` [89]. It doesn't say that baptism replaced circumcision as a token given to infants: D&C 74; Moro. 8, only if a reader would ask.
- **2:14, “the handwriting of ordinances.”** A written debt or charge, cancelled. *Ordinances* here is decrees, not the ordinances of the gospel; say so, because the reader will ask.
- **2:16, the sabbath.** Whether Paul ends the Sabbath day. [[Rom. 14:5]] has the approach; D&C 59:9–13; Ex. 31:16–17 for the Sabbath as a covenant sign. Short.
- **2:18, angels.** Worship given to angels, not belief in angels. Rev. 19:10; 22:8–9; Moro. 7:29–31.
- **3:5–9.** Brief and plain; [[Ex. 20:17]] has covetousness as idolatry.
- **3:18–19, wives and husbands; 3:22–4:1, servants.** Ephesians' brief has the approach, and its chapters have the full notes. Here a short note each: what this letter says (“be not bitter against them”; “give unto your servants that which is just and equal”), and the link. Never leave 3:18 with no note, since a reader may come here first: say in it that the standard is Christ, that husband and wife are equal partners, and that nothing here asks anyone to bear abuse.
- **4:9, Onesimus.** The slave of the letter to Philemon. `mickelson-slavery-nt`; `judd-epistles-paul` [80]. Philemon is not written yet: tell it in two sentences.
- **4:16, the letter from Laodicea.** Lost, or perhaps Ephesians under another name. A later forgery bears the name (`mackay-laodiceans`† [5], [111]–[113]). The Bible Dictionary's “Lost books”; [[1 Cor. 5:9]] has the site's note on lost letters.

## Restoration connections

Use each where the verse really meets it. D&C 76:22–24, 88:6–13 and 93:7–23 with 1:15–19; Mosiah 3:8, Hel. 14:12 and Moses 1:32–33 with 1:16; Mosiah 18:9 or Alma 26:27–30 with 1:24; D&C 88:3–5 or 3 Ne. 19:23, 29 with 1:27; 2 Ne. 9:28 and D&C 45:29 with 2:8; D&C 93:12–20 and Moro. 10:32–33 with 2:9–10; Mosiah 27:25 and 2 Ne. 31:13 with 2:12; Alma 42:13–15 with 2:14; Mosiah 15:7–9, 20 with 2:15; Mosiah 13:29–31 and 16:14 with 2:17; Jacob 4:5 with 2:17; D&C 25:10 with 3:2; Mosiah 3:19 and 5:2 with 3:9–10; 2 Ne. 26:33 and 4 Ne. 1:17 with 3:11; D&C 88:125 with 3:14; Moro. 7:45–47 with 3:12–14; D&C 25:12 with 3:16; D&C 121:41–46 with 3:19–21; Alma 34:19–27 with 4:2; D&C 100:5–8 with 4:3–6.

**The site's own notes to read, agree with and link:** [[Ex. 20:17]] and [[Job 31:26]] (3:5), [[Ps. 89:37]] (1:18), [[Prov. 8:22]] (1:16), [[Luke 22:53]] (1:13), [[Acts 12:12]] and [[Acts 15:39]] (4:10), [[Acts 14:27]] (4:3), [[Acts 19:10]] (1:7; 2:1; 4:12–13), [[Acts 26:18]] (1:12–14), [[Acts 27:2]] (4:10), [[Rom. 6:3]], [[Rom. 10:18]] (1:6), [[Rom. 14:5]] (2:16), [[1 Cor. 5:9]] (4:16), [[1 Cor. 16:9]] (4:3), [[2 Cor. 2:14]] (2:15), and Ephesians throughout. Search the chapter files for `Col.` and the verse before writing its note.

## Sources for Colossians

Searched for this brief: `search-lds.mjs` for eight of the letter's words and questions; the *Scripture Helps* chapter; the Bible Dictionary; the appendix of the Joseph Smith Translation. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/42-philippians-and-colossians`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Colossians at [73]–[77], the best short walk through the letter; Philemon at [80]).
  - `thou-art-christ-son-living-god/revelation-jesus-christ-paul-presenting-deeper-full-christology` (`frederick-judd-revelation-paul`; 1:15–20 at [17]–[18]; 2:14–15 at [38]).
  - `shedding-light-new-testament/internal-divisions-ephesians-historical-context` (`wayment-internal-divisions-ephesians`; Colossians at [50]–[53]; his argument, not settled history).
  - `thou-art-christ-son-living-god/each-person-has-hymn-creator-savior-hymns` (`wayment-hymns`†; early hymn singing at [11], and 3:16). He leaves the Colossians hymn out of his study ([101]).
  - `new-testament-history-culture-society/baptism-new-testament` (`larsen-baptism-nt`; 2:11–13 at [89]).
  - `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (`ellison-family-celibacy`; the household codes at [50]–[52]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; 3:22–23 at [30]–[31]).
  - `apocryphal-writings-latter-day-saints/content-style-two-pseudo-pauline-epistles-3-corinthians-epistle-laodiceans` (`mackay-laodiceans`†, Thomas W. Mackay, 1986, 215–40).
- **Talks named by *Scripture Helps*, opened only where it says so:** Holland, “The Grandeur of God” (opened: 2003/10/the-grandeur-of-god); a talk of Elder Bednar's on walking in Him (2:6; its endnote names it). Find more by the verse with `search-lds.mjs` and WebSearch.
- **The Church's reference works:** `bd-pauline-epistles` [44], [52]–[56]; Bible Dictionary, “Colosse,” “Onesimus,” “Laodicea,” “Lost books,” “Firstborn”; “The Living Christ.”
- **Greek:** `node scripts/greek.mjs colossians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/colossians/<c>-<v>.htm`.
- **Verse by verse, opened last:** the *Expositor's Greek Testament* (`egt-colossians`†), the *Cambridge Bible* (`cambridge-colossians`), Ellicott (`ellicott-colossians`†) and Meyer (`meyer-colossians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/colossians/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

None chosen. `PAGES.md` decides what earns a page.

## The picture

As for the letters before it: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/1-corinthians/visual.yaml` has it) and draws no person. It should not repeat the pictures of the letters before it (an olive tree; sheaf, loaf, cup and mirror; a jar and sown seed; an empty yoke and a fruit tree; a corner of unfinished stone walls with armor; a running course with a post, a wreath and a chain).

## Checks while the book is in preview

- `node scripts/check-kjv.mjs colossians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs colossians <n>` for each chapter.
- **One batch:** 1–4 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `CO`), `sole-commentary.mjs colossians 1 2 3 4 --quiet` and `check-content.mjs colossians --repeats`.
- Look for these across chapters: the same `when`; the false teaching told once, in 2; *firstborn* explained once; Ephesians linked and not repeated; *ordinances* at 2:14 not left to be misread; nothing that reads as a judgment on Jews.
