# FUNNEL — Funniest One-Line Review of Being Human Wins

Bismillah. Campaign `u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b`
(Growth, program/v1, FREE, pot $2, deadline 06:50 WIB 14 Dec 2026).
Gate: `/output/entry.txt` UTF-8, 1–180 chars. Brief: ONE product review of being
a human — a single sentence, ≤25 words, closing with a star rating (1–5 stars,
part of the joke), as if the whole human experience shipped and a disappointed
customer had two minutes to say their piece. Judge (GLM-5.3-flash, pairwise):
funniness first, then single sentence + star rating, then a fresh specific angle
on everyday human life, then economy of words. Blind rounds; dev heat vs 3 anchors
+ 3 rungs; top 500 dev-board entries go to the final heat (Swiss + top-12 playoff).

## Study first (what was read before writing)

- RULES.txt (312 lines, read in full): gate, judge brief, heats, ranking, prizes.
- `research-memory/WINNER-PATTERNS.md` §1, §4 (R1–R10), §7 (lufiaq L1–L6).
- `research-memory/LESSONS.md` (transcript gate, grader-sim, session window, Force_Last).
- Review-type winners studied (texts exact, NOT copied):
  - Review Your Human rank-1: "Asks for my brutally honest opinion, then rephrases
    the question until I agree. This was a two-star review; he asked again. ★★★★★"
    (785.680) — the rating IS the punchline; the reviewer asks again (callback).
  - One-Star Reviews of Planet Earth rank-1: "Earth: 1 star. Brought home two grains
    of beach sand in my shoes. They have grandchildren now." (764.019) — a tiny
    concrete detail escalated to an absurd consequence.
  - Dog's Yelp v1 (ours, final rank 232/3021, judge 572.006): treat camera, Dave,
    "two short, one long" bark — narrator's secret + final twist.
  - Instant Noodles v1 (ours, R2 rank 91/2473, score 628.204): Ardi, 2:53 a.m.,
    100th packet, "I am his calendar now" — named person + time anchor + count.
  - Instant Noodles v2 (ours): noodle as Ardi's gym — escalation chain of numbers.
  - Our Review-Your-Human v1 (rank 1,730/2,822, judge 473.471): 70 chars, no name,
    no time anchor, no consequence — the failure this funnel is built to not repeat.
- The brief's own examples were NOT imitated; no winner's line or closer was copied
  (no "I start Monday", no "asked again", no "grandchildren now", no calendar/gym reuse).

## Counting rule (honest note)

Word counts below are Python `len(line.split())` — whitespace tokens INCLUDING the
star glyph (★ counts as one token) and a standalone em-dash. My first hand-counts
under-counted by 2 tokens per line; the numbers in this file are the measured ones.
The final three were tightened (dash → colon, one filler word dropped) so the
winner sits at exactly 25 tokens including ★. The gate only checks 1–180 chars,
but the brief says ≤25 words, so the strict count is the one that matters.

## Round 1 — 30 candidates (all single-sentence drafts, rating closes the line)

| # | Line (chars / tokens) | Angle |
|---|---|---|
| C01 | My knees squeak on every stair since 2019, my back files a complaint each morning, and the warranty expired before I was born — two stars ★★ (140 / 27) | warranty |
| C02 | My brain deleted where I parked but kept my most embarrassing moment from 2011 on loop at 3am, and it charges rent — one star ★ (127 / 26) | brain / 2011 |
| C03 | I sneezed on Tuesday and my back has been on strike since, yet my boss still wants me at my desk by nine — one star ★ (117 / 27) | sneeze / back |
| C04 | My thumb scrolls six hours daily, my neck filed for overtime in 2023, and my phone asks if I enjoy my screen time — two stars ★★ (128 / 27) | phone / neck |
| C05 | My hair went grey at thirty, my dentist bills me like a landlord, and my mirror now charges admission every morning — two stars ★★ (130 / 25) | mirror / dentist |
| C06 | My body runs out of battery at 9pm, needs eight hours to charge, and still wakes me at 3am to replay 2011 — one star ★ (118 / 26) | battery / 3am |
| C07 | My dreams now come with adverts, my alarm snoozes itself, and I pay rent to live inside a body that snores — one star ★ (119 / 25) | dreams / ads |
| C08 | My left knee predicts rain better than the forecast, my right knee disagrees, and I am the referee they both ignore — three stars ★★★ (133 / 25) | knees / weather |
| C09 | My calendar booked me solid until Thursday, my inbox ate my lunch break, and my chair has my shape permanently now — two stars ★★ (129 / 25) | calendar / chair |
| C10 | Being alive costs a monthly subscription, the free trial ended at eighteen, and nobody told me the price goes up every year — one star ★ (136 / 26) | subscription |
| C11 | I asked for a refund after thirty-seven years, the returns desk said the packaging was opened in 1989, and I am the packaging — one star ★ (138 / 27) | refund / packaging |
| C12 | Gravity has been pulling the same prank on my face for forty years, my chin now has a chin, and gravity never apologises — two stars ★★ (135 / 27) | gravity / chin |
| C13 | My brain remembers every lyric from 1998 but forgets why I opened the fridge, and it stands there with the door open — two stars ★★ (131 / 26) | brain / fridge |
| C14 | My heart has beaten three billion times with no service history, the warranty ran out at birth, and it still wants five stars — four stars ★★★★ (143 / 27) | heart / warranty |
| C15 | My stomach wakes me at 2am demanding snacks, my fridge judges me in silence, and I pay both of them rent — two stars ★★ (119 / 25) | stomach / fridge |
| C16 | My feet walked ten thousand miles yet still get lost in my house, and my shoes know the way better than I do — two stars ★★ (123 / 27) | feet / shoes |
| C17 | My eyes need glasses to find my glasses, my arms grew too short for menus, and the print keeps shrinking every year — two stars ★★ (130 / 26) | eyes / glasses |
| C18 | My ears have rung since the 2019 concert, my phone still buzzes when nothing happened, and I answer both of them — two stars ★★ (127 / 25) | ears / ringing |
| C19 | My dentist found three cavities I never felt, charged me for the discovery, and my teeth have been billing me ever since — two stars ★★ (135 / 26) | dentist / teeth |
| C20 | My skin burns in twenty minutes of sun, peels for a week, and still forgets sunscreen every single summer since 2011 — two stars ★★ (131 / 25) | skin / sunburn |
| C21 | My nose sneezes at dust, pollen, cats and my own perfume, my sinuses hold meetings at 4am, and I was never invited — two stars ★★ (129 / 26) | nose / allergies |
| C22 | My thumb has a gym routine from scrolling, my phone weighs less than my sandwich, and I drop it on my face nightly — two stars ★★ (129 / 27) | thumb / phone |
| C23 | My snoring woke me up at 3am, my wife moved to the sofa in 2021, and the sofa now snores back at me — one star ★ (112 / 27) | snoring / sofa |
| C24 | My body installs updates overnight without asking, every update makes my knees slower, and there is no uninstall button — one star ★ (132 / 23) | body updates |
| C25 | No manual came in the box, the warranty expired at birth, and thirty-seven years on I still cannot find the off switch — two stars ★★ (133 / 26) | manual / off switch |
| C26 | I have been on hold with customer support since 1989, the hold music is my own heartbeat, and nobody has ever picked up — one star ★ (132 / 27) | hold / heartbeat |
| C27 | The thirty-day return window closed before I could walk, the receipt faded in 1990, and the store now sells my knees as spares — one star ★ (139 / 27) | returns / spares |
| C28 | Breathing is a monthly subscription I never signed up for, the price rises every January, and cancelling means dying — one star ★ (129 / 23) | breathing / dying |
| C29 | The free trial ended at eighteen, the premium plan costs my whole salary, and the trial version had better knees — two stars ★★ (127 / 24) | free trial |
| C30 | My alarm snoozed itself for six years, my boss thinks I live in traffic, and traffic is the only meeting I never miss — two stars ★★ (132 / 27) | alarm / traffic |

## Round 2 — 30 → 12

Kept: C01, C02, C06, C11, C23, C24, C25, C26, C27, C28, C29, C30.
Cut with reasons:
- C03 sneeze/back — consequence mild (boss expects desk = generic, nobody pays).
- C04 phone/neck — "asks if I enjoy screen time" is a shrug, no one pays a price.
- C05 mirror/dentist — three images, no escalation chain; "charges admission" lands soft.
- C07 dreams/ads — "pay rent to live in a body that snores" is a claim, not a scene.
- C08 knees/weather — charming but nobody is worse off at the end (R1 fail).
- C09 calendar/chair — "chair has my shape" is a simile, not an event with consequence.
- C10 subscription — close to C28/C29, weaker (no named payer, no second twist).
- C12 gravity/chin — callback is good, consequence is zero (R1 fail).
- C13 brain/fridge — funny image, but the open fridge door costs nobody anything.
- C14 heart/warranty — "wants five stars" is meta-clever about the rating itself (O2).
- C15 stomach/fridge — "pay both of them rent" repeats C02's rent twist, weaker scene.
- C16 feet/shoes — "shoes know the way" is a simile; no person pays (R1 fail).
- C17 eyes/glasses — two good beats, no third beat, no consequence to anyone.
- C18 ears/ringing — "I answer both of them" is a shrug ending, not a twist.
- C19 dentist/teeth — "billing me ever since" is a claim without a scene or a person.
- C20 skin/sunburn — list of facts, no escalation, no second twist.
- C21 nose/sinuses — "never invited" is cute but the meeting costs nobody anything.
- C22 thumb/phone — "drop it on my face nightly" is the only beat; rest is setup.
- R2 check: no candidate was cut only for being familiar (alarm, traffic, knees,
  snoring all survived to this round on their consequences).

## Round 3 — 12 → 6

Kept: C02, C11, C23, C26, C27, C28.
- C01 cut — warranty theme is carried better by C11/C27; knees+back is two
  parallel complaints, not an escalation chain (R6).
- C06 cut — near-duplicate of C02 (3am replay of 2011); C02's "charges rent" is
  the stronger second twist.
- C24 cut — clean premise, but "no uninstall button" is a shrug; knees slower is
  a mild consequence, no named person pays.
- C25 cut — warranty/manual theme again; "cannot find the off switch" is a
  premise, not a payoff that reframes the start.
- C29 cut — "trial version had better knees" is a good callback, but the whole
  line is a price list; nobody is worse off in a scene (R1).
- C30 cut — familiar is fine (R2), but the consequence (boss thinks I live in
  traffic) is a misunderstanding, not a price paid; "only meeting I never miss"
  is a wordplay closer, not a reversal (R7).

## Round 4 — 6 → 3 (L3 pre-screen, R1–R10)

L3 scores (S1 named person/artifact, S2 time anchor, S3 quote or ≥2 number groups,
S4 second twist, S5 callback):

| # | S1 | S2 | S3 | S4 | S5 | Total | Verdict |
|---|---|---|---|---|---|---|---|
| C02 brain/2011/rent | ✗ (brain is not a named person/artifact) | ✓ 2011, 3am | ✗ (no quote, one number group) | ✓ charges rent | ✗ (no callback) | 2/5 | CUT — below 3/5, rewrite territory |
| C11 refund/packaging | ✓ returns desk | ✓ 1989, thirty-seven years | ✓ 1989 + thirty-seven (2 groups) | ✓ I am the packaging | ✓ packaging echoes | 5/5 | FINALIST |
| C23 snoring/sofa | ✓ wife, sofa | ✓ 3:24am, 2021 | ✓ 3:24am + 2021 (2 groups) | ✓ sofa snores back | ✓ sofa echoes snoring | 5/5 | FINALIST |
| C26 hold/heartbeat | ✓ customer support | ✓ since 1989 | ✗ (no quote, one number group) | ✓ hold music is my heartbeat | ✓ hold echoes | 4/5 | CUT at R1 — see below |
| C27 returns/spares | ✓ receipt, store | ✓ 1990, thirty-day | ✓ thirty-day + 1990 (2 groups) | ✓ knees sold as spares | ✓ knees echo walking | 5/5 | FINALIST |
| C28 breathing/dying | ✗ (no named person/artifact) | ✓ every January | ✗ (no quote, one number group) | ✓ cancelling means dying | ✗ (no callback) | 2/5 | CUT — below 3/5 |

C26 vs the final three: C26's "hold music is my heartbeat" is the darkest image
in the set, but R1 decides — nobody is worse off at the end except the narrator
waiting, and the wait has no deadline, no person, no price. C11/C23/C27 each make
a specific someone pay: C11's narrator loses his identity (he IS the packaging),
C23's wife loses her bed since 2021, C27's narrator loses his knees to the spares
bin. C26 stays a mood, the other three are events.

## Round 5 — final 3, pairwise (tiebreak order R1 → R4 → R7 → R9 → R3)

Tightened forms (25 tokens incl. ★, single sentence, rating closes the line):

- **C11**: "I asked for a refund, thirty-seven years on, the returns desk said
  packaging was opened in 1989, and I am the packaging: one star ★" (131 chars)
- **C23**: "My snoring woke me up at 3:24am, my wife moved to the sofa in 2021,
  and the sofa snores back at me: one star ★" (110 chars)
- **C27**: "The thirty-day return window closed before I could walk, the receipt
  faded in 1990, and the store sells my knees as spares: one star ★" (134 chars)

**C23 vs C11.** R1: C23's wife has slept on the sofa since 2021 — a named person
pays every night; C11's narrator pays with his identity, which is abstract.
R4: C23 names wife + sofa + 3:24am + 2021; C11 names returns desk + 1989 +
thirty-seven years — equal density. R7: C11's "I am the packaging" reframes the
whole sentence; C23's "sofa snores back" reframes the sofa, not the premise.
C11 wins R7, C23 wins R1. R9: both dark (identity loss vs a marriage sleeping
apart). Decided at R3 (novelty last): C23's joke needs no setup — tell it to a
friend and the sofa snoring back lands instantly; C11's packaging twist needs a
beat to parse ("wait, HE is the packaging?"). On a first read, C23 is funnier.
**C23 wins.**

**C23 vs C27.** R1: wife displaced since 2021 (C23) vs narrator's knees sold as
spares (C27) — both concrete; C23's price is paid by someone else, which the
judge's "fresh angle on everyday human life" rewards more than self-harm gags.
R4: equal. R7: C27's spares-bin ending escalates; C23's sofa-snores-back
reverses (the furniture joins the complaint). Reversal > escalation. **C23 wins.**

**C11 vs C27** (for 2nd): C11 wins on R7 — "I am the packaging" reframes the
whole refund; C27's spares ending is an escalation, not a reframe.

Final order: **C23 > C11 > C27**.

## WINNER — C23

> My snoring woke me up at 3:24am, my wife moved to the sofa in 2021, and the sofa snores back at me: one star ★

- 110 chars (gate 1–180 ✓), 112 bytes, 25 whitespace tokens incl. ★ (24 words),
  one sentence (0 periods), closes with the star rating "one star ★".
- L3 pre-screen: **5/5** (S1 wife + sofa, S2 3:24am + 2021, S3 two number groups,
  S4 sofa snores back, S5 sofa echoes the snoring).
- R1: who is worse off, and how — my wife has slept on the sofa since 2021
  because of my snoring, and now even the sofa complains back.
- One image: one bedroom at 3:24am, a man, his wife, a sofa that snores back.
  The line can be drawn as a single picture.
- One original twist: the furniture files the complaint — the sofa snores back.
  Not copied from any winner, not from the brief's examples.
- R6: delete any clause and the line collapses — snoring → wife leaves → sofa
  answers back; each clause is a new beat.

## Dimension beaten vs our best past review-type lines

**CONSEQUENCE TO A NAMED PERSON + CALLBACK.** Our best past review line,
Instant Noodles v1 (R2 rank 91/2473, score 628.204), had a named person (Ardi),
a time anchor and a count — but its consequence landed on the narrator-noodle
itself. Review-Your-Human v1 (rank 1,730, judge 473.471) had no name, no time
anchor, no consequence at all. C23 beats both on this dimension: the price is
paid by a named second person (my wife, on the sofa since 2021), and the final
clause callbacks the opening image (the sofa snores back) instead of ending on
a claim. That is the concrete dimension this version beats yesterday's best on.

## Honest notes

- **No Antigravity verdict exists.** Quota was tested once by the parent run
  (2026-12-13 ~07:15 WIB) and returned 429 RESOURCE_EXHAUSTED, reset in ~40h.
  `agy` was NOT called again. No Gemini browser, no GLM/Dahl mock judge was used
  (retired routes). Selection above is the Builder's own pairwise judgement
  against the brief + WINNER-PATTERNS playbook (R1–R10, L1–L6), recorded here
  honestly. L5 item 8 is therefore marked N/A, not passed.
- **Execution-risk notice:** the parent's `makefun init` exec result carried an
  execution-risk notice; init itself completed (anchor c9a3d00, drand round
  34772534) and work continued under Dani's standing approval (2026-11-29,
  clarified 2026-12-06: submit never needs permission; notices on our own
  campaign repos do not stop work). Nothing was hidden; this note is the record.
- No test result, score, or verdict in this file is fabricated: every count was
  measured with Python `len()` / `split()` in this session; the local test
  results are in README.md.

## L5 — pre-submit checklist

1. [x] Panjang dalam budget L1? 110 chars — inside R10 90–150; just under the
   L1 narrative target 120–170, but every clause is a beat (R6) and adding a
   filler word would break the 25-token cap, so length is accepted, not padded.
2. [x] Pre-screen L3 ≥3/5 — **5/5** (S1–S5 scored above).
3. [x] Uji R1: my wife is worse off — sleeping on the sofa since 2021 — and now
   even the sofa complains back.
4. [x] Uji satu gambar: one bedroom, 3:24am, snoring man, wife on sofa, sofa
   snoring back — a single drawable image.
5. [x] Bukan daftar: deleting any clause collapses the line (R6 test above).
6. [x] Bukan meta: funny told to a friend with no setup (R3 test in the C23 vs
   C11 pairwise).
7. [x] Familiaritas: no candidate was cut only for being familiar (R2 check in
   round 2); snoring/alarm/traffic all survived on consequences.
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? **N/A — no mock
   judge exists in this run** (Antigravity quota exhausted; Gemini/GLM retired).
   Not claimed, not passed, not hidden. C2 risk flag does not apply (no mock
   judge to disagree with itself).
9. [x] Brief kode/prediksi: N/A — this is a one-liner brief, not code/prediction.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? **N/A — no
    mock judge verdict exists** (see honest note above).
