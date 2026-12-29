# Philemon brief

Book-level decisions for the Epistle to Philemon, a book of one chapter. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`.

**Status (2026-12-29):** drafted from a survey made with the research scripts that day. Words in quotation marks were copied from the page named; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Let's work on Timothy, Titus, and Philemon”). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs philemon` prints what the repository shows; the history is `git log -- content/philemon`. What a script can't see:

- **The text.** `data/kjv/philemon.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **Its one chapter is written and reviewed** (2026-12-29), with nothing left open.
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`).

## What the chapter is for

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” One chapter does the whole book's work, so its `setting` may take about 250 words (`STANDARDS.md` §3). It is the only letter of Paul's that shows him asking one person for one thing, and the reader needs to see how he asks. A reader's questions (a start, not a limit):

- *What had happened between these two men?* What the text says (verses 11, 15, 18) and what is inferred (that Onesimus ran away, that he stole).
- *Why did Paul send him back? Why didn't he condemn slavery?* The question every reader brings.
- *What exactly does Paul ask for?* Forgiveness, a welcome “as myself,” and perhaps freedom (verses 13–14, 16, 21). He doesn't say the last outright.
- *How does he ask?* He gives up the right to command (8–9), puns on the name (11, 20), offers to pay (18–19), and reminds Philemon of a debt of his own (19). Ask what each does, and whether it is pressure.
- *What does this word mean?* “Communication of thy faith,” *bowels*, *enjoin*, “begotten in my bonds,” *withal*.
- *How is this about Christ?* One who has a claim takes another's debt on himself and asks that he be received as he would be: “put that on mine account” (18), “receive him as myself” (17). The likeness is real, and Paul doesn't draw it himself: say so. D&C 45:3–5 is the closest Restoration text. *Redemption* is a word from the freeing of slaves (`mickelson-slavery-nt` [50]).
- *What does this have to do with me?* Receiving back a person who has wronged you, as a brother; making peace between two others at one's own cost.
- *What did Philemon do?* Not told. That the letter was kept may suggest something; say no more than *may*, and only from a source.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11).

**A lesson from the two letters to Timothy** (2026-12-29): in 1 Timothy 15 of 123 parts, and in 2 Timothy 11 of 81, had only verse-by-verse commentaries behind them besides scripture, and nearly always the *Expositor's Greek Testament*. Most were notes on a Greek phrase or on what a word covers. For such a question open the lexicon (`thayer`), the Bible Dictionary, a Religious Studies Center or BYU study of the subject (not only of this letter), and a prophet's words on the principle before any of these commentaries. A note that then has only the commentary is kept if a reader would stop to ask its question, and otherwise left out.

## Division

| Key | Chapters | Division |
|---|---|---|
| `philembrother` | 1 | A Brother Beloved |

## What is explained elsewhere

| Thing | Place |
|---|---|
| What the New Testament says to slaves and masters | [[Eph. 6:5]], [[Eph. 6:9]]; [[1 Cor. 7:21]]. This chapter has the fullest note on what Paul does here (verse 16) |
| Onesimus as Colosse heard of him | [[Col. 4:9]] |
| Archippus; the church in a house | [[Col. 4:17]], [[Col. 4:15]] |
| Mark, Demas, Luke | [[Col. 4:10]], [[Col. 4:14]] |
| Paul's own hand | [[Gal. 6:11]] |
| Neither bond nor free | [[Gal. 3:28]] |

## Conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into the chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** With Colossians, from prison; the place is open (Rome is the usual answer, Cæsarea the other). Colossians' `when` line and the guide's table are what this must agree with: look at `content/colossians/chapters/01.yaml` and carry its dates.
- **Spelling of the reference.** `[[Philem. 1:16]]`, chapter 1 always given.
- **No Joseph Smith Translation change** is printed in the Church's edition.
- **Greek** only where it pays off. It may pay off at verses 11 and 20, where Paul plays on the name Onesimus, “profitable” (`bd-onesimus`).
- **The runaway.** `bd-pauline-epistles` [62] says that Onesimus “had robbed his master, Philemon, and run away to Rome”; the letter itself says neither in so many words, and `mickelson-slavery-nt` [85] notes that others read it differently. Tell it as the usual and likely account, with *probably*, and point to what the verses do say.

## Contested and sensitive questions

- **Slavery.** Don't explain it away and don't make Paul an abolitionist. Three things are to be held together:
  - He sends a man back to an owner who had the law on his side, and he doesn't call slavery wrong. That still troubles readers, and the note says so (`mickelson-slavery-nt` [53]–[56]).
  - What he asks undoes it for these two men: “not now as a servant, but above a servant, a brother beloved … both in the flesh, and in the Lord.” Whether that means setting him free is debated (`mickelson-slavery-nt` [121]); verse 21, “thou wilt also do more than I say,” is the strongest hint.
  - The Lord has since said it outright: “it is not right that any man should be in bondage one to another” (D&C 101:79). 2 Ne. 26:33; Mosiah 23:13; Alma 27:9.
  - The letter was used in the American argument over slavery, by both sides. Leave that out unless a reader's question needs it.
- **Onesimus isn't blamed for running.** Verse 18 has “if.” Don't write as though leaving slavery were his sin, and don't call him a thief.
- **Verse 15, “perhaps he therefore departed for a season.”** Paul says *perhaps*. God can bring good out of it; Paul doesn't say that God arranged a man's bondage. [[Gen. 50:20]].
- **Verse 9, “Paul the aged”**: or “an ambassador.” Only if it helps.

## Restoration connections

Use each where the verse really meets it. D&C 121:41–42 with 8–9 (persuasion, not command: the best of them); Mosiah 27:25–26 or 5:7 with 10; D&C 18:10–16 with 7 or 12; Mosiah 7:15 and 23:7 or Alma 17:18–25 with 16; D&C 45:3–5 and Alma 7:11–12 with 17–18; Mosiah 4:19–21 or D&C 64:9–11 with 18–19.

**The site's own notes to read, agree with and link:** those in the table above, and [[Acts 27:24]] and [[Acts 28:30]], which cite this letter. Search the chapter files for `Philem` before writing.

## Sources

What was searched is in `content/1-timothy/BRIEF.md`; the four letters were surveyed together. No KnoWhy treats Philemon, no apostle quoted it in general conference from 1970 to 2013 (`farnsworth-prophetic-use-pauline`), and no article in *Interpreter* or BYU Studies was found on it. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** list each in the chapter's proposed file under exactly this key.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/44-1-and-2-timothy-titus-philemon`, [38]–[44].
- **Opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; [80]–[81]).
  - `household-god/recognizing-understanding-slavery-new-testament` (`mickelson-slavery-nt`; escape and manumission [18]; redemption [50]; unity and its limits [52]–[56]; [85], [120]–[121]). The fullest source.
  - `household-god/no-more-strangers-foreigners-fellowcitizens` (`olson-fellowcitizens`; [28]).
  - `new-testament-history-culture-society/family-marriage-celibacy-new-testament` (`ellison-family-celibacy`; [25]).
  - `learn-me/church-first-century` (`strathearn-sears-first-century`; [55]–[56]).
  - `how-new-testament-came-be/occasional-nature-composition-structure-pauls-letters` (`huntsman-pauls-letters`; search “Philemon”).
- **Also opened:** Lane Johnson, “Philemon,” in “New Testament Backgrounds: Thessalonians through Hebrews” (`johnson-nt-backgrounds-philemon`†, *Ensign*, Apr. 1976, `study/ensign/1976/04/new-testament-backgrounds-thessalonians-through-hebrews`; [45]–[59], and on slavery [59]); the *New Rendition* of the letter at BYU Studies (`byustudies.byu.edu/online-book/to-philemon-a-new-rendition/philemon-1-115`), a translation, for a hard English verse.
- **Talks:** find one on forgiving and receiving a person back, or on persuasion rather than command, by WebSearch.
- **The Church's reference works:** `bd-pauline-epistles` [62]; `bd-philemon`†; `bd-onesimus`†.
- **Greek:** `node scripts/greek.mjs philemon 1:<v>`; Thayer (`thayer`); the text is `greek-nt`; editions side by side at `biblehub.com/texts/philemon/1-<v>.htm`.
- **Verse by verse, opened last:** the *Expositor's Greek Testament* (`egt-philemon`†), the *Cambridge Bible* (`cambridge-philemon`†), Ellicott (`ellicott-philemon`†) and Meyer (`meyer-philemon`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/philemon/1.htm`.

## Theme candidates

No theme page: the letter is one chapter, and a theme page follows an idea across many.

## Checks while the book is in preview

- `node scripts/check-kjv.mjs philemon`; `PREVIEW=1` build with no warnings; `check-chapter.mjs philemon 1`.
- **One batch of one chapter,** with `lastBatch: true`. Then `batch-finish.mjs` (prefix `PHM`) and `sole-commentary.mjs philemon 1 --quiet`.
