# Philippians brief

Book-level decisions for the Epistle to the Philippians. The site-wide standard is in `STANDARDS.md`; how a book is run is in `AUTHORING.md` and `PROCESS.md`. This file holds what is this letter's own. [[Acts 16]] tells how the church at Philippi began; read its notes first.

**Status (2026-12-28):** drafted from a survey made with the research scripts that day. A source quoted below was opened then, and its words were copied from the page; a paragraph number in brackets is `source.mjs`'s. **The author chose this book** (“Galatians to Colossians,” one book at a time). Where a section says “Proposed,” that is the drafter's decision, not a fact from a source; it stands unless the author overturns it.

Related files: `OPEN-QUESTIONS.md` at the top of the repository; `UNANSWERED.md` and `THEME-CANDIDATES.md` in this folder once there is something to put in them.

## State of the book

`node scripts/status.mjs philippians` prints what the repository shows; the history is `git log -- content/philippians`. What a script can't see:

- **Set up in preview.** `data/kjv/philippians.json` matches the Gospel Library edition (`check-kjv.mjs`: 0 verses differ).
- **All 4 chapters are written and reviewed** (2026-12-28), in one batch with nothing left open; 16 of 89 parts (18%) rest only on a verse-by-verse commentary, up from 4% in Ephesians, spread over the *Expositor's Greek Testament* and the *Cambridge Bible*. A repair (`repair-sole-commentary`) has not been run.
- **No theme page** (author, 2026-12-28: “Neither”). The one shown was “The Death No One Turned Aside” (Epaphroditus spared, 2:27, and Christ “obedient unto death,” 2:8).
- **Waiting for the author:** going live.
- **Its guide** is the volume's *Paul's Journeys and Letters* (`content/volumes/new-testament/guides/07-pauls-journeys.md`), whose map every chapter's Context link opens.

## What a chapter is for here

The author's purpose for the New Testament books: “the purpose is to anticipate questions a reader might have, and answer those questions.” Philippians is a thank-you letter from a prisoner to friends. It is short, warm and mostly plain, and it holds one of the greatest passages about the Savior in scripture (2:5–11). A reader's questions (a start, not a limit):

- *How can a man in prison write like this?* Joy runs through all four chapters. Say what his joy rests on each time, not that he was cheerful.
- *What is he saying?* 1:21–26, 3:8–14 and 4:10–18 need `plain` most.
- *What does this word mean?* Bishops and deacons, robbery, “of no reputation,” concision, conversation (3:20), moderation, careful (4:6). KJV words that now mean something else are most of this letter's difficulty.
- *Who are these people?* Epaphroditus, Euodias and Syntyche, Clement, the “true yokefellow,” “they that are of Cæsar's household.” Say what the text gives and no more.
- *What does this have to do with me?* 1:6; 2:3–4; 2:12–13; 3:13–14; 4:6–7; 4:11–13. Readers know these lines from cards and talks; put each back in its place in the letter.

**Where answers come from** is `STANDARDS.md` §1's order, with every verse-by-verse commentary opened last (§4 rule 11). Chapter 2 has good Latter-day Saint studies; 1, 3 and 4 have few, so take them from scripture, the site's own notes on Acts 16 and the prophets. A chapter with fewer real questions has fewer notes.

## Divisions

| Key | Chapters | Division |
|---|---|---|
| `philmind` | 1–2 | The Mind of Christ |
| `philpress` | 3–4 | Pressing toward the Mark |

The Bible Dictionary's analysis (`bd-pauline-epistles` [46]–[51]) breaks at 3:1 (“Warning against false teachers”), after Paul's news, the exhortation to humility, and his plans for Timothy and Epaphroditus. **Proposed:** two divisions, because the site needs at least one and the letter turns there.

## Where each shared thing is explained in full

Writers work at the same time and cannot see each other's chapters. The chapter named here explains the thing; every other chapter says it in a clause and links to the verse.

| Thing | Place |
|---|---|
| Philippi and how the church began | 1 (`setting`); [[Acts 16:12]]–40 |
| Where Paul was in prison | 1 (`setting`; the palace at 1:13) |
| Bishops and deacons | 1:1; [[Acts 6:3]], [[Acts 20:28]] |
| “He which hath begun a good work in you” | 1:6 |
| “To live is Christ, and to die is gain” | 1:21–24; [[2 Cor. 5:8]] |
| Suffering for His sake | 1:29 (3:10 links back) |
| “Let nothing be done through strife” | 2:3–4 |
| The hymn; the form of God; the form of a servant; the name above every name | 2:5–11 |
| Every knee and every tongue | 2:10–11; [[Isa. 45:23]] |
| “Work out your own salvation” | 2:12–13 |
| Timotheus and Epaphroditus | 2:19–30 (4:18 links back) |
| Dogs, evil workers, the concision | 3:2–3 |
| Paul's life as a Pharisee | 3:4–6; [[Acts 22:3]], [[Gal. 1:13]] |
| The righteousness which is of God by faith | 3:9, in brief; [[Rom. 3:22]] |
| “The fellowship of his sufferings” | 3:10 |
| “I press toward the mark” | 3:12–14 |
| “Our conversation is in heaven” | 3:20; 1:27 uses a word of the same family |
| “Our vile body” changed | 3:21; [[1 Cor. 15:44]] |
| Euodias, Syntyche and the book of life | 4:2–3 |
| The peace of God | 4:6–7 |
| “Whatsoever things are true” | 4:8; [[A of F 1:13]] |
| “I can do all things through Christ” | 4:11–13 |
| The Philippians' gifts | 4:10–18; [[2 Cor. 8:2]], [[2 Cor. 11:8]] |
| Cæsar's household | 4:22; [[Acts 28:31]] |

## Book-wide conventions

**What in this brief is a lead and not a fact.** Words in quotation marks were copied from the page named. The rest is direction about where to look. None of it goes into a chapter until the writer has read it on a page and given it a ledger row (`STANDARDS.md` §4).

- **Date and place.** `bd-pauline-epistles` [44]–[45] has it from Rome; Judd gives “ca. AD 58–62” and “in prison somewhere” (`judd-epistles-paul` [62], [64]). **Proposed:** every chapter carries the same `when`: “Written in prison, probably at Rome, about A.D. 60–62.”
- **One letter.** Some scholars think that chapter 3 comes from another letter, because of its sudden change of tone. Not raised unless a reader would stop at 3:1–2, and then in a sentence.
- **Opponents.** 1:15–17 (rivals who preach Christ), 1:28 (people outside), 3:2 (those who demand circumcision) and 3:18–19 are not said to be the same people. Don't merge them.
- **Jews and the law.** 3:2–8 is a Jew speaking about teachers who wanted Gentile Saints circumcised. It is not about Jews. “Dung” is what his own advantages are worth *beside Christ*. Say so at 3:2 or 3:8.
- **The Joseph Smith Translation.** `footnotes.mjs` for each chapter gives its changes. Use one where it answers a reader's question, and say what it says and what difference it makes.
- **Greek** only where it pays off (`STANDARDS.md` §3).
- **`christ` sections.** 1: 1:6, 20–21; 2: the hymn; 3: 3:8–10, 20–21; 4: 4:7, 13, 19.

## Contested and sensitive questions

- **2:6, “thought it not robbery to be equal with God.”** Two readings: it was not theft for Him to claim equality, or He did not clutch it for His own advantage. Judd takes the second (`judd-epistles-paul` [65]; `judd-condescension-paul`); `frederick-judd-revelation-paul` [16] has both. Say both in a sentence each, and that either way He was divine before He was born and came down willingly. 1 Ne. 11:16–33; Mosiah 3:5–8; D&C 88:6; 93:11–17.
- **2:7, “made himself of no reputation.”** Literally He emptied Himself. Say what the hymn itself says He took up; don't build a doctrine of what He laid down beyond what a Church source says.
- **Is it a hymn?** Probably: `wayment-hymns`† [18] says the objections are “significant”; `sc-knowhy-694`†. “Many scholars think,” once.
- **2:9–11 and the Godhead.** Isaiah 45:23 is Jehovah's own oath, now spoken of Jesus, “to the glory of God the Father.” [[Isa. 45:23]]; Mosiah 27:31; D&C 88:104; 76:110–111. Confessing Him is not said to be the same as being exalted.
- **2:12–13, “work out your own salvation.”** The approach is Romans' brief. Paul says *work out*, to people whom God is already at work in; not *work for*. President Oaks, “What Think Ye of Christ?” (Ensign, Nov. 1988): open it and quote him. “Fear and trembling” is reverence. [[Isa. 26:12]].
- **1:21–24, death as gain.** Paul's hope for himself, not a wish for the reader. A reader in despair may be here: Paul chooses to stay, because he is needed (1:24–25). Keep the note plain and kind.
- **3:12, “not as though I had already attained.”** Beside “as many as be perfect” (3:15): maturity. [[Matt. 5:48]] has the word.
- **4:2–3.** Two women who “laboured with me in the gospel.” Their quarrel is not explained. Say what they were (fellow workers), and don't guess.
- **4:6, “be careful for nothing.”** It means *don't be anxious*. It is an invitation, not a rebuke to anyone who suffers from anxiety as an illness; if the note goes there, cite a Church source.
- **4:13.** In its place it is about being content in hunger and in plenty (4:11–12), not about success at anything one attempts.

## Restoration connections

Use each where the verse really meets it. D&C 107 with 1:1 (sparingly); 1 Ne. 11 and Mosiah 3 with 2:5–8; Moses 4:1–2 and Abr. 3:27 with 2:5–7; Mosiah 27:31 and D&C 88:104 with 2:10–11; 2 Ne. 25:23, 31:19–20 and Moro. 10:32 with 2:12–13; Alma 29:9 or 26:11–12 with 2:16–17; Alma 7:11–12 with 3:10; 2 Ne. 31:20 with 3:13–14; Alma 11:43–45 and 40:23 with 3:21; Alma 5:58 or D&C 128:7 with 4:3; Alma 37:37, 34:17–27 and D&C 6:22–23, 36 with 4:6–7; A of F 1:13 with 4:8; Alma 26:12 with 4:13; Mosiah 18:27–28 with 4:15–19.

**The site's own notes to read, agree with and link:** [[Ps. 22:27]] and [[Isa. 45:23]] (2:10–11), [[Isa. 26:12]] (2:13), [[Acts 6:3]] and [[Acts 20:28]] (1:1), [[Acts 16:12]]–40, [[Acts 17:2]] (4:16), [[Acts 28:31]] (1:12–14; 4:22), [[Rom. 7:9]], [[Rom. 10:2]] and [[Rom. 10:3]] (3:5–9), [[Rom. 16:7]] (2:25), [[1 Cor. 15:44]] (3:21), [[1 Cor. 16:10]] (2:20–22), [[2 Cor. 1:5]] (3:10), [[2 Cor. 1:9]] (1:19), [[2 Cor. 5:8]] (1:23), [[2 Cor. 8:2]] and [[2 Cor. 8:9]] (2:6–8; 4:15), [[2 Cor. 11:8]] (4:15), [[2 Cor. 13:4]] (2:8), [[A of F 1:13]] (4:8). Search the chapter files for `Philip.` and the verse before writing its note.

## Sources for Philippians

Searched for this brief: `search-lds.mjs` for seven of the letter's words and questions; the *Scripture Helps* chapter; the Bible Dictionary. **Keys marked † are proposed here and not yet in `content/sources.yaml`:** the first writer to use one lists it in the chapter's proposed file under exactly this key, with title, author and pages read from the page.

- **Search `content/sources.yaml` for a work, by its address, before proposing it.**
- **Finder, never cited:** *Scripture Helps: New Testament*, `manual/scripture-helps-new-testament/42-philippians-and-colossians`; its endnotes name the talks and studies.
- **RSC studies opened, by address after `https://rsc.byu.edu/`:**
  - `new-testament-history-culture-society/epistles-apostle-paul` (`judd-epistles-paul`; Philippians at [62]–[67]).
  - `shedding-light-new-testament/condescension-god-according-paul` (`judd-condescension-paul`; the fullest: Philippi and the letter at [11]–[17], then the hymn from [18]).
  - `thou-art-christ-son-living-god/revelation-jesus-christ-paul-presenting-deeper-full-christology` (`frederick-judd-revelation-paul`; 2:6–11 at [14]–[16], [25], [32], [45]–[47]).
  - `thou-art-christ-son-living-god/each-person-has-hymn-creator-savior-hymns` (`wayment-hymns`†, Thomas A. Wayment; [7]–[19]).
  - `new-testament-insights/conformed-body-his-glory` is on 3:21, but the page says the book has not been released for online reading. Don't cite it.
- **Scripture Central:** KnoWhy 694 (2:6–11; `sc-knowhy-694`†) and 693 (4:8; `sc-knowhy-693`).
- **Talks named by *Scripture Helps*, opened only where it says so:** Oaks, “What Think Ye of Christ?” (opened: 1988/10/what-think-ye-of-christ; 2:12 at [38]); Cordon, “Never Give Up an Opportunity to Testify of Christ” (Apr. 2023); Frischknecht, “The Condescension of Jesus Christ” (Ensign, Dec. 2011). Find more by the verse with `search-lds.mjs` and WebSearch.
- **The Church's reference works:** `bd-pauline-epistles` [44]–[51]; Bible Dictionary, “Philippi,” “Epaphroditus,” “Bishop,” “Deacon.”
- **Greek:** `node scripts/greek.mjs philippians <c>:<v>`; Thayer (`thayer`) on the lexicon pages; the text is `greek-nt`; editions side by side at `biblehub.com/texts/philippians/<c>-<v>.htm`.
- **Verse by verse, opened last:** the *Expositor's Greek Testament* (`egt-philippians`†), the *Cambridge Bible* (`cambridge-philippians`†), Ellicott (`ellicott-philippians`†) and Meyer (`meyer-philippians`†) at `biblehub.com/commentaries/<egt|cambridge|ellicott|meyer>/philippians/<c>.htm`. **One key per work, with chapter 1's address, and the chapter's own page in the ledger row's URL.**

## Theme candidates

None chosen. `PAGES.md` decides what earns a page.

## The picture

As for the letters before it: the art director copies the Gospels' `look:` word for word into `visual.yaml` (`content/1-corinthians/visual.yaml` has it) and draws no person. It should not repeat the pictures of the letters before it (an olive tree; sheaf, loaf, cup and mirror; a jar and sown seed; an empty yoke and a fruit tree; a corner of unfinished stone walls with armor). The letter's own objects are few: a chain, a gift carried from far away, a runner's mark, a servant's towel or basin (the last is John 13's, not this letter's).

## Checks while the book is in preview

- `node scripts/check-kjv.mjs philippians`; `PREVIEW=1` build with no warnings; `check-chapter.mjs philippians <n>` for each chapter.
- **One batch:** 1–4 with `lastBatch: true`. Then `batch-finish.mjs` (prefix `PP`), `sole-commentary.mjs philippians 1 2 3 4 --quiet` and `check-content.mjs philippians --repeats`.
- Look for these across chapters: the same `when`; the founding of the church told once; the gift and Epaphroditus told once each; nothing at 3:2–8 that reads as a judgment on Jews; joy not remarked on in every section.
