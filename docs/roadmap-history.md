# Roadmap History — the append-only record

> ## ⚠️ READ THIS FIRST — THIS FILE IS NOT THE BACKLOG
>
> **The live backlog is [`ROADMAP.md`](ROADMAP.md). This file is history.** If you are looking for what
> to work on, you are in the wrong file.
>
> ### The two rules that make this split work
>
> 1. **This file is APPEND-ONLY and PAST-TENSE.** Entries are records of what happened on a date. You
>    may add a dated correction *below* an entry; you may not rewrite one to describe the present.
> 2. **Nothing here is a statement about today.** An entry saying something "is broken" means it was
>    broken *on that date*. Check the source before acting on any claim in this file.
>
> ### Why the split exists (2026-09-16)
>
> A five-lane audit of the then-1765-line ROADMAP found the same defect over and over, and all five
> lanes named it independently: **an item's status was asserted in two or more non-adjacent places, and
> the file's order gave no way to tell which was current — because the newest statement was not the
> lowest one.** The document was chronological *within* sections but not *between* them, so a September
> lane-result at line 316 closed July bullets at lines 1458 and 1607 that still read as open work.
> **Reading top-down and reading bottom-up produced opposite answers.**
>
> Concretely, that shape cost real work. Line 30 said the game was unmerged on a feature branch while
> line 289 said it ships from `main` on every push — two sentences 259 lines apart that could not both
> be true, and the wrong one came first. A "components have no research page" blocker was written by
> one lane of a wave while a sibling lane in the *same wave* was landing those pages. A ✅ heading sat
> over prose left in live present tense. A security entry preserved, as "the key insight worth keeping",
> reasoning that had been deleted as a defect the next day.
>
> The root cause in one line: **this document recorded events, but the claims inside those records kept
> describing the present.** Where an entry says "is", it decays. Where it says "was, on 2026-09-13", it
> does not.
>
> So: completed work lives here, in past tense, untouched. Open work lives in `ROADMAP.md`, where **a ✅
> is a bug** — if it is done, it moves here.
>
> ### Ordering: NEWEST FIRST
>
> Append each new record directly **below this header**, above the previous one. This is deliberate and
> it is the fix for the defect that caused the split: in the old file the newest statement was *not* the
> lowest, so reading bottom-up found July claims that September had already closed. Newest-first means
> the first thing you read is the most recent thing that happened.
>
> *Everything below the archived divider is the ROADMAP as it stood on 2026-09-16, preserved verbatim. Nothing was deleted in
> the split, so if you believe an open item went missing from the live backlog, search this file for it.*

---

## 2026-09-18 — the moth card, and the Y2K clock settled on evidence

### The `moth` card at Level 11 — and the claim it deliberately does not make

Built per Trevor's idea: the card is the egg's **discoverability**, which is what let the moth stay
mouse-only. `moth` / **THE MOTH IN THE MACHINE** / 1947, ending *"One is loose in this arcade, too."*
`TOTAL_CARDS` 75 → 76. Verified in play by seeding L11's other seven cards as collected so the picker
had to choose it: `CARD 9 OF 76`, zero console errors.

**⚠️ Trevor's stated framing was the one thing the sources refuse, and the research pass said so.**
He asked for *"a nod to the origins of software defects being named 'bugs'."* The moth did **not**
coin the word: Edison used it in 1878, an 1889 *Pall Mall Gazette* piece carries it, and **Webster's
had defined "bug" as "a defect in an apparatus or its operation" by 1934** (CHM, IEEE Spectrum, JSTOR
Daily, all fetched). The logbook's caption — *"First actual case of bug being found"* — is a **joke
about an existing word**: the first actual bug FOUND, not the first use of the term.

**"First software bug" failed twice over.** The Harvard Mark II was electromechanical — *"constructed
with high-speed electromagnetic relays"* — and JSTOR Daily calls the moth *"a mechanical obstruction
rather than a software bug."* Not first, and not software.

The shipped sentence asserts neither: a moth jammed a switch and somebody kept it. **Not cardable and
recorded as such:** "first software bug", unqualified "first computer bug", any named finder,
"Panel F, Relay #70", the four-inch wingspan.

**A new contradiction found and pinned:** the Computer History Museum's **1947 timeline page** says
Hopper *"records"* the bug, while CHM's own **This Day in History** page for the same event says only
that she *"was present and made the incident famous."* Both fetched. The timeline page is now cited on
the wiki **explicitly as a contradiction**, so a later pass cannot mistake it for new evidence
upgrading the attribution. The Smithsonian's *"probably not Hopper's"* remains the tiebreaker.

L13's `grace` card was re-checked and **needs no change** — it is correctly about Hopper's
popularising role. L11 owns the artifact and the day; the boundary is pinned on both wiki pages.

### The Y2K clock keeps `11:59 PM` — and now for a sourced reason

Trevor leaned toward keeping it and asked for grounding. The grounding arrived and the **wiki was
corrected to match the game**, not the other way round.

**The load-bearing fact: the clock cycle was a property of the LOCALE, never of the screen.**
Microsoft's own `time` reference — *"Depending on the Country/Region selected, time is displayed in
the 12-hour format or the 24-hour format."* So the DOS/Windows command line had **no 24-hour
convention of its own**; it inherited the OS locale like everything else. That was the specific belief
worth testing, and it is false for that family. Windows names the 12-hour case by name
(`LOCALE_ITIME` `0` = *"AM/PM 12-hour format"*), and Unicode CLDR places the US in the `preferred="h"`
group.

**The argument that actually settles it is internal consistency:** `12/31/99` is already a US-format
date, and **date order and clock cycle live in ONE locale record** on both platforms — Microsoft's
single `country` setting, Apple's `'itl0'` struct holding `dateOrder` and `timeCycle` together. So
`12/31/99 23:59` is the one combination a machine of that era would never produce by default.

**The counter-case is recorded rather than buried:** a real *Unix* console tailing logs would read
`23:59` (RFC 3164: syslog's hour is *"a 24-hour format… between 00 and 23"*). The 24-hour convention
belongs to **Unix**, not to "terminals" generally. **If Level 20's terminal is ever re-framed as a
Unix box rather than the room's PC-lineage console, the recommendation flips** — and `easter-eggs.md`
now says so.

**Honest limits, stated on the page:** the literal Windows 95/98 en-US out-of-the-box string is a
strong *inference* from the mechanism and locale model, not a quotation — no Microsoft page fetched
states it. Mac OS 8/9's US default is documented as a mechanism but its default is unconfirmed (two
sources 403'd). BIOS conventions were not researched.

**The old justification is gone.** `easter-eggs.md` had said the 12-hour form was *"era-correct for a
US late-90s monitor"* — the builder ratifying its own note. The conclusion survived; the reasoning was
replaced with evidence, and with the case that would overturn it.

New page: `research/wiki/tech/time-display-conventions-1990s.md` (10 refs, all fetched).

---

## 2026-09-18 — the moth stays mouse-only, and earns a card

**Trevor:** *"keep as a hidden Easter egg with the mouse — it will delight the younger ones just flying
around and landing on arcade tops. For older ones that get exploratory and want to interact they can
click on it."*

**This resolved a pedagogy objection rather than overriding it, and the reasoning is worth keeping.**
The 2026-09-16 audit had flagged the egg against `research/wiki/pedagogy/keyboarding-readiness.md` —
*"6–8-year-olds manage 'simple keyboard use,' **9–12-year-olds manage complex keyboard/mouse
coordination**… the interface must not add precision demands on top"* — against a player aged 4–8 and
a **9-pixel** click target whose own code comment already flinches (`MOTH_HIT_R = 9; // generous …
(small hands)`). The orchestrator had recommended adding a keyboard path, citing the same page's law:
*never ask a small hand for precision it does not yet have*.

**That objection only bites if VALUE IS GATED BEHIND THE CLICK.** Under Trevor's framing it is not: the
moth is an **uncounted** egg, so the young child gets it as ambient delight — it flies, it lands on lit
cabinets, and missing it costs exactly nothing — while the click is a bonus for an older child who goes
looking. Discoverability moves to a history card instead of to the input. No keyboard twin needed.

*The general form, worth remembering: a research finding about INPUT difficulty only applies where the
input is REQUIRED. Check whether the thing is load-bearing before redesigning it.*

**Follow-on work (open, tracked in the live backlog):** a `moth` card at Level 11 — verified as the
first level that can spell it, word free — whose text nudges toward the egg. Two traps recorded for
whoever writes it: the moth did **not** coin the word "bug" (it predates 1947 per the Computer History
Museum; the logbook's caption is *"first actual case of bug being found"* — the first bug FOUND, not
the first use of the word), and it must not retell the Level 13 `grace` card, which is correctly about
Hopper's *popularising* role rather than authorship.

---

## 2026-09-18 — the card gets a voice, Free Play says what it is, the picker holds still

⚠️ **The builder lane died mid-run** (the machine slept during its audio probe) and its report was
lost. Per swarm-playbook §5 the first move was to **diff reality rather than re-run** — all three
items were already on disk. *Work lost and report lost are different things, and this was the second.*

### The history card had no sound — now it does

`js/audio.js` exported nine sounds — `correct`, `wrong`, `coin`, `levelComplete`, `start`, `timeout`,
`bonusQuarter`, `gameOver`, `modemChirp` — and the reward ritual the whole collection is built around
was **the only beat in the game with no voice**. `Audio.historyCard()` is a procedural paper-lift
(noise burst through a rising bandpass) plus a settle tap, trimmed to the same 0.06 neighbourhood as
`coin()` — a reward, never an alert — timed to the existing 0.4s `cardDrop` animation. Fired AFTER the
reveal, so it can neither delay nor gate the card (the One Rule).

**⚠️ The lost report cost a real gap, caught by checking.** The brief named THREE reveal sites and the
builder owned only two; `js/hardware/hub.js` `drawCard()` — THE HARDWARE's canvas card — had no call
and would have been **the one place in the game a card lands in silence**, which is the exact
asymmetry the sound existed to remove. Added by the orchestrator.

**Verified without ears**, by instrumenting `createOscillator` / `createBufferSource` / `createGain`:
`historyCard()` schedules **3 oscillators, 1 buffer source, 5 gains**; with sound OFF it creates
**zero nodes** — genuinely silent, not merely muted. ⚠️ **Nobody has heard it.** `playtest.md` says a
~60-second human check is the only real verification for audio; filed as open.

### Free Play now says what it is

Pressing `F` toggled a mode whose two defining properties were never stated. The act label now reads
**`FREE PLAY · EVERY KEY · FULL SENTENCES · LIVE WPM · ACT 1 · THE ARCADE · 1976–1982`** — verified on
screen at 1280×800, one line, no overflow.

**Deliberately NOT a KNOW YOUR KEYS screen.** Anyone reaching Free Play has seen that screen for every
level they unlocked, and `onboarding.md` is firm that the opening finger guide is the game's **one**
unprompted hint. The complaint was the label, not a missing screen.

### The slot picker keeps creation order

Decision recorded in `js/ui/screens.js` where the list is built: the picker is a family's list of
people, and last-played ordering means a child's row moves when a sibling plays — the position they
learned to aim for shifts under them. Stability is a kindness at five. No behaviour changed.

*(WOPR-with-no-slot: `js/main.js` already calls `ensureGameForBypass()` "so the card — and Act 7's
ghosts — have somewhere to land". The lost report means this was never verified by play; it remains
plausible-but-unconfirmed and is NOT claimed as done.)*

---

## 2026-09-16 — decisions 1, 5 and 8

### 1 — "PHASE" is a synonym for act. Closed.

Trevor named three scopes — *"act/wing/phase cards"* — and two of them exist. The spec lane had
explicitly **refused to guess** and recorded a working assumption instead (`act-exclusive-cards.md`
risk table); that refusal was right, and it is what let the question be closed cleanly rather than
discovered wrong later.

**Closed as a synonym.** The reasoning, beyond Trevor's call: the two banks that exist already cover
the two real axes — **where you are** (wing) and **which era** (act). A third scope needs a third axis
and nobody could name one. And the timing argues the same way: `ACT_CARDS` holds 4 of a planned 20
(Acts 2–5 are empty), so building a fourth bank now would repeat the exact shape of journal **F32** —
a mechanism shipped ahead of its content, where the emptiness hides every hazard. If a genuine third
axis ever appears it can have its own spec then.

### 5 — Survival stays a neutral settings row. Closed.

The question was whether Survival should move behind the parent framing the BLOCKED WORDS editor now
uses. **No** — they are different categories, and conflating them would contradict a stated tenet.

`product.md` (2026-09-13) lists Survival alongside EXPERIENCE and word length as *"the only way the
game gets harder"*, and §Word Length says the game must **age with the player** — *"arcades were always
for adults just as much as kids."* A twelve-year-old choosing Survival is that design working.
BLOCKED WORDS is parent-framed because it is a **safety** control a child should not edit; Survival is
a **difficulty** choice a child may legitimately make. Survival is already protected by the rule that
matters: opt-in, never the default, and wrong keys still cost nothing.

### 8 — the word-bank review: done as an audit, not commissioned. Closed with findings.

The open item asked whether to commission an educator review. **Not as a commission** — the Dolch/Fry
literature pass already exists and is cited (`research/wiki/pedagogy/decodable-word-lists.md`), and it
supplies a testable criterion: **3–5 letters, phonetic, decodable**, with the design goal being *"a
child recognizing and reading the word they just typed."* Applying that criterion is an audit, and it
found things without needing a specialist.

**Measured across Levels 4–10** (words only, drills excluded): average length climbs 4.2 → 5.4 and the
count of >5-letter words climbs 2 → 15. **Most of that is legitimate** — `product.md` says words
expand *"gradually in complexity"*, and long words are deliberate content for the MAX WORD LENGTH
difficulty lever, so a blanket length complaint would be wrong.

**What is NOT explained by that, and is filed as open:**
- **`alfalfa` at Level 4** — the *first* word level, the one place 3–5 letters matters most. A
  7-letter forage crop, in the pool purely because `asdfghjkl;` can spell it.
- **`widower` at L9** — adult by **register**, not difficulty: a bereavement word in a children's game.
- The adult-register cluster `fissure`, `stature`, `dietary`, `prosperity`.

**The root cause is the same shape as journal L49:** a word gets into a pool if the key set can SPELL
it, and "can a child read this?" is never asked separately. Spelling is the constraint; reading level
is the goal; only one of them is enforced.

**Fixed immediately (objective, not a judgement call):** `theatre` → **`theater`** at L8. The bank is
American throughout — `math`, `program`, `color` — and two British spellings were already normalized
earlier the same day. A sweep of all 875 pool tokens across 25 levels found this was the only one left.

**What would still genuinely benefit from a human:** whether the per-word flags above are right is a
judgement call, and the best instrument for it is watching a real child read them — which
`product.md` says is how this game was built in the first place. If an outside read is ever wanted,
one session with a reading teacher over the Level 4–8 pools beats a full review.

---

## 2026-09-16 — decisions 4 and 10: the blocked-words promise, and the number levels

### 4 — the BLOCKED WORDS promise was false; it is now true

`index.html` told a parent **"WORDS YOU ADD HERE NEVER APPEAR IN THE GAME."** Two of the four
surfaces enforced the parent's list; the Act 6 IM-friend and the hand-written curriculum did not.

**The two gaps were not the same gap, and that is the whole finding.**

- **The IM-friend was an oversight** — and the one surface most able to say something unexpected,
  because it is an LLM writing free text to a child. Fixed: `js/chat.js` now screens the reply through
  `hasBlockedWord` before returning it. It **must** be client-side: `settings.blockedWords` is kept
  100% local by security.md rule 6, so the server (`chatOutputOK`) structurally cannot see it. A hit
  returns the documented model-unavailable signal, so the friend takes its normal nap — no error, no
  stall.
- **The curriculum exclusion is permanent and deliberate.** A parent's list is additive and
  unvalidated against `js/levels.js`. If a parent blocks `dad`, honouring it literally would strip a
  Level 4 word, and enough such blocks could leave a level unwinnable. **The One Rule outranks the
  promise** — *"the game should only ever stop a player's flow with joy, never with punishment."*
  Generated content is different precisely because dropping a word there costs nothing; the pool
  refills.

So the honest split, now written into security.md rule 7 with a surface table: **the parent's list
governs everything the game WRITES; the floor governs everything the game SHIPS** (INV-105).

New on-screen text, verified by opening the screen: *"BLOCKS EVERY WORD THE GAME MAKES UP — AND YOUR
FRIEND'S REPLIES. / LESSON WORDS ARE HAND-PICKED AND CHECKED SEPARATELY. / THIS ONLY MAKES PLAY SAFER
— THE BUILT-IN LIST IS ALWAYS ON."* Three tests added, including one that fails if the absolute
promise ever comes back.

### 10 — the number levels: the recommendation changed once the evidence was read

**The orchestrator's initial recommendation was "keep the meaningful tokens, cut the mechanical ones",
and it was wrong.** Reading all five pools in full showed each is already ~⅓ pure-digit drills
(`56 65 556 665 5656`), and the word+digit tokens are that cabinet's own vocabulary — SimCity at L16,
GoldenEye at L17, Age of Empires at L18, FF7 at L19. They also teach a real skill that was underrated:
moving hand-to-number-row-and-back mid-word.

**The actual gap was different.** `levels/act4.md` promises *"equations, addresses, dates, phone
numbers… Type your age. Type the year."* — and **none of it existed**. Equations are impossible before
L21 (`+ - =` are not taught yet), but **dates via `/` and large numbers via `,` were available all
along** and simply had not been used.

Added, each justified by its own cabinet: L16 `5,656` `65,566` `5/6` `5.5` (SimCity counts populations
and budgets); L17 `747` `7/4` `4/7`; L18 `3,838` `3/8`; L19 `2,929` `9/2`; L20 `1/1` `10/10` `007`
— `1/1` being the epoch's own date beside L20's existing `1970` card, and `007` becoming typeable only
here, two acts after its own cabinet. Trimmed exactly one redundancy: `sim5`/`sim6` alongside `sim56`.

Nothing was gutted. Verified by playing L16, L17 and L20 to a real win — all winnable, zero console
errors.

---

## 2026-09-16 — per-wing collection shelves

**The defect:** the gallery rendered `allCards()` → `HISTORY_CARDS` only, while the slot picker's ★
counted every id across all three banks. Eight cards (4 `WING_CARDS`, 4 `ACT_CARDS`) were earned,
counted, and browsable nowhere — a child could earn THE APPLE IIe, watch the star tick up, and never
see the card again. `crossRefCards()` had been built and unit-tested for exactly this and was called
from no UI file.

**Trevor:** *"Give each wing its own shelf."*

**Built:** `collectionShelves()` (pure) in `js/ui/screens.js`, a scrolling shelved gallery
(`#collection-shelves`), keyboard scrolling in `js/main.js`'s `case 'collection'`, and fade-band
edge markers. Each shelf's count is scoped to its own bank via `bankProgress` — never a shared
denominator. A shelf renders only when its cards are reachable for that save (the wing's own
`unlockLevel`, `ACT_CARD_UNLOCK_LEVEL` plus that act's first cabinet) **or** the save already holds
one. Unfound cards stay `???`.

**Shelf shape — one shelf PER ACT, rendered only when that act has cards.** Not a bank-wide "THE
ROOMS" shelf, which would print `n / 20` and destroy the `◆ n / 4` per-act target that is the layer's
whole replay driver (`act-exclusive-cards.md` §5.5). Emptiness gates rendering, so Acts 2–5 appear by
themselves as their cards are authored, with no code change.

**Renamed `THE ARCADE` → `THE CABINETS`** for the curriculum bank (orchestrator, after looking at the
rendered screen). Act 1's own room is THE ARCADE, so once act shelves existed the gallery printed the
same words twice meaning two different things. A deliberate divergence from `hardware-wing.md`
§5.4.4's literal string, which predates act shelves; `act-exclusive-cards.md` §5.4's `ACT n · <room>`
is untouched. THE CABINETS is also more accurate — every card in that bank is earned at one of the 25.

**Three defects found by PLAYING that no assertion would have caught:**
- Reopening the gallery came back scrolled 269px down — `scrollTop = 0` is a silent no-op on a
  `display:none` element, so the browser restored the old offset.
- The `▼ MORE BELOW` marker never appeared at all, same `display:none` cause (measuring 0/0).
- **`▣` and `◆` — the glyphs both specs ask for — are not in Press Start 2P.** Measured in the real
  page (a covered char is exactly one em); they fell back to a smudge and a single dot at 9px.
  Shipped as `★` / `◼` / `♦`, all measured-covered. Journal **O11** again.
- Also measured: `offsetWidth - clientWidth === 0` — the platform scrollbar is a zero-width overlay
  and is **no affordance at all**. The fade bands and keyboard scrolling carry it.

**INV-106** landed. ⚠️ It was proposed as "INV-101/102 (next free)" — both taken (the act-card gate and
the act-card hang guard). Exactly the race STRATEGY.md §"Reserving INV numbers" warns about. It
generalises **INV-100** from the reveal overlay to the gallery, and exists because the narrower
version was not enough: INV-100 fixed `CARD 63 OF 60` on the completion card, and the gallery then
shipped the same mismatch one layer up. **Fixing a mismatch at one surface is not fixing the
mismatch.**

Tests: 19 unit + 4 integration; `make test-fast` 427/0.

---

## 2026-09-16 — the roadmap audit, and the split that came out of it

**Five read-only lanes audited all 1693 lines** of the then-single ROADMAP against source, partitioned
by disjoint line range, barred from browsers and the test suite (static evidence only). Framing given to
every lane: *a ✅ heading is a claim, not evidence*; *FALSE-DONE outranks STALE-DONE*; *a code comment is
a claim, the code next to it is evidence*.

### What the audit found

**The structural defect, named independently by all five lanes.** An item's status was asserted in two
or more non-adjacent places, and the file's order gave no way to tell which was current — **because the
newest statement was not the lowest one.** A September lane-result at line 316 closed July bullets at
1458 and 1607 that still read as open. Line 30 said the game was unmerged on a feature branch while line
289 said it ships from `main` on every push. Reading top-down and bottom-up produced opposite answers.

**The highest-stakes finding:** `main` had not moved since **2026-07-28**; **60 commits** sat unmerged,
and §1.1 was tracking `act5-full-circle`, which had been fully merged the whole time. Since Pages deploys
`main` on every push, everything since July — Act 7, THE HARDWARE, adaptive pacing, nine easter eggs,
twenty cards — was invisible to players while the entry read like housekeeping.

**A live player-facing defect:** the collection gallery rendered `allCards()` → `HISTORY_CARDS` only,
while the slot picker's ★ counted every id across all three banks. 8 cards were earned, counted, and
browsable nowhere. `crossRefCards()` was built and unit-tested for exactly this and called from no UI
file.

**A safety-doc contradiction:** `security.md` rule 7 claimed the blocklist floor was *"the single
definition every path enforces"*. The hand-written curriculum shipped **L6 `dead`, L7 `drug`, L17
`gun47`** — all on the 53-word floor. Act 7's own `words.js` already banned `dead`, so the *generated*
side excluded a word the *curriculum* served.

### Corrections landed

- **`scripts/feature-map.json` declared `capture-cards.js` BROKEN four times** — the machine-readable
  file agents consume, while the script ran clean twice that day. Retracted. (The two human-facing copies
  had been fixed; the agent-facing one had not.)
- **A security reasoning trap:** F1 preserved *"substring matching is only safe on a single generated
  word"* as "the key insight worth keeping". `security.md` had recorded it as a **defect** the following
  day (it blocked `altitude` for containing `tit`). Boxed as retracted.
- Photo licensing corrected (the Elektronika 60 is Vahram Mekhitarian CC BY-SA 3.0, not Evan-Amos public
  domain; **the wooden TV has no photograph at all**, against the section's own rule). L24's victory,
  the ten-egg menu, ghost-car research, and word-blocklist routing all struck as done. Two research-vault
  pages corrected (`y2k-bug.md` called a shipped egg "proposed-but-unbuilt"; `decodable-word-lists.md`
  quoted a superseded "Level 3" word rule).
- **Orchestrator's own errors, corrected:** the victory-duration sweep said five themes and named
  `fighter.js` as L12 — it is **six**, `fighter.js` is **L4 Galaga**, and **`pokemon.js` (L15, the FULL
  KEYBOARD UNLOCKED milestone)** was missed because the sweep tested `grep -q return` and pokemon opens
  with a bare `if (victoryMode) return;` guard. CLAUDE.md said 75 and then 61 three lines later.
  *Two separate verification attempts that day were wrong for the same reason — `grep -c` counts lines,
  and a field name was guessed rather than read.*

### Decisions taken (Trevor)

1. **The eighth key keeps its anonymity** — *"Let's keep it this way."* `CLAUDE.md`'s never-say-semicolon
   rule and INV-29 stand. Measured while answering, and worth keeping: **`;` is the ONLY symbol whose
   name lags its key** (key L4, "semicolon" spellable L13) — every other symbol's name is already
   spellable when the game teaches the key, and all 21 Shift-symbol names are spellable before L24. The
   mystery key is not arbitrarily withheld; it is the one key a child cannot spell the name of when they
   meet it.
2. **`dead`, `drug`, `gun47` are not curriculum content** — removed (pools 42/44/31, winnability
   untouched); `act2.md`'s Level 6 word list corrected; **INV-105** added, which greps every curriculum
   `pool`/`intro` token against the floor on every `make test-fast`. Mutation-tested both directions.
   *The transferable point: every blocklist test guarded a generated path, because generation is what
   felt risky. The hand-written list felt safe precisely because a human wrote it.*
3. **Each wing gets its own collection shelf** — built separately.
4. **Split the backlog** into a live file and this append-only history.

### The split

`docs/ROADMAP.md` went from 1833 lines to **219**: open work only, present tense, every item carrying
`path:line` evidence, plus eleven open decisions written as one-sentence questions. Everything else moved
here verbatim.

**The doctrine change matters more than the split.** `swarm-playbook.md` §6.3 had said *"strike completed
items WITH results"* — **that instruction is what created the problem.** The ✅ was almost always honest;
the prose underneath it was left in live present tense. The rule is now: an item lives in exactly ONE
file, finishing something means DELETING it from the live backlog and appending a dated record here, and
**a ✅ in the live backlog is a bug.** Mirrored into `CLAUDE.md` and `tech.md`.

### Still open at close

Per-wing collection shelves were in flight when this record was written — see `ROADMAP.md` §1.4.

---

# (archived) Roadmap & Outstanding Work

> ## ✅ WAVE OF 2026-09-14 — RECONCILED (four lanes, all landed)
>
> | Lane | Result |
> |---|---|
> | A · components | 7 new `research/wiki/tech/` pages, each ending in `## Card-ready facts`. **Refused to write the card I asked for**: could not confirm null-modem as the 1995 two-PC method, narrowed the page instead of guessing |
> | B · machine art | Drawing references for all five remaining machines on `console-hardware-silhouettes.md`. **Found the positive answer to A's gap independently — 10BASE2 coax + BNC T-connectors.** Licence-verified 8 photos it had no tool to download; orchestrator fetched, re-checked licences, resized, committed and OPENED them (vault now 26 files) |
> | A2 · citation pass | Non-Wikipedia sources added to 5 of 7 pages. **Corrected the CD-ROM arithmetic** (~451 → ~462 floppies; "1.44 MB" is a mixed-unit figure for 1440 KiB). **Traced a Wikipedia footnote to its source and found it did not contain the claim** — the LCD 2003 date is now flagged singly-sourced rather than silently promoted |
> | C · act cards | `docs/specs/act-exclusive-cards.md`, rewritten twice — once around Trevor's "after the whole keyboard" inversion. **Measured that only 7 of 59 cards sit in their own act's era** (Act 1: 0/4, Act 3: 0/22), the finding the whole feature rests on. **Found `CARD 63 OF 60`**, a latent bug in code shipped that morning |
>
> **Two corrections the wave forced into shipped work:** `hardware-wing.md` §0.3's component card for the
> two-PC station (NULL-MODEM CABLE → NETWORK CARD + BNC COAX), and the card counter (INV-100).

## Keystroke Kingdom — living backlog

*Captured 2026-07-11 at the end of the Act 5 / Free Play / Settings / Graphics build session.
Everything below is discussed-and-agreed direction or discovered-and-deferred work.
Update this file as items land or change; each item notes where the detail lives.*

*2026-07-11 (later): citation pass completed across all research/ files — every claim now
carries 2-4 verified sources with [fetched]/unverified labels and per-file "Corrections from
citation pass" sections. Player-facing fix applied: the Level 13 Grace Hopper card no longer
says she taped the moth herself (Smithsonian object record). Also corrected: MTT 1992,
Z-rarest-not-Q (levels.md), Adventure hidden-1979/shipped-1980, ENIAC programmer names,
pinball NOVICE/EXPERT switch claim debunked (tiers stay, justification removed). RESOLVED:
levels.md's Myst claim now correctly credits Apple Macintosh Quadras + StrataVision 3D
(the SGI-workstation pipeline belongs to Riven, 1997, and to DKC at Level 14).*

**Current state:** all 25 levels playable end-to-end with act cinematics, Free Play,
Survival (opt-in), history cards, easter eggs, and era-progressive graphics — all on the
`act5-full-circle` branch. **Not merged to main** until Trevor's playthrough approves.
**Status declaration (Trevor, 2026-07-12): this is no longer a prototype — the browser
build IS the game.** tech.md and CLAUDE.md updated to match; "prototype" survives only
as the historical Phase 1 name and in journal history.

*2026-07-11 (evening): journal-debt swarm COMPLETE — all 8 lanes done, smoke-verify
passed 26/26 level+flow assertions with zero regressions. Landed (uncommitted, working
tree): returning-player persistence (§1.2 → built), fighter.js Galaga redraw, keyboard-
geometry unification (hud.js single source), a11y-audit artifact fixes, shared Playwright
helper (`scripts/kk-playwright.js`), levels.md re-split + 40k hook enforcement (journal
F21 closed), theme dead-code sweep (5 files, journal L24), Survival×Free Play QA'd
end-to-end (all tiers pass; wrong keys cost nothing, mercy quarter works, warm game
over). Go binary rebuilt + dev server restarted. New follow-ups from the swarm: §3
"Swarm follow-ups" below.*

---

*2026-07-19: **History Cards 2.0 + Save Slots + Collection** (uncommitted, working tree).
Trevor: the kids love the cards — so expand them and reward replay. Landed:
(1) **Card bank 17 → 41 → 54** (+1 secret = 55 total), every level carded, **multiple per
level** as a rotating POOL; each play guarantees ONE card (`pickGuaranteedCard`, prefers
uncollected, per-slot rotation) — a Skulltula-style collect-them-all loop. Flat/id data model
(`js/history-cards.js`), each card attached to its EARLIEST-typeable level (verified: 0
untypeable, all at strict earliest). Content citation-verified by arcade-historian
(research/computing-history-moments.md "17 → 41", 21 new wiki pages). **2026-07-27: +13
hacker/phreak/underground cards** (war dialing, trashing, Legion of Doom/Masters of Deception,
phone phreaking, Hacker Ethic, spam origin, first BBS, Hacker Manifesto, Phrack, cyberpunk,
acoustic coupler, 2600 magazine) — research/hacker-culture.md + 14 new wiki pages,
"curiosity, not crime" framing.
(2) **Save slots** — ANY NUMBER of independent saved games (no cap; `js/slots.js`,
`kk-slots` = growable dense array), a "CHOOSE YOUR GAME" picker (rows + a "＋ NEW GAME" row)
replaces the single continue screen (retired); per-game name + progress + cards + rotation;
legacy single-save auto-migrates into the first game. main.js progress/card helpers delegate
to the active game.
(3) **Collection gallery** (`collection` screen, C from picker) + per-game ★ found/total
counter. (4) **`joshua`** added as a WOPR magic word + a SECRET WarGames card collected by
any WarGames phrase (Trevor request). Screens validated in-browser (slots/collection render,
zero console errors). Docs reconciled (product/onboarding/tech/security/easter-eggs/CLAUDE).
Tests: test-engineer rewrote the suite (history-cards flat/id + slots isolation/migration +
earliest-typeable + rotation INVs; game-driver seeds kk-slots now) — test-fast 220/0. It
surfaced TF-S1 (`ensureMigrated`'s first localStorage.getItem was unguarded → would throw at
boot in private-browsing mode); FIXED (try/catch guard) and its todo promoted to a passing
regression test. Settings "ERASE EVERYTHING" is now an honest factory reset (`Slots.eraseAll`
wipes all games); the picker's X erases one game (`eraseSlot`). Integration suite re-run
pending a clean pass. Follow-ups: §3 below.*

---

*2026-07-12 (day): second + third waves COMPLETE — all landed, uncommitted:
(1) **Level 8 unwinnable — FIXED per Trevor's gameplay design** (journal F23 closed):
tetris win = ≥8 letter sequences AND ≥4 rows, latching exactly on a row-clear; optimal-
but-organic piece placement; adventure overflow WIPE vs authentic survival fill;
accurate NEXT preview; main.js getNextPattern() past-pool draws now persist (no more
display/judgment desync). Verified: 2× recorder gold runs exit 0 / rejectedPresses 0,
6000-run simulation clean, survival + wipe paths confirmed. **Reachability audit of all
24 other themes: none at risk, none fire between-beats.**
(2) **Replay option (new feature)**: complete overlay gains dim "PRESS R TO REPLAY";
survival game-over reworded to matching two-tier PRESS SPACE TO REPLAY / ESC FOR THE
ARCADE. Card not re-awarded on replay, furthestLevel never regresses, no hidden-phrase
collisions (F13 grep), zero console errors.
(3) Recorder overhaul (F24 closed): re-read-before-every-press, stall watchdog +
desync detector (exit 3, video finalized as evidence), observed-only telemetry, Shift
chords (L24 was never typeable by the old recorder), and THREE modes: full game,
--single-level=N (25-way parallel), --act=N (5-way parallel, cinematic-ownership
convention). `.claude/agents/game-player.md` carries scope-first + per-level-win-QA
doctrine (journal L30).
(4) Fullcircle cinematic redesigned per transitions.md (recognizable montage vignettes,
lit arcade as a real room, spec-violating ACT 5 title card replaced by the READY/TYPE
YOUR NAME callback); layout-collision artifact fixed.
(5) Screenshot library restructured BY GAME SURFACE (Trevor's taxonomy): levels/ acts/
screens/ cinematics/{mystery,basement,commandcenter,fullcircle}/ easter-eggs/ freeplay/
history-cards/ — 89 reference PNGs, 7 idempotent capture scripts, qa/ retired with a
supersession map, docs/screenshots/README.md codifies the rule.
(6) Docs: per-act rules restructure (.claude/rules/levels/act1-5.md + onboarding.md +
tabular levels.md, lossless, budget-hook glob extended); staleness audits of both doc
trees (fixed: "no levels beyond 5 built", phantom levels-transitions.md refs, L24/25
"Not yet assigned", tech.md architecture/persistence rows; README/ROADMAP clean);
"no longer a prototype" declaration propagated.
(7) **Content-librarian system** (Trevor's design): docs/features/ source graph
("code-llmwiki") with frontmatter as the canonical file→feature map;
scripts/feature-map.json generated from it; impacted-manifest PostToolUse hook +
doc-currency Stop-hook check 3 route "feature impacted" context to the librarian;
.claude/agents/content-librarian.md (scope-first: feature/group/library; minimal
screenshot blast radius — tetris.js change regenerates ONLY the tetris shot);
inaugural library build in flight. Note: the manifest hook captures main-session edits
only — for agent waves the orchestrator passes the file list (playbook §6 step 2b).*

*2026-07-12 (afternoon): third wave COMPLETE — all landed, uncommitted:
(1) **Winability: all 25 levels PASS with transcript-level proof** — the recorder now
emits transcript siblings (.jsonl + timeline .md: visible sequence | typed | outcome)
on every run; the 25-level swarm (5×5 waves, 9.4 min) found zero rejected presses, zero
desyncs, every card word before every win, all 18 wrong-key injections honoring the
letter-waits contract. Published: docs/validation/winability-2026-07-12/ (+
WINABILITY-REPORT.md). One instrument bug caught honestly (drill dedup); journal L32.
(2) **Mystery Beat redesigned per Trevor** (spec revised in transitions.md, dated):
Phase 4 "The Approach" — 12s dolly-in, phosphor blur resolving with distance, crisp
exactly at "COME IN."; Phase 5 "The Secret Door" — cabinet swings about its VERTICAL
hinge edge (horizontal foreshortening, verticals pixel-vertical ±1px verified), hidden
room behind with 3 depth ranks of glowing machines. cinematics/mystery/ recaptured
(7 pngs + approach.gif + secret-door.gif).
(3) **Milestone animations fixed** (Trevor's dark-keys catch → real bug): banner fades
began before cascades completed, so the fully-lit held state never existed in basement
OR commandcenter; both retimed + alpha-scoped, recaptured. NEW
docs/screenshots/milestones/ set: 4 row-unlock references + cascade gifs; captureGif
helper in kk-playwright.js; png=held state, gif=motion proof rule in README. Journal L31.
(4) Content-librarian inaugural build survived a session-limit kill (work on disk,
report lost): 14 feature pages + README, feature-map regenerated from frontmatter,
wiki corpus extended (lint clean, 180 pages), first feature-refresh executed with
minimal blast radius.
**OPEN DECISION (Trevor): Q*bert slog** — L22 is winnable+correct but took 24 patterns
vs its 7-pattern minimum (2.3x median): win gate needs all 28 cubes while pickNextHop
wastes keystrokes re-hopping flipped cubes. Options: lower the cube target, or make
every correct keystroke route to an unflipped cube (matches the Tetris optimal-progress
philosophy).*

*2026-07-12 (evening): fourth wave COMPLETE — all landed, uncommitted:
(1) **EXPERIENCE setting** (Trevor's design): win-ratio tiers FIRST QUARTER 1x
(default) / REGULAR 1.5x / HOTSHOT 2.25x / WIZARD 3.5x scaling the engine minimum AND
theme targets (tetris MIN_SEQUENCES, qbert extra-sequence floor; 1x byte-identical).
Settings row + product.md + theme-authoring contract; validated at every tier.
(2) **The Name Moment**: the player's name becomes a guaranteed typeable pattern at
the first level whose keys can spell it (OONA → Level 12), with a once-ever golden
flourish, low-frequency "familiar visitor" afterward, rename earns a fresh moment,
default PLAYER ONE excluded, L24 ceremony untouched.
(3) **Hand-balance instrumentation** (Trevor's Q*bert observation): transcripts now
carry L/R ratios, alternation, single-hand words, variability; static analyzer +
--transcript mode; full report docs/validation/hand-balance-2026-07-12.md — game
balanced overall (537L:549R), 6 levels flagged with charset-verified word proposals
**AWAITING TREVOR'S REVIEW** (js/levels.js untouched).
(4) **Local-LLM wordgen** (Trevor's indeterminism design): optional Ollama on the Go
server (/api/wordgen + /health), kid-strict validation chain + suffix-variability
filters (both table-tested), background generation + prefetch (zero loading pauses),
deduce-vs-retry availability policy, static fallback byte-identical, name never sent.
Live-verified on llama3.2. Plus dev loop: Brewfile, Makefile (make help), Dockerfile
(distroless, PORT/OLLAMA_HOST envs), docker-compose (game / game-ollama profiles) —
docker build NOT yet run (daemon down; `make docker-build` when up). security.md
rules 6-7 amended for the same-origin exception + LLM content chain. Journal L33.
**API contract redesigned per Trevor (2026-07-12 follow-up):** the request now
DECLARES its constraints — `/api/wordgen?act=A&level=N&characters=<unlocked keys>`;
characters required + superset-bounded (malformed → 400), effective allowlist =
characters ∩ manifest, cache keyed by level+charset (isolation live-verified), Ollama
reply structure validated whole-batch (class B: ignore + retry) while wrong-charset
words stay per-word drops (class A: filter). Env-override principle generalized in
security.md rule 6 (sane loopback default + operator env override, never an assumed
host). Table-tested + live-smoked (browser emits the new shape; static-host check
still silent). Commit-partitioning note for merge time: journal O17.
**DOCS DISCREPANCY — RESOLVED (Trevor: fix the docs, 2026-07-12):** first real words
now correctly attributed to Level 4 across CLAUDE.md, product.md, levels.md,
levels/act1.md, tech.md, curriculum-data.md; Level 4's narrative owns the double-win
first-word beat; word lists match js/levels.js L4's actual pool.
Reference film re-recorded post-everything (in flight at write time) — first film with
the Name Moment on camera and a wordgen-live server; its transcript sibling audits any
generated words served.*

*2026-07-13 (early AM): **celebration + mechanics-fidelity waves (Trevor's playtest
directives) — MOSTLY LANDED, uncommitted.** Doctrine now in theme-authoring.md:
"Victory must celebrate" (victory() fills its window with an era-faithful celebration
and RETURNS its duration ms; engine consumes it — main.js victoryMs) and "Mechanics
fidelity, wiki-grounded" (STRONG/WEAK/NONE vs research/wiki/games/* — Trevor's rubric;
verify with time-separated frames, never code reading). Two artifact-classified
audits: docs/validation/victory-audit-2026-07-12.md (12 CELEBRATORY / 6 WEAK / 6 NONE)
and liveness-audit-2026-07-12.md (14 STRONG / 7 flagged, wiki-cited mechanics rows).
LANDED + frame-verified: L6 DK full rework (gigantic DK, barrels jumped by Mario,
jailed Pauline, rescue victory — per Trevor's specifics), L7 Dragon's Lair (lit-room
sword-raise + Daphne after one bounced-too-faint revision), L10 Zelda (Triforce
bloom), L13 Myst (book opens), L8 Tetris (gravity+rocket, then vanishing-piece
stacking regression FIXED), L11 Sonic (speed pillar + rolling Spin Attack — 1991-
correct, Spin Dash is Sonic 2 per historian; orchestrator finished a mid-edit rename
after session-limit death), L12 SFII (real fight, opponent never lands damage), L14
DKC (loping Kong, parallax jungle), L21 Out Run (super-scaler rushing road).
Historian backfilled cited Gameplay sections on 7 wiki pages (+ Pac-Man ghost-color
citation hardened; GoldenEye page carries kid-safe abstraction guidance).
**IN FLIGHT / REMAINING (agent pool hit session limit ~00:40, resets 2:40am):**
~~L3 Pac-Man~~ (DONE by orchestrator, frame-verified: corridor pellets visibly munched
+ cosmetic/win-gate dot split so the 20-dot gate is untouched, 4 classic ghost colors,
blue-fright only every 4th completion); ~~recorder re-proofs 8/11/14~~ (DONE: all exit
0, 0 rejects — 14/13/14 sequences; sonic mid-edit `spinDash`→`spinRoll` rename finished
by orchestrator after its agent died); ~~binary rebuild + screenshot refresh~~ (DONE:
levels 3/8/11/12/14/21 refreshed, zero console errors). ~~STILL REMAINING~~ **ALL LANDED (2026-07-13, pool-reset wave — every lane
frame-verified from its own recorded win, 0 rejected presses everywhere):**
L17 GoldenEye (live kid-safe mission quadrants — agents, gadgets, vision-cone
hide-and-seek, MISSION COMPLETE debrief; wiki abstraction guidance honored),
L22 Q*bert (flip-wave up the pyramid → held rainbow pulse), L23 Missile Command
(sky-filling bonus-city fireworks, revised once for L35 brightness), L9 Mario
(true flagpole clear: run→grab→slide→pose+fireworks; first attempt rendered NOTHING
in a real run — rAF-throttling killed a 250ms beat + Mario drew inside the flag;
root-caused, fixed, journal L36), L16 SimCity (fireworks show + POPULATION MILESTONE
stinger, revised once — Missile Command's accepted recipe transferred verbatim),
L5 Joust (two-pass victory lap + egg-point bursts + wing-spread landing; confirmed
the "prompt lingers" is win-on-pattern-boundary BY DESIGN, engine path is 400ms —
no bug), L18 AoE (wonder radiance ON the map + resource fountains + WONDER COMPLETE),
DK path polish (ladders re-seated in the left stage margin, two real barrel-routing
bugs found+fixed, Mario visibly jumps barrels regularly). Binary rebuilt; reference
screenshots refreshed for levels 3/5/6/8/9/11/12/14/16/17/18/21/22/23 + 7/10/13.
Playbook §3: per-agent scratch subdirs + video-derived-proof-only now mandatory
(journal L36); L35 additive-compositing rule held (3 faint-celebration bounces, all
recovered). STILL OPEN: L6/7/10/13 fidelity re-scores under the STRONG/WEAK/NONE
rubric (cheap read-only sweep, any session); recorder --out flag (nice-to-have);
reference film visually stale for ~16 reworked levels — re-record after Trevor's
playthrough settles the tree.*

*2026-07-12 (night): **behavior-first test suite — LANDED (inaugural 9-lane swarm,
Waves 1–2, all green).** Architecture: docs/testing/STRATEGY.md (tests-as-executable-
design-documents doctrine + INV-1..37 invariant catalog), TEST-PLAN.md (lane spec),
FINDINGS.md (TF ledger), .claude/rules/testing.md (working contract),
.claude/agents/test-engineer.md (the standard builder agent — never modifies game
code, never weakens a test; game-vs-doc disagreements become todo-marked TF findings).
Runner: Node built-in `node --test`, ZERO new dependencies (Brewfile unchanged beyond
comments); Playwright integration driver self-serves on an ephemeral port
(tests/helpers/game-driver.mjs). Make targets: test-static / test-unit / test-go /
test-integration / test-fast / test (full, incl. recorder smoke).
**Suite: 323 test cases — 8 static + 171 unit + 54 integration (serial) + 90 Go —
ZERO todos, full `make test` exit 0 incl. recorder smoke (as of the 2026-07-13
word-length wave; +word-length settings/integration/wordgen tests).** The sacred contracts all HELD under machine scrutiny: wrong-key
letter-waits (14 tests), no-punishment/survival-costs-nothing (9), curriculum
integrity (70), card typeability incl. Eniac@24/hello-world@25 edges (29), settings
garbage-tolerance (46). **Six real intent violations found (docs/testing/FINDINGS.md,
awaiting Trevor's triage):** TF-H1 name entry doesn't clear the prefilled default on
first keystroke (docs say it must); TF-H2 name cap is 16 not the documented 12;
TF-H3 Space doesn't confirm name entry (docs say Space+Return both do); TF-3 canvas
keyboard guide shows ENTER on Macs (the exact Oona confusion the label rule exists
for); TF-4 pacman.js missing miss() export (Level 3 has no gentle wrong-key theme
response — engine guard prevents a crash); TF-E1 Go wordgen structure layer lacks a
per-line size cap (defense-in-depth, no content leak). Two initial findings were
dismissed as test misreadings (ENTER-as-verb; the platform-swap line itself) — tests
corrected to match the docs, game untouched. Follow-ups in §3.*

*2026-07-13: **word-length difficulty lever — LANDED** (settings contract done inline +
3-lane parallel wave: engine / wordgen / dictionary). New tenet, saved to agent memory:
**the game ages with the player** — difficulty settings let it serve kids→adults,
arcade-style (EXPERIENCE was the first; word-length is the second). Details:
(1) **Settings** (js/settings.js): MIN WORD LENGTH (ANY|3-7) + MAX WORD LENGTH
(ANY|4-8,10,12) rows, both default ANY (untouched Settings = byte-identical to before).
`getWordLengthRange()` is the contract. product.md §Word Length carries the tenet.
(2) **Engine** (js/main.js): filters the drawable real-word pool via one
filter-with-fallback helper feeding both the initial build and every redraw. BEST-EFFORT,
never a wall — an impossible range falls back to the level's own words; guaranteed
content (intro drills, history-card words, name) never filtered; levels 1-3 a natural
no-op. Fixed the latent unguarded empty-pool crash. Winnability is the One Rule floor
(INV-39: an impossible range still WINS).
(3) **Wordgen** (js/wordgen.js + main.go): symmetric minWordLength, both bounds driven
by the setting, play-logic ceiling raised 8→12 for genuinely harder play. Privacy intact.
(4) **Dictionary** (js/levels.js): moderate pedagogy-first expansion across the FULL
length spectrum — richer early-reader short words + genuinely harder long real words
where each level's keys permit (L13 chandelier, L14 extraordinary, L15 civilization).
~280→380+ pool words; L4-L5 left short-dominated (few keys can't spell long — fallback
covers it). Key-closure guarded by the existing curriculum test.
Tests: settings unit (+word-length block), a new integration file (INV-38..40:
filter/winnability-floor/guaranteed-content), wordgen client+Go (INV-41), all green;
new INV-38..41 in STRATEGY.md. Binary rebuilt. **FOR TREVOR'S REVIEW:** the number
levels' new word+digit prompts (e.g. `district56`, `keyboard10`) are key-valid and
test-clean but a taste call — flag if they read oddly.*

---

## ✅ 2026-09-11 swarm — RESULTS (static hosting · browser-LLM PM · roadmap batch)

**THE HEADLINE: the game is published, free, and genuinely playable at
<https://tmack8001.github.io/keystroke-kingdom/>.** GitHub Pages, `build_type: legacy`,
`source: {branch: main, path: /}` — it serves the repo ROOT of `main`, so **every push to `main`
is a deploy** and there is no build step. This is now a **third first-class environment** beside
the Go binary and docker-compose, and it is a REQUIRED validation target
(`.claude/rules/visual-validation.md` §"The Three Environments").

**Verified by actually playing it** (read-only lane, live URL): 11 levels won end-to-end across
all five acts; all 25 smoke-loaded with prompt + keyboard guide + canvas; **zero real console
errors, zero page errors, zero stalls, zero One Rule violations**; cold load 450 ms with no
loading pause. The highest-risk path holds: **L25's "MY STORY" coda works with no backend** —
`/api/keyboard-story` 404s, the static bank takes over, and the full all-26-letter story, the
typo→Backspace beat, the manifesto capstone and the `hello world` card all land, level winnable.
Act 6's IM-friend degrades into its scripted "(napping — still here!)" mode; Escape always exits.

### Lane results

| Lane | Result |
|---|---|
| STATIC-FIX | `index.html` favicon refs made relative (they 404'd live); `.nojekyll`; **new `scripts/static-host-check.mjs`** (crawls index.html assets + the whole 58-module ES import graph asserting 200, fails any root-absolute path, reports `/api/*` 404s as expected INFO); CI workflow running BOTH the `/` and `/keystroke-kingdom/` shapes |
| STATIC-PLAY | The end-to-end live playtest above; found the `/api/*` prefix-escape (below) |
| PM-ROLE | **New `product-manager` agent** + `research/in-browser-llm.md` + `docs/specs/browser-llm.md` (see §2 row) |
| SECURITY | The **owed** `/security-review` — 3 confirmed / 3 plausible, no XSS, no code execution, no PII leak (§3) |
| ENGINE | **Adaptive pacing** (§2 row struck), **L24 crowding fixed** (§3 struck), eggs `sudo` / `allyourbase` / eighth-key confession / duck hint; INV-70…INV-75 |
| EGGS-ART | Grace Hopper's moth + the rubber duck |
| EGGS-MISC | Themed 404, dial-up chirp, **and the F1 kid-safety blocklist fix** |
| EGGS-ACT4 | White rabbit (all 5 Act 4 themes) + the Y2K clock |
| POLISH | `capture-all.js` **coda-driving capture path** (plays L25 for real, all 4 EXPERIENCE tiers to LEVEL COMPLETE); tetris comment corrected; **found the wordprocessor wrap-width bug** |
| DOCS | `README.md` leads with ▶ Play it; **new `AGENTS.md`**; `CLAUDE.md` + `visual-validation.md` gained the three environments |
| content-librarian | 8 feature pages refreshed, 5 screenshots regenerated, `feature-map.json` regenerated |

**🥚 `.claude/rules/easter-eggs.md`'s "Proposed" menu is now EMPTY — all ten are built.**

### Gates at close-out (full barrier, settled tree)
- `make test-fast` — **327/327 unit, 8/8 static, `go test ./...` ok**
- `make test-integration` — **144 tests / 48 suites / 144 pass / 0 fail / 0 cancelled**
  (the 3 previously *cancelled* by the rotted Playwright pin now run)
- `make static-host-check` — **PASS, 67 resources all 200** (58 ES modules, 7 assets), exit 0
- `node scripts/wiki-search.mjs --lint` — clean, 262 pages, no orphans, no broken links
- `gofmt`/`go vet` clean

### Journal
**F26** (a green local suite shipped a broken published site — F23's shape one level up),
**L46** (a shared helper's rotted tool path is a single point of failure multiplied by the
fan-out width), **O20** (a magic constant standing in for a measurement is a bug waiting for its
first long input).

### ⚠️ Needs Trevor — the session's open decisions
1. **The BLOCKED WORDS promise overstates its reach** (§3 F2). The settings screen says *"WORDS
   YOU ADD HERE NEVER APPEAR IN THE GAME"*; enforcement reaches only LLM-generated L25 coda
   sentences — not chat, not wordgen, not the curated pools. Narrow the promise, or extend
   enforcement **with a winnability fallback** (filtering a curated pool could otherwise empty it
   and strand a level).
2. **In-browser LLM: build Phase 0 or not** (§2 row) — plus the 3 other decisions in
   `docs/specs/browser-llm.md` §11.
3. **The moth is mouse-only** — odd in a keyboard-first game for a child learning to type. Leave
   it, or make it a typed word (a different egg)?
4. **A 60-second human sound check on the live URL.** Audio is untestable headless and Chrome's
   autoplay policy is **origin-scoped**, so localhost is not evidence for `github.io`.
5. **Y2K clock format** — the wiki renders it `12/31/99 23:59`; the egg uses `easter-eggs.md`'s
   `12/31/99 11:59 PM` (era-correct for a US late-90s monitor). Consistent, or leave?
6. **Nothing is MERGED** *(re-worded 2026-09-15 — this said "nothing is committed", which is not true
   and hid what the item is actually about)*. **60 commits sit on `static-hosting-2026-09`**; `main` is
   still at `797c95c`. So the work is saved, and the favicon fix simply has not reached players — the
   live static-host check keeps failing until the merge. An expected pre-merge state, not a defect, but
   it is a **merge gate**, not an absence of work. ⚠️ It also silently blocks item 4 above: a sound check
   against the live URL today would be testing a build 60 commits stale.

---

## 1 — Next up (blocking or high-value)

### 1.1 Merge `static-hosting-2026-09` → `main`  ⚠️ *(rewritten 2026-09-15 — every specific in the old entry was wrong)*

> This entry read **"Merge `act5-full-circle` → `main` … 7 commits, clean history."** All three facts
> were stale: `act5-full-circle` **is already fully merged** (`git merge-base --is-ancestor
> act5-full-circle main` → yes; `git rev-list --count main..act5-full-circle` → **0**), the live branch
> is `static-hosting-2026-09`, and the divergence is **60 commits**, not 7.

**`main` has not moved since 2026-07-28** (`797c95c`). Sixty commits sit unmerged on
`static-hosting-2026-09`.

⚠️ **This is the highest-stakes item on the board and it has been reading like housekeeping.** Per
CLAUDE.md, GitHub Pages serves the repo root of `main` with no build step — **every push to `main` is
a deploy**. So everything built since July is invisible to actual players: Act 7 THE SPEEDWAY, THE
HARDWARE wing, adaptive pacing, the nine easter eggs, twenty new history cards, the act-card layer,
the static-host fixes — none of it is live.

It also silently blocks other items: the "60-second human sound check on the live URL" would be
testing a build 60 commits stale, and the published-site static-host gate keeps failing until merge.

Gate: unchanged — Trevor plays through and approves.

### 1.2 Returning-player persistence  ✅ *(built 2026-07-11, swarm)*
Built per the levels.md "Returning Player Flow" spec: `kk-progress` localStorage
(furthestLevel + per-level completion, recorded at level complete, never in Free Play,
never regresses); returning sessions skip the cold open → continue screen (READY [NAME] /
LEVEL n / KEYS LEARNED / SPACE continue / R restart with Y/N confirm — only Y erases,
N or any key is safe); select screen lights only earned cabinets ('???' dark silhouettes
ahead), WOPR phrase still bypasses everything. Smoke-verified 5/5 sub-checks.
~~Residual notes: (a) two erase scopes differ … (b) recordLevelComplete verified structurally~~
**✅ BOTH RESOLVED — struck 2026-09-15 by the roadmap audit.**
(a) There is **no `localStorage.clear()` anywhere in `js/`** (`grep -rn "localStorage.clear" js/` →
nothing). Settings erase routes `eraseProgress()` → `Slots.eraseAll()` → `localStorage.removeItem('kk-slots')`,
so `kk-settings` survives and the two scopes now agree.
(b) Covered end-to-end through a real browser win: `tests/integration/persistence-onboarding.test.mjs`
— *"winning level 3 advances furthestLevel to 4, then replaying it does not regress it"* (INV-25).

### 1.3 The Stats Cabinet
Documented in `.claude/rules/product.md`, unbuilt. Remaining tenants:
- Accuracy-over-time graph, keys-learned timeline, words unlocked, session history
- ~~**History-card album**~~ BUILT (2026-07-19) as a standalone **collection gallery**
  (`collection` screen, reached with C from the slot picker) — **74 cards +1 secret (75 total)**
  *(count corrected 2026-09-15; it said 55)*, found vs `???`, per-game ★ count. Collection persists
  per save slot (`kk-slots`), not the retired `kk-cards`. If the Stats Cabinet is ever built, it can
  host/duplicate this view.
- ⚠️ **LIVE DEFECT, found by the 2026-09-15 roadmap audit: 8 collectable cards have NO gallery.**
  The gallery renders `allCards()`, which returns **`HISTORY_CARDS` only** (`js/history-cards.js:582-584`,
  `js/main.js:1709`). But the slot picker's ★ counts `s.cards.length` — **every** collected id across
  all three banks (`js/slots.js:291`). So the 4 `WING_CARDS` and 4 `ACT_CARDS` shipped on 2026-09-14/15
  are earned, are counted in ★, and **can never be looked at again**: `hw-disk-ii`, `hw-cd-rom`,
  `hw-apple-iie`, `hw-mpc-badge`, `act1-quarter`, `act1-marquee`, `act1-attract`, `act1-initials`.
  A child earns THE APPLE IIe, the star goes up, and the card is gone.
  This breaks the collection's core promise (product.md §History Cards: a browsable gallery, `???`
  silhouettes to tease replay) and is the same numerator/denominator mismatch as the `CARD 63 OF 60`
  bug (INV-100), one layer up. **`crossRefCards()` — built for exactly this and unit-tested
  (`tests/unit/hardware-wing.test.mjs`) — is called from no UI file at all.** `hardware-wing.md` §0.4
  already states as decided that wing cards are *"cross-referenced into the wing's gallery"*; that
  gallery does not exist. **Needs a decision: extend the one gallery to three banks, or give each wing
  its own shelf?**
- **Cinematic replays** — Mystery/Basement/CommandCenter/FullCircle sequences are
  skippable-after-first-view per spec; the replay entry point belongs here

### 1.4 Lyria music
Zero tracks integrated; audio is procedural WebAudio only (no `assets/` directory exists, and
`find . -name "*.mp3" -o -name "*.ogg"` returns nothing).

⚠️ *Corrected 2026-09-15 — this said prompt drafts "already exist inline in `.claude/rules/levels.md`",
which is wrong twice.* That file has **zero** `Music:` lines (the bible was split per-act on 2026-07-12);
the drafts live in `.claude/rules/levels/act1.md`, `act2.md` and `act3.md` — and they cover only
**15 of 25 levels. Acts 4 and 5 have no Lyria prompt at all.** That matters: §2 lists §1.4 as a hard
blocker for the proposed rhythm act, on the assumption the prompts are done.
- Draft the full prompt document — and write the **ten missing** Act 4/5 prompts
- Generate one track per level (external), store in **`assets/music`** ⚠️ *(was `/assets/music` —
  root-absolute, which on GitHub Pages escapes the `/keystroke-kingdom/` prefix and 404s; see
  visual-validation.md §The Three Environments. One character, fixed before anyone follows it.)*
- Playback + per-keystroke flourish integration per `.claude/rules/tech.md` Audio section

---

## 2 — Designed but not built

| Item | Where specified | Notes |
|---|---|---|
| Level 25 free-type finale | levels.md ("First paragraph", credits typed by player) | **Largely delivered 2026-07-28 by the "MY STORY" coda** (see §1 BUILT above): the player now types a full readable story paragraph finale (all-26-letter walk-the-keyboard + manifesto capstone), and the `hello world` egg (proposal #6) already landed. The coda is PROMPTED typing, not true free-type (arbitrary player-authored text) — that open-canvas variant, where the player types whatever they want, remains the one distinct unbuilt piece of this idea. |
| ~~**Level 25 "Hacker Manifesto" finale quote**~~ **✅ BUILT 2026-07-27** | Trevor (2026-07-27): once the full keyboard + Shift is unlocked, have the player type the famous line from *Hackers* (1995) that is itself quoted from *The Conscience of a Hacker* (The Mentor, 1986). | **BUILT.** New pure-data module `js/finale-quote.js` (`finaleLinesForRatio`/`finaleLineMatches`); wired into `js/main.js` as a THIRD guaranteed win-gate (`finalePending`) alongside `cardPending`/`namePending`, spliced as a contiguous block into the front-loaded guaranteed-reached zone at L25 start (non-freeplay). **Escalates by EXPERIENCE tier** — FOUR distinct, strictly-increasing sets, one per tier (Trevor 2026-07-27: grow the quote at EVERY step): winRatio 1 (default) → sentence 1 ("…the beauty of the baud."); 1.5× REGULAR → + truncated belonging line ("…religious bias…"); 2.25× HOTSHOT → + "Yes, I am a criminal. My crime is that of curiosity." (delicate line gated to HOTSHOT+, a strong opt-in tier); 3.5× WIZARD → its OWN ordered set: the manifesto's near-ENTIRE closing passage VERBATIM (full belonging line "…and you call us criminals.", the anti-prejudice line, "…outsmarting you…", "I am a hacker, and this is my manifesto.", "You may stop this individual, but you can't stop us all… after all, we're all alike.") with ONE sentence intentionally OMITTED (the "atomic bombs / wage wars / murder" line — kept out of a kids' game even at the top). WIZARD lines carry straight-ASCII apostrophes (can't / we're, the Level-23 key). Theme (js/themes/wordprocessor.js): the manifesto begins on a fresh paragraph and the visible document is clamped to the top band above the prompt (via a `beginFinale()` render hook fired by main.js `maybeSignalFinale`) — no more busy ribbon behind the prompt. Verbatim from research/wiki/culture/hacker-manifesto.md (ellipses = three ASCII periods, no apostrophes; the heavier bombs/murder lines intentionally omitted). Broken into ≤17-char prompt-sized sub-lines (visually validated: widest line "without religious" 17ch fits with ~70px margin at 1280, no overflow). Winnable at winRatio 1 AND 3.5 (One-Rule floor). Tests: unit `tests/unit/finale-quote.test.mjs` (INV-62), integration `tests/integration/finale-quote.test.mjs` (INV-63); STRATEGY.md §5 INV-62/63. Celebration left to the wordprocessor theme's `victory()`. Follow-up for the close-out wave: content-librarian on the finale + easter-eggs.md `hello world` proposal #6 (still unbuilt, separate). |
| ~~**Level 25 "MY STORY" coda (manifesto REDESIGNED into a post-target finale)**~~ **✅ BUILT 2026-07-28** | Trevor (2026-07-28): the manifesto was spliced UP FRONT and had become basically the whole level. L25 should "go as normal and then extend past the traditional winnability target with a new final paragraph" — the player types a short readable STORY, and "the level-appropriate manifesto is the final line in said story, capping it off." Because L25 is the "true entire keyboard unlocked" level, the coda must ensure **every letter A–Z is typed**, via an LLM-generated readable "walk the keyboard" story with a mandatory static fallback. | **BUILT.** The up-front manifesto splice is GONE. L25 now plays its normal pool to the traditional target (theme + minPatterns + card + name gates, unchanged), then rolls PAST it into an earned CODA: a readable all-26-letter walk-the-keyboard STORY whose FINAL line(s) are the EXPERIENCE-tier manifesto excerpt as its capstone, plus ≥1 choreographed **typo→Backspace→correct** beat (L25 teaches Backspace; a playful trip-up, fully scripted — the sacred wrong-keypress contract is untouched). New pure-data module `js/keyboard-story.js` (STATIC_STORIES bank of 6 all-26-letter stories + TYPO_BEATS + `assembleCoda`/`storyBodyForRatio`/`pickKeyboardStory`/`renderCodaText`/`validateGeneratedStory`); async client `js/keyboard-story-gen.js`; per-slot `storyRotation` in `js/slots.js` (a different story each replay, mirroring card rotation); `js/main.js` `startCoda` serves the coda as the deterministic tail with a `codaPending` win-gate (replaces `finalePending`); `js/themes/wordprocessor.js` `beginFinale(subLens)` takes the coda sub-line lengths. **Higher EXPERIENCE tier → LONGER coda** (base pangram at 1×, +1/+2/+3 story sentences + more beats at 1.5/2.25/3.5), coverage of all 26 letters holds at EVERY tier (base is a pangram) and OFFLINE (static bank is the floor). Optional local-LLM variety via new Go endpoint `/api/keyboard-story` (loopback default + OLLAMA_HOST; never sends PII; server + client both validate charset/coverage/safety/length — security rules 6-7); missing/erroring → static bank. Winnable at winRatio 1 AND 3.5 (integration-proven, both tiers). Manifesto text/tiers (`js/finale-quote.js`) unchanged, now the coda capstone. Tests: unit `tests/unit/keyboard-story.test.mjs` (INV-64/65/66) + updated `tests/integration/finale-quote.test.mjs` (normal→coda→complete, walk-the-keyboard A–Z, winnable both tiers) + Go `keyboard_story_test.go`; STRATEGY.md §5 INV-62..66 rewritten. **Recorder-proven winnable 2026-07-28** (game-player, LIVE-Ollama Go binary): `record-playthrough.js --single-level=25` exited 0 / 0 rejects / LEVEL COMPLETE at 133s; transcript confirms normal→coda→complete, every letter a–z typed, the `we cna`→⌫⌫⌫→`we can do it` typo beat, and the manifesto capstone — no stall/trap. **Generation yield HARDENED 2026-07-28** (~7%→**67%** any / ~0%→**53%** NOVEL non-static; root cause was llama3.2 blank-line drift fragmenting valid stories AND its inability to invent novel pangrams): robust `parseAndValidateStories` (ignores blank lines, no `\n\n` dependence — per-sentence safety gates unchanged), a one-shot prompt example, and a NEW `js/keyboard-story-cache.js` `kk-stories` localStorage cache (validated stories only, defensive reads, capped 20, deduped vs static+cache, fed back as an `avoid=` anti-dup hint carrying story-text-only/no-PII — the `avoid` seed with static bases is what steers the model onto *other* real classic pangrams). Static bank remains the winnability floor regardless (INV-67). security.md rules 7/8 updated. ~~**Still owes `/security-review`**~~ **✅ REVIEW DONE 2026-09-11** — verdict 3 confirmed / 3 plausible; **no XSS, no code execution, no PII leak**; the new coda modules contain ZERO DOM sinks and the `kk-stories` rule-4/rule-8 claims hold line by line. Findings are tracked in §3 below. (Record note: commit `797c95c`'s message claimed the coda was "clean under two /security-review passes" while this row said the review was still owed — the 2026-09-11 review is the authoritative record.) Docs: content-librarian refreshed engine-flow.md + level-themes.md + the L25 coda screenshot. |
| ⚠️ **CORRECTED 2026-09-18 — the hardware figure in this row is WRONG. Chrome's gate is a DISJUNCTION: >4 GB VRAM **OR** 16 GB RAM + 4 cores, and the 22 GB is free DISK for the one-time download, not memory. This row transcribed it as a conjunction and then reasoned from the wrong version.** *(History is append-only, so the row is left intact below — this is the permitted dated correction, not a rewrite. See `docs/specs/browser-llm.md`.)* <br><br>**In-browser LLM on the static host** (spec written, **awaiting Trevor's decision**) | `docs/specs/browser-llm.md` + `research/in-browser-llm.md` (both new 2026-09-11, product-manager lane) | **Question:** can an on-device browser LLM (Chrome Prompt API / Gemini Nano) light up wordgen / IM-friend / the L25 coda on the free static host at `tmack8001.github.io/keystroke-kingdom/`, with no server and nothing leaving the machine? **Answer: partly, and for fewer players than it first appears.** The Prompt API *is* stable on the web (Chrome 148, 2026-05-05) and the static-host mechanics are fine (`*.github.io` is HTTPS so the secure-context bar is met; top-level same-origin needs no Permissions-Policy delegation). But the gating is a hard conjunction, **verified against developer.chrome.com this session**: Windows 10/11 · macOS 13+ · Linux · ChromeOS **only on Chromebook Plus**, with **"Chrome for Android, iOS… are not yet supported"**, plus **">4 GB of VRAM"**, 16 GB RAM, 4+ cores and **"at least 22 GB of free space"** (the ~4 GB model is *removed* if free space later drops under 10 GB). **Reach framing CORRECTED 2026-09-12 (Trevor):** an earlier draft measured this against *all web traffic* and said "roughly half of players are excluded on platform alone." That is the wrong denominator — **the game is not playable on mobile anyway** (it teaches touch typing on a physical keyboard; see §2b), so mobile users are not addressable players and their exclusion here costs nothing. Among players who can actually play — desktop and tablet-with-keyboard — reach is materially better than that figure implied. The real gate is the *hardware* conjunction within desktop (>4 GB VRAM, 16 GB RAM, 22 GB free), which nobody has measured for this audience — and **Mozilla's standards position is negative, WebKit's is oppose**, so Firefox/Safari are not coming. **Therefore the static pools are not a stopgap — they remain the actual experience for most players, and must stay the winnability floor (INV-64/67).** **Recommended scope:** a thin provider abstraction behind the existing fallback chain, wired to **`/api/wordgen` only**, and used **only when `LanguageModel.availability()` already returns `"available"`** — i.e. the model is already on disk, so the game never causes a multi-GB download (a download-on-demand would be a direct One Rule violation). **IM-friend: permanent non-goal** — its safety rests on `main.go chatBaseSafety`, documented as client-unremovable, plus server-side `curatedPersonas` and `chatOutputOK` (which has *no* client-side equivalent); a page-composed system prompt is editable by anyone holding the page, and there is no mitigation. **L25 coda: defer** — technically safest (its full validation chain already runs client-side) but fires once, for a vanishing subset. **Page-provided models rejected** (WebLLM/transformers.js/wllama): we would ship 0.4–1 GB of weights, and wllama's threading needs COEP/COOP headers GitHub Pages cannot set. Spec carries 8 candidate invariants (INV-A…H) and **4 explicit decisions for Trevor** (§11). Start with a measure-only **Phase 0** — nobody has a real number for what fraction of players clear the bar. |
| ~~Adaptive pacing~~ **✅ BUILT 2026-09-11** | tech.md "Adaptive Pacing" | Rolling average of intervals between CORRECT keypresses, clamped to a multiplier in **[1,2]** that only ever LENGTHENS the engine's two cosmetic pauses (and Survival's per-pattern allowance). **It can only ever be gentler** — fast/normal play is byte-identical to the historical engine, it gates nothing, no input window ever closes. Intervals spanning a mistake are never sampled, so neither a miss nor a slow self-correction moves the pace in either direction (the wrong-keypress contract is entirely outside it). The lane deliberately DECLINED tech.md's "can optionally increase pace" half — speeding up for a child is the one direction that could read as being chased. Published as `data-pace` on `#game-screen` (observable for tests, never rendered as text — a visible speed readout would be exactly the pressure product.md §6 refuses). INV-70/71. |
| Visual theme selector | product.md settings table ("Oona's future ideas!") | Settings row exists conceptually; theming is modular via body.level-N + CSS vars |
| **Act 6 — "Text Worlds"** (bonus wing) | this session's discussion (2026-07-13) + research [[mud]]/[[mangband]]/[[roguelike]]/[[zork]]/[[ansi-escape-codes]]/[[dialup-modem]] | **BUILT — Act 6 COMPLETE (all 5 worlds, 2026-07-14; the IM-friend was the last).** (Design record follows.) Hidden post-graduation act (full keyboard already learned) holding several terminal/text experiences that ARE the game's thesis. Trevor named three, "and probably others": (1) **The MUD** — pure-prose text adventure, read-a-room + type compass-dir + verb (go/look/take/talk), no on-screen map; best fit for the Level 20 terminal STYLE. (2) **The ASCII tileworld** — overhead Zelda-like in ASCII tiles (`@`=you), genuinely multiplayer with clans/factions (early graphical-MMO reference — see groundings below); bigger lift (rendered grid). (3) **The IM character** — chat with a character the PLAYER designs, powered by the LOCAL LLM (reuse Ollama wordgen infra); free-text + LLM ⇒ security.md rules 6–7 apply hard. **Typing: HYBRID** (guided verbs → hints fade as mastered). **One Rule:** strip MUD/roguelike permadeath+combat-loss, keep aesthetic+exploration only (Missile-Command-style reframe); "capture" (a Pokémon verb) is the kid-safe combat reframe; keep MUD refs generic, no commercial-MUD adult branding. Era cues: green-phosphor vs ANSI color; modem-handshake connect sound. **Confirmed groundings (Trevor, 2026-07-13):** the ASCII one = overhead multiplayer with **clans/alliances/factions** you join and explore alongside ("like a really early EverQuest," LORD-adjacent, dialup, same era) → **RESOLVED (2026-07-13, [[megazeux]]/[[asciiroth]]): a single-player DOS/ANSI ASCII-character RPG world you TYPE through.** MegaZeux (Alexis Janson, Dec 1994; the DigitalMZX sharing community) / Asciiroth realm — confirmed SINGLE-PLAYER in every documented case (MegaZeux maintainers: netplay never shipped), which SUITS the game anyway (no networking; security.md local-only; kid-safe). The clans/"early-EverQuest" camaraderie → **NARRATIVE FRAMING** (friendly fellow-travelers / NPCs / "someone was here before you" ghost-notes — the communal feeling without the wires), NOT real multiplayer. Ruled out: NetHack, MAngband, commercial MMOs (Kesmai/NWN/Meridian — see [[early-graphical-mmorpgs-1990s]]). Decoupled open thread (does NOT block the build): whether a separate real telnet MUD-with-clans is a second, conflated memory. The prose one = multiplayer + dialup + "**green dragon**" in the name, NOT DikuMUD → the **BBS door-game family: Legend of the Red Dragon (LORD, 1989) / Legend of the Green Dragon (LoGD, 2002 web remake)**. Design: honor LORD/LoGD's world (Forest/Inn/the Dragon-as-friendly-goal, other players as ghosts) but use TYPED commands (MUD-style, for typing pedagogy) not LORD's letter-menus. **Research:** LORD + BBS-door-games pages landed (prose); LoGD dedicated page + the ASCII/clans-MMO re-identification both in flight. (A NetHack+NAO page exists but is NO LONGER the ASCII grounding — Trevor ruled NetHack out.) Act 6 is the *no-speed* wing; its speed counterpart is **Act 7** (next row) |
| **Act 7 — "Speed / Racing"** (bonus wing) | this session's discussion (2026-07-13); memory: act7-speed-racing | **Active direction.** The second post-graduation wing: typing AT speed / velocity mastery, framed as RACING — where the original **Mario Kart** + **Tron light-cycles** idea now lives (moved out of the old undifferentiated Act 6). The complement to Act 6: Act 6 = think thoughts into keystrokes (cognition), Act 7 = type them fast (velocity). **One Rule:** speed is JOY + self-improvement, opt-in like Survival — a race you can never "lose" (always finish, chase your own best / a friendly rival; fast+accurate earns boosts, slow = gentler ride, never a game over; the Tron cycle never crashes-and-kills). This is the honest home for "speed" in a game whose core forbids timers |
| **Act 7 — ghost cars should be OPAQUE, Mario-Kart-style** *(Trevor, 2026-09-13)* | research pass in flight | Trevor: *"Ghost cars could be opaque things like what Mario kart trail races introduced or used."* Today Act 7's ghost is translucent — and on Monaco GP it *has* to be faked as an ordered dither, because the `ttl` tier has no alpha primitive at all (the era kit physically withholds `withAlpha` below `mode7`). **An opaque ghost would actually suit the constraint better**, not worse: a solid ghost needs no alpha, so it works identically at every tier from 1979 onward, and it is easier for a child to see — which matters, since the play-test lane could not identify the player's own car by eye against the field. **Grounding dispatched, not assumed:** what Mario Kart's time-trial ghosts actually looked like (opaque? recoloured? outlined? a different driver?), when the feature appeared, and what other racers did, is a historical claim and goes through `arcade-historian` like every other — the house rule that just caught the Mario Kart cabinet error. **The design constraint to preserve either way:** the ghost must remain unmistakably *you-from-last-time* and never read as a rival, because the moment it reads as an opponent the act has invented the placement it deliberately refuses (INV-82). Its "waits at the finish line, cheering" behaviour stays. |
| **Cabinet art beyond the arcade — draw the CONSOLE, not a fake coin-op** *(Trevor, 2026-09-13 — direction)* | `research/wiki/games/mario-kart.md`, `research/wiki/culture/` (cabinet-precedent pass in flight); `.claude/rules/levels/act2.md` | Trevor: *"In the back of the arcade there can be computer terminals and game systems which wouldn't be gimmicky at all and would stay on brand — having 8-bit or 16-bit or 24-bit renderings of the different game consoles would be cool."* **This resolves a problem Act 7 created for itself.** Its select screen now shows tracks as arcade cabinets, but four of its eleven planned titles are console/PC games (Super Mario Kart, Gran Turismo, NFS: Underground, F1 25) and a fifth (Excitebike) only ever had a cut-down coin-op. The answer is not to invent coin-ops: **draw the actual hardware, at its own era's bit depth** — an SNES, a PS1, a period PC — which lines up directly with the render kit's tier ladder. **The game already owns this visual language and nobody reached for it:** `act2.md` describes the Computer Wing as *"computers and consoles from different eras line the walls, each one running a classic game"*, and Act 2 has shipped a gold-cartridge NES beside a wooden TV (L10) and a Game Boy Pocket on a backlit stand (L15) since it was built. **And the research had already said so inside the wrong framing** — `mario-kart.md` wrote *"the faithful object is an SNES cartridge"* in the same breath as an absolute *"there is no arcade cabinet… do not draw one"*, which is what got relayed. *Lesson worth keeping: a "do not do X" instruction with no "do Y instead" beside it invites the reader to conclude there is nothing to draw.* **The principle to encode: DRAW A REAL THING.** A real licensed cabinet where one exists (the Mario Kart Arcade GP line, the Nintendo VS. System, PlayChoice-10, modern Raw Thrills / Bandai Namco Amusement machines); the real console where it does not. The only option ruled out is the dishonest one — inventing a coin-op that never existed and implying it did. **Boundary Trevor drew explicitly:** licensed-IP slot machines are *precedent that the cabinet form outlives the arcade era*, and **out of scope as content** for a children's game — no gambling mechanics, now or later. |
| **✅ GARAGE — DECIDED 2026-09-13: cosmetic, and "perceptively faster"** | this session | Trevor: *"yes absolutely they customize the car cosmetic only (or perceptively as how fast the car travels and not how fast you can complete the level if we could do something like that it would be good)"*. **Decision: resolution (a)+(b) — parts are cosmetic, and MAY change how fast the car LOOKS AND FEELS, never how fast the lap completes.** This is sharper than the options offered and **the architecture already has the exact seam it needs**, verified in code: `js/speedway/track.js:271` computes `progress = charsTyped / lapChars` and nothing else writes to it, while line 653 exposes `speed: 0.3 + 0.7 * charge` — commented *"a ready-made scroll multiplier"*, purely visual. **CHARGE already separates "how fast it looks" from "how far you've gone."** A part feeds the visual channel (scroll rate, speed lines, exhaust, engine pitch, boost flare) and is structurally incapable of touching lap time. So the child genuinely gets *"my car is faster"* — the feeling that makes the collecting loop work — while **typing remains the only thing that moves you down the road**, and the ghost comparison stays honest by construction rather than by discipline. It also means INV-78 (the invariant advance floor) needs no amendment and no new guard: a part cannot violate it because it never reaches `progress`. **Still to settle in the spec:** the currency (must never read as a score — INV-82 forbids placement), per-slot storage inside `kk-slots[i].speedway` (bounded, untrusted-on-read, and a schema change carries its own `/security-review`), and whether parts are per-track or per-garage. |
| ~~**Act 7 — the GARAGE: earn parts by playing**~~ *(superseded by the decision above; original framing kept for the reasoning)* *(Trevor, 2026-09-13 — direction, unspecced)* | this session; `research/wiki/games/need-for-speed-underground.md` | Trevor: *"NFS was awesome — especially how when you keep playing you win money to be able to buy new parts to outfit your car to be faster, better handling, etc. super cool customization collecting for kids."* **The fit is real, and the research arrived here independently:** the cabinet lane recommended NFS: Underground over Midnight Club partly *because* its loop is **a garage where the car visibly becomes the player's**, and said it "maps onto the per-slot collection." It is the same Skulltula-shaped completionist hook the history cards already prove kids love — and Act 7 needs a reason to drive a track more than twice. **⚠️ THE DESIGN TENSION TO SOLVE FIRST — it is not obvious, and it cuts at the act's spine.** Act 7's thesis is *"the faster and more accurate your typing, the faster your vehicle goes"* — **typing IS the throttle**. If a bought part also makes the car faster, a child can **purchase speed instead of earning it**, which teaches the opposite of the lesson and quietly turns the act into a shop. Worse, it corrupts **the ghost**: you race your own previous lap, so upgrading between runs makes *"did you improve?"* silently become *"did you buy more?"* — the comparison stops being honest, in the one mechanic the whole act rests on. **Three resolutions worth weighing (not a decision):** **(a) cosmetic + flavour only** — paint, decals, wheels, a horn; the collecting loop is intact and the throttle stays pure. Safest, and probably best. **(b) parts change FEEL, never speed** — handling, sound, the idle animation, how the boost looks; still collectible, still visibly yours, zero effect on lap time. **(c) parts DO affect speed, and the ghost stores the car spec** so you always race a like-for-like ghost — honest, but it doubles the ghost schema and makes old ghosts either unbeatable-by-construction or trivial; a lot of machinery to protect a comparison that (a) and (b) simply never break. **Also settle:** what the currency is (laps? letters typed? clean runs?) — it must never read as a score, and **INV-82 forbids placement**; and whether an upgraded car invalidates existing ghosts. **Storage:** per-slot inside `kk-slots[i].speedway` alongside the ghosts, bounded, untrusted-on-read (security.md rules 4/8); a schema change carries its own `/security-review`. **Next step: a `product-manager` spec** — the tension above is a product decision, not an implementation one. |
| **Act 7 — "THE SPEEDWAY" (Speed / Racing)** — **SPEC COMPLETE 2026-09-12** | `docs/specs/act7-speed-racing.md` (new, 721 lines) + `research/racing-games-by-era.md` + `research/automotive-vocabulary.md` | **Verdict: BUILD, in four phases, GHOST FIRST.** Trevor's decision #6 is not a feature — it is the solution to the act's only hard problem, so the spec is built around it: the question is never *"did you beat them"*, it is *"did you beat YOU"*, and a learner wins that most sessions. **Throttle = a fixed, invariant advance per correct keystroke** (the floor — every lap finishable at any rate) **+ CHARGE, an additive-only boost meter that a wrong key never drains, resets or deducts.** An inaccurate run is slower because it **earned less**, never because anything was **taken** — Mario Kart's coins with the "being hit costs coins" half deleted, because here nothing ever hits you. That is the literal reading of *"even in Survival, wrong keys cost nothing."* **Laps are N CHARACTERS, never N seconds** — distance is *produced* by typing, never *consumed* by time, so **no clock can end a run**; EXPERIENCE scales the road's length, never any demand. **The AI field is atmosphere only:** never scored, **no placement exists anywhere in the act**, speed derived from the player's own rolling rate (Daytona's 1994 adaptive AI with nothing at stake) — and the inversion that seals it: **the opponents crash and spin; the player's vehicle has no crash state at all.** The world is lively and fallible and the child is the one thing in it that never fails (the Missile Command precedent, applied to a genre that punishes for a living). **Three mechanisms make a SLOWER run land warm, none of which is tone of voice:** the ghost races your **LAST** run, not your best (*"racing an all-time best means a child who had one great day loses to herself forever"*); the ghost is a translucent **"YOU · LAST TIME"** that **stops at the finish line and waits, cheering**, so there is never a moment of being alone on a track someone already left; and the pit board **never renders a minus sign** — a faster lap earns a delta, a slower one simply omits that line, while LAPS / ODOMETER / LONGEST CLEAN RUN only ever go up (**iRacing's permanent record of your mistakes inverted into a permanent record of your driving**). **Graphics-climb is enforced ARCHITECTURALLY, not hoped for:** an **era-scoped render kit** where a `flatpoly` renderer *physically has no `texturedPoly` function* — so Virtua Racing and Daytona USA **cannot** be compressed into one "3D" look — plus INV-85's declared era ladder (non-decreasing `eraRank`, no two tracks sharing a (tier, variant) pair). **11 tracks; Phase 1 is 3** (Monaco GP 1979 `ttl` → F-Zero 1990 `mode7` → modern F1 sim), the maximally distant tiers, so the arc is legible from the first release. **Two recommendations AGAINST:** no wordgen in Act 7 (`speed` is unreachable via `main.go`'s `pee` substring, and the published build has no backend — **static bank only, blocklist unchanged**), and **no brands/logos in v1** (volatility + trademark; concepts teach more). **Storage: `kk-slots[i].speedway`** — a 64-int normalized split table per ghost, 2 ghosts/track, **≤10 KB per slot, bounded by construction, local-only** (exactly what Trevor asked for, and the only correct answer under security.md rule 6 on a backendless host). Chosen over sampled positions (survives a word-bank edit) and over replaying keystroke timings (stores the **observed** result, so re-tuning the charge curve can never silently make a child's saved lap slower — the same hazard class as journal O20). **A schema change, so `/security-review` is REQUIRED before it ships.** 12 candidate invariants **INV-76…INV-88**. **8 decisions for Trevor in §11.** |
| **⚠️ Grand Theft Auto — recommended OUT of Act 7** (Trevor named it; here is the straight answer) | `research/wiki/games/grand-theft-auto.md` | **Do not use GTA — not as a cabinet, not as a history card, not as an easter egg.** Three findings, two from regulators, all fetched from primary sources: (1) **GTA III is ESRB M for Mature 17+** (Blood / Strong Language / Violence — ESRB's own record). (2) **The franchise is the only major retail release ever retroactively re-rated Adults Only, and it drew a federal enforcement action** — 20 Jul 2005 ESRB revoked San Andreas's M rating → **AO 18+**; 8 Jun 2006 Rockstar/Take-Two **settled FTC charges** for non-disclosure ($24.5M re-labelling/recall, mandatory content review, civil penalties up to $11,000 per future violation). `easter-eggs.md` requires every reference to be *"harmless to a child who stumbles on it"* — this is not a close call. (3) **It is not even the right genre, and its own history says so:** it began at DMA Design in March 1995 as **"Race'n'Chase"** — its design doc reads *"a fun, addictive, fast-paced multiplayer car racing and crashing game"* — and the team **deliberately left racing** (creative director Gary Penn: *"nobody wants to be the cop, it's more fun to be bad"*). Everything GTA is famous for happened *after* it stopped being a racing game. And the one GTA contribution worth teaching — **in-car radio stations** — this game already owns upstream: `out-run.md` documents Out Run (Level 21, 1986) as the in-game radio-selection first *"later adopted by Grand Theft Auto."* **Ratings-checked alternatives — ⚠️ CORRECTED 2026-09-13:** the earlier line here said *Midnight Club: Street Racing (2000, ESRB E)*. **That was wrong, and wrong in the dangerous direction.** The PS2 game is **ESRB T — Animated Violence**; the **E** rating belongs to the **Game Boy Advance** port, which is a different game. Two ESRB records, same franchise name, and the wrong one was read. **The recommendation is now Need for Speed: Underground (2003)** — **ESRB E** on GC/PC/PS2/Xbox (*Mild Language, Suggestive Themes*; the often-quoted *Mild Lyrics* is likewise the **GBA** record). It also wins on design: its loop is a **garage** where the car visibly becomes the player's — which maps onto the per-slot collection — rather than police pursuit, which §12's punishment ledger already says must be cut > Burnout Paradise (E10+, and note its signature modes are literally "Crash" and "Takedown") > Crazy Taxi (E10+). **⚠️ Forza Horizon is NOT a safe drop-in — it is ESRB T** (Drug Reference, Language, Suggestive Themes; ESRB's summary quotes "drug-fueled jerks"). That is exactly the plausible-but-wrong substitution this project keeps catching. **If the IDEA is what Trevor wants:** *"in the 1990s, driving games stopped having a finish line and started having a city"* is true and needs no GTA cabinet. |
| **Act 7 rendering backend — recommend raw WebGL2, tracks 10–11 ONLY** *(2026-09-12)* | `docs/specs/act7-speed-racing.md` §5.6d | **The finding that shrinks the problem: nine of eleven tracks must NOT be modern by construction** — the era-scoped render kit *forbids* a 1979 track a gradient and *forbids* Virtua Racing a texture, so Canvas 2D is the correct instrument there, not a compromise. **And two more tracks are actively BETTER in Canvas 2D:** per-triangle affine texture mapping produces exactly the texture swim/wobble that is **era-authentic** for 1993–99 — *a correctly perspective-corrected GPU pipeline would render Daytona and Gran Turismo WRONG.* So the genuine gap is **two tracks**: the modern open road and the modern F1 sim, where "modern shaders, particle systems, full resolution" is the literal `product.md` §5 brief. **Recommendation: raw WebGL2, no framework** — zero download bytes for the child (WebGL is a browser API), zero licence surface, zero supply chain, and the **conservative** choice, which matters more than usual because the deferred 25-level fidelity audit will inherit whatever technique Act 7 establishes; a scene-graph framework here would quietly commit the whole game. Rejected: pixi (~400 KB) and **three.js (~600 KB–1.2 MB) — not for two tracks in a free game**; regl (~30 KB) is the acceptable fallback if hand-written GLSL proves slow. **Key architectural finding nobody should hit at implementation time: a canvas can only ever have ONE context type.** The whole game shares `#invaders-canvas` with a 2D context, so an accelerated track renders to its **own offscreen canvas** and composites in with a single `drawImage` per frame — leaving `index.html`, the screen plumbing, the layout contract and the theme module contract **completely unchanged**. **WebGL is optional and always additive:** context refused, context lost, or a slow machine → Canvas-2D fallback, track stays completable (**INV-90**, the same shape as INV-64/67). **Residual risk stated, not mitigated: headless CI cannot meaningfully exercise a WebGL path**, so `make test-integration` will run the fallback — a WebGL visual regression would be caught only by the screenshot gate and a human look. INV-89/90/91. |
**↻ REVISED 2026-09-12 — Trevor relaxed the deciding constraint after the recommendation above:**
*"we can always switch to having a loading screen when there is a need to pull in webgl or three.js
or something else, that is fine"*, *"let's assume the child has a strong signal, or we can always
measure/toggle functionality based on the signal strength ourselves"*, and *"bespoke was only where
we started, we shouldn't limit ourselves there anymore — but we should vendor what we need."*
**The three.js rejection above was argued primarily on payload (~600 KB–1.2 MB), and payload is no
longer the deciding factor** — a loading screen is an acceptable cost, and signal strength can be
measured and the tier toggled. So the backend should be chosen on **FIT** — what actually renders
the modern tiers best — not on kilobytes. **Two constraints survive and still bind:** it must be
**VENDORED** (committed to the repo; never a CDN, never installed at build time — GitHub Pages has
no bundler), and acceleration must stay **ADDITIVE to a Canvas-2D floor** (a loading screen is fine;
a child who cannot load it being unable to play is not — INV-90). Everything else in the analysis
above still holds, and the strongest part of it is untouched: **the gap is still only two tracks**,
because nine must not be modern by construction and two more are *better* in Canvas 2D (affine
texture wobble is era-correct — a perspective-correct GPU pipeline would render Daytona and Gran
Turismo WRONG). Q10 is now "which backend fits the two modern tiers," not "can we afford one."

| **Flight-sim act — a SIBLING act to Act 7** *(pulled out of Act 7 by Trevor, 2026-09-12)* | `research/vehicle-games-beyond-cars.md` + `research/wiki/tech/keyboard-as-cockpit.md` (in flight); rationale in `docs/specs/act7-speed-racing.md` §5.6c | Trevor: *"maybe the flight sims could be pulled out into a new act in and of themselves… that might be mixing the theme of this new act anyways."* **Different thesis, therefore a different act.** Act 7 = **the throttle** (typing *produces* velocity). Flight = **the cockpit** — the keyboard IS the instrument panel; flaps, gear, trim, throttle, mixture and radios are each a letter or number, which is why publishers shipped **printed keyboard reference cards in the box**. That is structurally closer to Act 6's Green Dragon (*read the situation, type the command*) than to a race, and **the strongest in-genre justification for a typing act this project has found.** **The act climbs on a single axis — ALTITUDE** (Trevor, 2026-09-12): runway → air → orbit → Moon → planets, and rendering climbs *with* it (wireframe → filled polygons → textured → photogrammetry → real planetary imagery), so era and altitude advance together. **The vocabulary lands on words a child is already taught at school** — `sun`, `moon`, `star`, `orbit`, `rocket`, `planet`, `comet`, `crater`, `gravity` span the tier range naturally and several are decodable very early; NGSS K–2 alignment is being verified against the standards themselves, not assumed. **And it may be where the game's two halves meet:** Trevor — *"NASA was also where the idea of computer science as a career came from anyways! so a perfect fit into our hacker/tech culture."* The wiki has **no Margaret Hamilton, Apollo or NASA page** (verified), so this is unexplored ground that could connect the space act back into the existing 55-card computing-history layer rather than sitting beside it. **Register: wonder, not tragedy** — real spaceflight disasters are explicitly not card material — and **not grievance**. **Needs its own product-manager spec** once the research lands. |
| **A MUSIC / RHYTHM act** *(Trevor, 2026-09-13 — direction; research dispatched)* | `research/rhythm-games-by-era.md` (in flight); `research/wiki/games/dance-dance-revolution.md` exists | Trevor: *"Another act must be music/dance based gaming: dance dance revolution, karaoke, guitar hero, band hero, etc."* **The best-fitting genre proposed so far, and the most dangerous.** A rhythm game is *"press the right input at the right moment, in time with music"* — which is what typing IS once a learner stops hunting. And **karaoke may be the single best fit in the whole project**: words scroll and highlight as you sing them, which is *literally* a reading-support device — and this game teaches reading AND typing, so karaoke does both at once. **⚠️ BUT THE GENRE IS BUILT ON THE MOST PUNISHING MECHANIC IN GAMES, and it is the exact one this project forbids.** Timing windows (hit the beat or miss the note) are the direct inverse of the sacred contract, where **a wrong key means the letter STAYS ON SCREEN AND WAITS** and nothing advances without the player. Add fail-out (DDR ends your song; Guitar Hero boos you off stage mid-set) against product.md's *"No timers running out. No lives lost. No forced failure states."* — plus letter grades and combo meters, which are INV-82's placement problem wearing a different hat. **So the research question is not "what were these games" but "what could a game that CANNOT punish honestly borrow?"** — and the honest answer may be *"strip the timing window and there is no rhythm game left, but here is what IS left."* **⚠️ THE INPUT-DEVICE PROBLEM is the act's central obstacle:** DDR is your FEET on a dance pad, Guitar Hero is a five-button plastic guitar, karaoke is your VOICE. **None of them is a keyboard.** Useful precedent already in the graph: `research/wiki/pedagogy/dance-mat-typing.md` — the BBC's typing course borrowed DDR's *visual language* for a keyboard; what it kept and dropped is the model. **Two seeds already exist in the codebase:** **adaptive pacing** (built 2026-09-13) already makes the game slow to match the player rather than the reverse — which is the shape a never-punish rhythm mechanic needs; and Act 7's CHARGE proves a meter can reward cadence without gating anything. **⚠️ HARD DEPENDENCY: §1.4 — the game has ZERO music tracks integrated.** Audio is procedural WebAudio only; per-level Lyria prompts exist as drafts. A music act needs music, so §1.4 stops being a nice-to-have and becomes this act's blocker. Note also what the genre's licensing history implies: a children's game cannot license a catalogue, so original Lyria material is the only path. **✅ MECHANIC SPEC'D BY TREVOR 2026-09-13:** *"EXPERIENCE wizard and SURVIVAL mode are the two settings that could turn this into a real 'typing in guitar hero cabinet' style game play. of course unlike guitar hero there are more than 5 or 6 'strings' cause we have an entire keyboard… for now let's assume all keys and that the letter shows up in the string for what is intended to be typed to the rhythm — single or even multiple letters to keep to the beat."*

**Settled:** the gentle **call-and-response** form is the default; **WIZARD + SURVIVAL** (both already built, both opt-in) are the two switches that turn the cabinet into the real one; the letter to type appears **in the lane**; a beat may carry **one letter or several**; a **key-subset setting is DEFERRED** ("something to do later"). Combined with the degradation mechanic (product.md §"EXPERIENCE also buys FIDELITY"), the act now has a complete shape: *a note highway whose timing window degrades the music rather than gating the player.*

**⚠️ THE OPEN DESIGN QUESTION Trevor asked to be researched — "how might this work best?" Guitar Hero has 5 frets; a keyboard has ~40 keys.** How does a note highway address that many inputs and stay legible to a five-year-old? Candidate mappings under investigation: **lane = FINGER** (8–10 lanes — the most interesting, because `FINGER_MAP` already exists in `js/levels.js` and the entire curriculum IS finger assignment, so the highway would *teach the thing the game teaches*, visually, every frame); lane = keyboard ROW (3–4); lane = HAND (2 — closest to Taiko, and to product.md's own Level 3 left-hand/right-hand call-and-response); or a single lane with letters in sequence, i.e. **karaoke's scrolling highlight**, which the research already found is the best-evidenced reading support in the project (Same Language Subtitling: 25% → 56% reading ability, 30 min/week, World Bank and USAID recognised). Best direct precedents: **`frets-on-fire`** (Guitar Hero on a computer keyboard) and **`dance-mat-typing`** (the BBC put DDR's visual language on a keyboard, for children — the closest prior art that exists).

**⚠️ THE RISK NOBODY HAD NAMED, flagged to the research lane:** this game's prompt is currently **STATIC** — the letter sits still and waits, which is the sacred contract made visible. A note highway makes the target **MOVE**, and for an early reader a moving letter is a materially harder read than a stationary one — in an act whose whole value is reading *and* typing. If the literature says moving text costs a beginning reader, that is a first-order finding and argues for the **karaoke single-lane form at low tiers with the highway only at WIZARD**. **Next: a `product-manager` spec once the mapping research lands.** |
| **✅ EDUCATIONAL SOFTWARE — Trevor wants an ACT (or several), 2026-09-13** | `research/educational-software.md` (in flight) | Trevor: *"On the educational game front we could do an entire act or multiple acts on that! Great idea"* — following his ask for **Stickybear** and **Gizmos & Gadgets**, *"iconic classics in the floppy disk and early computer gaming days"*, and explicitly **not in the raceway**. **This is the act with the strongest claim of any proposed so far, for a reason worth stating plainly: Keystroke Kingdom IS educational software.** The graph holds ~210 citation-verified pages on arcade cabinets, consoles, hacker culture and racing — and **had ZERO on educational software, Stickybear, Gizmos & Gadgets, or even Oregon Trail** (verified by search before dispatch). `research/wiki/pedagogy/` covers the typing tutors (Mario Teaches Typing, Mavis Beacon, Dance Mat, TypingClub) but not the tradition they sat inside. **The game's own ancestors were the one thing it had never researched.** The era's houses — The Learning Company, Broderbund, MECC, Davidson, Weekly Reader/Optimum Resource, Scholastic — and its landmarks (Oregon Trail, Carmen Sandiego, Reader Rabbit, Math Blaster, Number Munchers) are the material. **The most valuable question the research carries:** what did that era establish about never punishing a wrong answer, letting a child explore rather than drill, and making the reward *the next thing to do* rather than a score — i.e. **where `product.md`'s One Rule actually comes from** — with an explicit instruction to say so honestly if the era was mostly punishing drill software and the good ones were exceptions. **Constraint on placement:** the arcade-cabinet rule holds (one game per cabinet, all 25 level cabinets assigned), so an educational act is new space, not a reassignment — and per the 2026-09-13 draw-a-real-thing rule its "cabinets" would honestly be **floppy disks, an Apple II, a beige classroom PC**, which is exactly what Act 2's Computer Wing already does. **✅ RESEARCH LANDED 2026-09-13** — `research/educational-software.md` + 11 wiki pages, every URL fetched and read (100%, zero search-only refs).

**THE FIND: Stickybear Typing, Optimum Resource, 1985, Apple II 48K** — Richard Hefter & Susan Dubicki. It **predates every typing tutor in this project's canon** (Mario Teaches Typing 1992, Mavis Beacon, Dance Mat, TypingClub), and its box copy is, almost line for line, Keystroke Kingdom: *"simplest drills in home key position"* → *"the full keyboard with shifts and numbers"* (the curriculum); an action-game mode (the cabinet-skin premise); *"jokes, riddles, and stories"* (the L25 story coda + Act 6's riddles); *"choose your own levels of difficulty"* (EXPERIENCE); *"store your efforts on the disk to track your progress"* (save slots); and **a paper keyboard reference guide in the box** (the HUD keyboard guide). Shipping in **1985**.

**AND THE GAME ALREADY REVERES THE FOUNDER OF ITS OWN GENRE WITHOUT KNOWING IT.** The `adventure` title-screen egg answers *"WARREN ROBINETT WAS HERE. 1979."* — and Robinett **co-founded The Learning Company on 8 May 1980** and shipped **Rocky's Boots (1982)**, teaching seven-year-olds AND/OR/NOT gates. His co-designer **Leslie Grimm** created **Reader Rabbit (1984)**: early reading *and* Boolean logic from one team — which is this game's own L1→L20 arc. TLC also published **Gizmos & Gadgets**. So **both of Trevor's childhood favourites sit in one lineage running back to the Atari cartridge the title screen already salutes.**

**Gizmos & Gadgets** is really ***Super Solvers: Gizmos & Gadgets!***, TLC, **1993**, ages 7–12: solve physics puzzles to win vehicle parts, build a vehicle, race it. **It IS classified a racing game** — so "not in the raceway" still holds, but for a better reason than assumed: its race is a **test bench**, not a speed skill.

**The era, honestly: it was MOSTLY DRILL, and the good ones were exceptions.** The lane refused to romanticise — Math Blaster is a shooting gallery over a worksheet; Clements (ERIC ED436231) reports classroom machines used *"mostly for drill-and-practice"*. It also **explicitly declined to claim Stickybear Typing as a One Rule precedent**, because no source documents its wrong-key behaviour — `error-feedback-pedagogy` remains the only grounding. That restraint is the reason to trust the rest.

**Placement, ranked:** **✅ (1) history cards — SHIPPED 2026-09-13** (5 cards, 55 → 60 total: `reader` L7 · `gadget` L8 · `trail` L8 · `boots` L12 · `stickybear` L13; each played to on screen through a real typed win, not asserted). **(2) era-correct set dressing — STILL OPEN.** Originally: **do both now.** Cards cost nothing and respect the cabinet rule; set dressing is already authorised by Act 2's own text *and* by the 2026-09-13 **DRAW A REAL THING** rule — an Apple II is real, an invented Stickybear coin-op would violate it. Stickybear → **Act 2** (1983–88 Apple II); Gizmos & Gadgets → **Act 3** (1993 beige PC). **(3) Rocky's Boots as the historical anchor of the learn-to-program act** — §2 literally asked for this research. (4) A full Edutainment Wing (big swing; overlaps Act 6; risks recreating worksheets). (5) Two eggs for the newly-empty Proposed menu.

**5 card candidates**, levels computed and blocklist-clean: `stickybear` L13 · `gadget` L8 · `trail` L8 · `logic` L13 · `rabbit` L12. **Two were re-picked at build time for POOL BALANCE** (INV-56 fixes a word's level, so the only lever is the word): `rabbit` L12 → **`reader` L7** (L7 held just one card; `reader` is also the product's own name) and `logic` L13 → **`boots` L12** (L13 was already the fullest pool at 6, and *Rocky's Boots* is the actual title a child would remember). **Hard kid-safety constraint recorded:** no Oregon Trail copy may reference its famous death message — `died`/`death`/`dead` are floor entries.

**Corrections:** Stickybear Typing's year is **genuinely ambiguous** (one archived retail copy carries a 1986 disk label, 1985 title screen, 1984 case); the repeated *"1982 first Stickybear title"* is **unsourced**; Oregon Trail has **three defensible "first" years**; Carmen Sandiego *"was not intended as an educational game at release"*; and **"The Learning Company" names two different companies** post-1995, which bears on `slam-dunk-typing`'s 1999 reissue already in the wiki.

**Next: a `product-manager` spec.** |
| **THE HARDWARE — the wing that teaches what a machine is made of** (bonus wing) — **✅ PHASE 1 BUILT + PLAYED 2026-09-14** (`js/hardware/hub.js` + `stations.js`, ACT 8 on the back wall, opens at Level 20). Two stations walkable — Apple IIe → Stickybear Typing, MS-DOS PC → Gizmos & Gadgets — the **boot line is the verb** (`]CATALOG` lists the disk, `C:\>DIR` the directory, then the program takes the screen). **⚠️ ONE THING IS MISSING AND IT IS THE THING TREVOR MOST WANTS: the wing has NO EXCLUSIVE CARDS YET** — see the row below. **✅ SPECCED + 12 DECISIONS TAKEN 2026-09-14: `docs/specs/hardware-wing.md` §0.** *(Working names both retired: "The Computer Room", then "THE DEN".)* | Trevor, 2026-09-13/14 | **⚠️ RE-FRAMED 2026-09-14 — it is a SUBJECT, not a room, and that is the headline.** Trevor killed the room premise: *"the den analogy isn't working for some of these games which would have been on a PC which likely wasn't in a den but a home office (or wherever computers were in that era — my childhood we had a home office once dial up internet came about)"* → *"Maybe we scrap the den and go with The Hardware and use that to teach what hardware means — so all the history cards are about specific hardware and can be related to the game or system at play."* **The room name kept failing because the room kept CHANGING** — the C64 lived in the living room because it plugged into the TV; the tower moved to a home office the moment dial-up needed the phone line. No one room holds forty years. Naming the wing for its subject dissolves that and buys the wing something to TEACH: a child does not arrive knowing the word "hardware". *(Precedent: Acts 6 and 7 are already named for what they contain.)* <br><br>**The other eleven decisions, in brief** (full record + reasoning: spec §0): **spine** = order by the room the machine migrated into (living room → den → home office → bedroom → pocket — the failed room name becomes the content: *the machine came closer to you every decade*); **cards** = PAIRED, a machine card *and* a component card per station (the component is the lesson — the RF modulator, the floppy, the CD-ROM, the sound card, the null-modem cable, the modem, the LCD); **existing hardware cards STAY** in the curriculum and are cross-referenced into the wing's gallery, greyed and tagged *found in the arcade* — nobody's earned number ever shrinks; **verb** = the boot line (you type `CATALOG`, the machine wakes); **RTS** = Warcraft II (the null-modem cable is a real hardware beat, and it is the same world as the WoW terminus); **BOTH MMOs here** — EverQuest *and* WoW, reversing the spec's one-per-wing recommendation, because on the hardware thesis they are a PAIR (EverQuest = 56k and the tied-up phone line, WoW = always-on broadband) and splitting them cut the dial-up→broadband story in half; **Space Cadet stays** (it came *with* the machine); **Pinball Construction Set → Act 6's maker world** (software that makes software); **Epic/Pinball Fantasies → the Server Room arc** (shareware/BBS = how software *travelled*); **physical pinball → its own alley in the arcade** (a table and a screen are not the same machine); **The Sims + RollerCoaster Tycoon → a proposed builder room** (see new rows below). Act number stays `num: 8` by default, not blocking. <br><br>**Original 2026-09-13 record follows — some of it argues from the room premise the re-frame replaced.** **The act now has a purpose, and it absorbs three earlier proposals.** It began as a placement problem: the Apple IIe and the MS-DOS PC were stood at the head of Act 2's and Act 3's cabinet walls as set dressing, and Trevor rejected it on sight — *"on the cabinet selection they look out of place next to traditional cabinets."* **He is right, and the reason is the design:** an arcade cabinet is a tall box you STAND at; a home computer is a low thing you SIT at. Side by side in one row they read as two different KINDS of object, and a row is a row of one kind. The fix was never to restyle them — it was to give them a room. Then he named what the room is FOR: <br><br>*"The idea of this wing/act with has stickybear and gizmo and gadgets is that we will be going through computer hardware history — **history cards discovered here will be all about computer hardware through the ages**."*<br><br>*"And of course we need to have computer pinball, tycoon, sims, age of empires / Warcraft, and other iconic favorites eventually leading to say an mmorpg like EverQuest or World of Warcraft."*<br><br>**Why this is strong:** it is the one wing whose CABINETS ARE THE SUBJECT. Everywhere else the machine is a frame around a game; here the machine IS the history, and the card you pick up is about the hardware you are standing at. It also gives the `DRAW A REAL THING` rule its natural home — `research/wiki/tech/console-hardware-silhouettes.md` now carries sourced, photograph-grounded silhouettes for the Apple IIe and a period beige PC (built 2026-09-13, with the reference photos stored in the vault under `research/wiki/media/`), and both machines are **already drawn and committed** as `HOME_MACHINES` in `js/ui/cabinet-art.js`, waiting for their room. <br><br>**It absorbs / reconciles:** (a) the **educational-software act** proposal above — Stickybear and Gizmos & Gadgets land here rather than as Act 2/3 set dressing; (b) the **Act 8 "Guild Hall" MMORPG** proposal below — an MMO is no longer its own wing, it is **this wing's terminus**, which is better history (the arc genuinely runs hardware → home PC → LAN → online); (c) the open **bonus-act numbering** question, which this makes more urgent, not less. <br><br>**⚠️ CONTENT RATING — a new policy, and the first time this game has had one.** Trevor: *"This is getting into teen/mature content which is fine at this point it is a separate act, but **still shouldn't get into gore, sex or other adult themes**."* Written into `.claude/rules/product.md` §Content Rating. The floor is unchanged and non-negotiable: `js/word-blocklist.json` is the single safety floor every path enforces (security.md rule 7) and **a wing may never lower it** — the same house law as Survival being opt-in and settings only ever making play safer. <br><br>**✅ THE SWAP QUESTION — ANSWERED 2026-09-13, and the answer is DON'T.** Trevor asked: *"Understand that there is some that were already in the top 25 — maybe what we can do is swap out a true arcade game into its spot and slot it into the home computer wing?"* It is a sound mechanism and it is not needed, because **the 25 already tell the arcade→home story, and the design bible already names the exact machine for every level in Acts 2–4.** Audited against the act files: <br><br>· **Act 1 (L1–5)** — five genuine coin-ops. Arcade. <br>· **Act 2 "The Computer Wing"** — *"Computers and consoles from different eras line the walls, each one running a classic game."* Per level it already specifies the object: L8 Tetris *"a computer running the original"*, L9 Mario *"the NES in the center of the room"*, L10 Zelda *"a gold-cartridge NES beside a wooden TV"*. <br>· **Act 3 "The Basement"** — *"neon signs, LAN cables, carpeted floors"*; L11 *"a Genesis console"*, L13 Myst *"a computer running the first great CD-ROM game"*, L14 *"a SNES cartridge"*, L15 *"a Game Boy Pocket on a backlit stand"*. <br>· **Act 4 "The Command Center"** — *"server racks, glowing monitors, the early internet humming."* <br>· **Act 5 (L21–23)** — three real coin-ops, back in the arcade. <br><br>**So swapping arcade titles INTO Acts 2–4 would fight those acts' own premises** — you would be putting coin-ops in a server room. **The real defect is that the ART contradicts the design bible:** the select screen draws roughly twelve of the twenty-five as upright arcade cabinets when the act files say NES, Genesis, SNES, Game Boy, and PC. <br><br>**And that is why the Apple IIe looked out of place.** It was the only machine in the row drawn as a *machine* — everything beside it was a console or a computer wearing a cabinet costume. Fix the costumes and it would have fitted; give it its own room AND fix the costumes and both are right. Tracked as its own item: **"Draw Acts 2–4 as the machines the design bible already names"** (see §3), using `research/wiki/tech/console-hardware-silhouettes.md`, which exists for exactly this and already carries NES, SNES, PlayStation and a period beige PC. <br><br>**⚠️ Which leaves the collision, resolved WITHOUT a swap: Age of Empires stays at Level 18.** The wing takes a different RTS — **Warcraft II / StarCraft / Command & Conquer** are all unassigned and equally iconic, and the cabinet rule is satisfied with nothing moved. Same for the sim slot: L16 is *SimCity 2000*, so the wing should take **The Sims** or **RollerCoaster Tycoon** rather than another Sim*City*. **Original note, kept for the reasoning: Age of Empires is ALREADY Level 18** (Act 4, Command Center). The arcade-cabinet rule is one game per cabinet, never reused. **Warcraft, StarCraft, Command & Conquer, Civilization, RollerCoaster Tycoon, The Sims, SimCity (note SimCity 2000 is Level 16 — a distinct title, so *SimCity* or *The Sims* is allowable, a *SimCity 2000* reskin is not), Myst (Level 13 — taken)** all need checking against the assignment table the same way. <br><br>**Open questions for Trevor (none blocking the research):** the wing's name; where it sits in the back-wall order and what unlocks it (Acts 6 and 7 both gate on finishing Level 25 — is a hardware museum something a player should reach EARLIER?); and **what you DO at a machine** — the cards imply "walk up, and the machine tells you what it was", which is a gallery rather than a game, and that may be exactly right. <br><br>**⚠️ DATA-MODEL QUESTION the card idea raises:** history cards currently attach to a LEVEL, by the earliest level whose unlocked keys can spell the card's word (INV-56). **A bonus wing has no levels**, so a hardware card pool needs a second attachment axis (by machine/station) or an explicit level floor — every key is already unlocked by the time a wing opens, so "earliest typeable" degenerates. Decide before authoring cards. <br><br>**Next step:** a `product-manager` spec (roster + rating policy + card model + unlock), then `arcade-historian` for the hardware era pass. |
| **THE SERVER ROOM ARC — when the LAN became the internet** (bonus wing) | Trevor, 2026-09-13 | **New direction.** Act 4's *"server racks, glowing monitors, the early internet humming"* is where games **started** talking to servers — client/server, the client still a box in your living room. Trevor: *"We can still evolve into a server room and keep that design for a later arc that has all online played games turning the LAN into an internet one (Xbox Live, Nintendo online, computer games online like EverQuest or Counterstrike, etc)."* <br><br>**This is the act where the OTHER PLAYERS ARE REAL** — which is both its whole point and its hardest constraint, because security.md is local-only and this is a children's game. Act 6 already solved the shape once (companions are NPCs/scripted, never networked), and Act 7 solved it again with **ghosts — you race yourself**. The honest version here is probably the same move a third time: the "server" is a fiction the game runs locally, and what crosses the wire is nothing. <br><br>**Era anchors to research:** Quake/QuakeWorld and the LAN party, Counter-Strike (1999 mod → 2000), EverQuest 1999, Xbox Live 2002, Nintendo Wi-Fi Connection 2005. <br><br>**It supersedes nothing and absorbs one thing:** the MMORPG row below is folded into THE COMPUTER ROOM as *its* terminus; this arc is the broader "everything went online" story, of which an MMO is one branch. Decide whether they are one wing or two before either is built. <br><br>**⚠️ Accuracy guard (Trevor, unverified — cite before use):** a 90s handheld links by **cable**, not wirelessly — wireless handheld play is late-2000s/2010s. Do not draw a wireless 90s handheld. <br><br>**Next step:** `product-manager` spec. |
| **THE FEED — social games, then mobile** (bonus wing) | Trevor, 2026-09-13 | **New direction, and the only era the game has not touched at all.** Trevor: *"an act we haven't even tried to mimic yet is Farmville (Facebook games) and then the uprise of mobile games — angry birds, clash of clans, candy crush, etc."* <br><br>**Why it belongs:** the curriculum currently ends its historical arc in the late 90s and then goes present-day abstract (L24 name entry, L25 word processor). Social-then-mobile is the **actual next decade** of how most people played, and it is the era Oona's generation was born into — the first act that would be about *her* lifetime rather than her father's. <br><br>**⚠️ And it is the act with the sharpest ETHICAL problem this project has faced, which is a reason to build it THOUGHTFULLY rather than a reason to skip it.** The defining mechanics of this era are the ones `product.md` exists to forbid: energy timers that gate play, streak pressure, daily-login obligation, artificial scarcity, and monetised impatience. *"The game should only ever stop a player's flow with joy, never with punishment"* rules out every one of them. <br><br>**The interesting design question is therefore whether this act can DEPICT that era honestly while refusing its mechanics** — the same trick Act 7 pulled on racing (a genre that punishes for a living) and the rhythm act will have to pull on timing windows. There is also a real teaching opportunity: a child who grows up recognising a manipulative mechanic is better off than one who does not. **Do not build a Skinner box to critique Skinner boxes.** <br><br>**Open:** whether a typing game can represent tapping/swiping at all without the mobile-input problem `research/mobile-touch-typing.md` already ruled out (the game is not playable on touch, and a soft QWERTY is the one option the evidence argues hardest against). This act may be about those games without being played like them. <br><br>**Next step:** `product-manager` spec, then `arcade-historian` for the era pass. |
| ~~**⛔ THE HARDWARE's EXCLUSIVE CARDS**~~ **✅ BOTH BUILT STATIONS FULLY CARDED 2026-09-15** | Trevor, 2026-09-14 | **Trevor, on seeing the wing take shape:** *"I like the idea there are exclusive cards in each act/wing to collect. This drives replay behavior to each set of games instead of just to the game in general. Love that."* <br><br>**So this is the wing's POINT, not a nicety** — a per-wing card set is what makes a wing worth returning to rather than visiting once. Phase 1 ships the whole mechanism for it (`WING_CARDS`, `cardsForStation`, `pickGuaranteedStationCard`, a namespaced `hw:<station>` rotation key that needed NO save-schema change) and `WING_CARDS` is **deliberately empty**. <br><br>**Why empty rather than written:** every fact on a card a child reads is citation-verified research in `research/wiki/**`, never model memory (CLAUDE.md; journal **F7** — an overstated attribution once shipped on a child-facing card; **F29** — a source's SILENCE is not a licence to default). The components this wing wants to card have **no page in the vault**: the **Disk II drive** (distinct from the floppy MEDIUM, which is already carded at L10), the **RF modulator**, the **CD-ROM**, the **sound card**, the **null-modem cable**, the **LCD panel**. Writing them from memory is the single thing this project has been burned by most. <br><br>**The paired model they fill** (spec §0.3): each station yields a MACHINE card *and* a COMPONENT card — the machine is the museum label, the component is the lesson, because "hardware" is a word a child learns by being handed one touchable thing at a time. <br><br>**✅ UPDATE 2026-09-15 — the blocker above was ALREADY STALE when it was written.** Lane A of the very same 2026-09-14 wave landed all seven component pages (`research/wiki/tech/{disk-ii-drive, cd-rom-drive, rf-modulator, sound-card, null-modem-cable, lcd-panel, dialup-shared-phone-line}.md`), each ending in a `## Card-ready facts` section whose sentences carry their own `[fetched]` sources — so the components were researched and the row (and a matching code comment) said they were not. Two lanes of one wave resolved each other's dependencies without updating each other's prose. <br><br>**Landed:** (1) the two COMPONENT cards for the two BUILT stations — `hw-disk-ii` (THE DISK II DRIVE, 1978) and `hw-cd-rom` (THE CD-ROM, 1984), lifted from those card-ready sections. (2) **THE REVEAL, which did not exist.** `wakeUp()` wrote the card id into the save and drew nothing — the player collected cards they never saw. `drawCard()` in `js/hardware/hub.js` now shows the card when they press Space to leave (spec §Phase D), on canvas, echoing the DOM `.history-card`'s palette, tilt and 0.4s drop-in; crediting still happens at wake so walking out with Escape never loses it (Act 6 TF-T1). (3) A **latent bank-scoping bug** in `js/main.js`: the level-complete counter tested only for `'wing'`, so an ACT card — which does reveal, in Free Play — would have been counted against the ARCADE bank and read its total. Same class as INV-100, one bank later, fixed before act cards have content. (4) `scripts/playtest.mjs --at=hardware:<station>` — the wing had **no playtest target at all**; it now defaults to 2 visits because a one-card pool only reveals itself as non-rotating on the second. <br><br>(5) **THE MACHINE HALF, same day.** The historian lane returned `apple-iie.md` and — for the beige tower — an honest substitute, so both built stations now hold a PAIR: `hw-apple-iie` (**THE APPLE IIe**, word `lowercase`: *"the first Apple computer that could type small letters… everything before it came out SHOUTING IN CAPITALS"* — chosen deliberately, because this is a typing game and the station is running Stickybear Typing) and `hw-mpc-badge` (**THE MPC BADGE**, 1993). **The wing bank is 4, and both stations' rotations now actually rotate** — verified by playing each station twice: visit 1 hands over the component card, visit 2 a different one, `CARD 2 OF 4`, correctly marked NEW!.

⚠️ **The beige 1993 tower could not be carded as specced, and that is the honest outcome, not a gap.** It is a CATEGORY, not a product: nothing fetchable says anything true about "a beige box", and the research page says in as many words *do not write a card about why computers were beige* (F29). What IS sourced is the **MPC badge** — a published minimum spec with a licensed logo you could look for in a shop, which is exactly what made a beige box a "multimedia computer". ⚠️ **Naming guard recorded in code:** spec §0.3 calls station 4's machine card "THE MULTIMEDIA PC"; whoever builds station 4 must decide which card owns that name.

**Remaining:** the other five components are researched (`rf-modulator`, `sound-card`, `null-modem-cable`, `lcd-panel`, `dialup-shared-phone-line`) but deliberately **not carded**, because their stations are not built — a card for an unbuilt station raises this bank's denominator with a `???` the player has no route to. Their rows wait on their stations, not on research. Pinned by **INV-104**. |
| ~~**Levels 1–3 have NO history cards at all**~~ **✅ LEVEL 1 FIXED 2026-09-15** — the beginner has a collect loop | measured 2026-09-14 | **Structural, not an oversight:** a card is found by TYPING its word, and `J F D K S L` has no vowel, so nothing is spellable until A arrives at Level 4 (Word Bank Principle). Measured distribution: `0 0 0 2 2 | 3 2 6 4 2 | 5 6 7 2 2 | 1 2 2 1 3 | 1 1 1 2 2`. **The reward is inverted relative to where a beginner spends time** — Act 1 has 4 cards across 5 levels, Act 3 has 22, and a five-year-old replays Levels 1–3 more than anything else in the game. <br><br>The act-card layer as now specced **does not fix this** (it gates at L15), and that cost is stated honestly in its §0.2 rather than papered over. The candidate fix is a card whose moment word is a PATTERN token — `jf` (the raised bumps on F and J) — for which precedent already exists in the bank (`\o/`, `386`, `56k`, `1969`). Cheap, independent of the act layer, and ⚠️ must not smuggle real words into levels that are deliberately wordless. <br><br>**✅ BUILT 2026-09-15 — Level 1 now carries the first card a beginner can ever find.** `home-row-bumps`, word **`jf`** (a pattern token, so the Word Bank Principle is untouched — and it is already Level 1's own drill, *"j, f, jf, fj"*), title **THE BUMPS ON F AND J**. Research: `research/wiki/tech/home-row-bumps.md`. <br><br>**⚠️ ITS YEAR IS `UNKNOWN`, AND THAT IS THE SOURCED ANSWER, NOT A PLACEHOLDER.** The historian lane went looking for the origin and found the well-known story is wrong twice over: US 6,667,697 B2 (usually credited) was **filed** 2002 and **granted** 2003, and **does not claim the bumps** — its own prior-art section describes them as already existing, and its actual invention (raised *edges* forming a finger cradle) never shipped. ISO/IEC 9995 could not be confirmed to mention tactile marks at all. Two articles written specifically about the bumps give no origin. The bank already has precedent for a non-numeric year (`1970s`, `LATE 1980s`). Verified winnable: Level 1 won twice at 34 keypresses, card revealed both times (`--at=complete:1 --laps=2`). **`TOTAL_CARDS` is now 61** (derived, never hard-coded — INV-21). <br><br>**Still open: Levels 2 and 3 have no card.** `D K` and `S L` add no vowel, so the same pattern-token trick is the route (their own drills are `dk`, `sl`, `dksl`…), but each needs a subject worth carding, which is an arcade-historian ask. A third of Act 1 is still unpaid on replay. |
| ~~**Five levels have exactly ONE card, so their "rotation" never rotates**~~ **✅ SWEPT 2026-09-15** | measured 2026-09-14 | Levels 16, 19, 21, 22 and 23 hold one card each. `pickFromPool` prefers uncollected then rotates — with a pool of one it returns the same card forever, so those levels pay nothing on any replay after the first. Cheap `arcade-historian` work against the EXISTING axis (no new mechanism), and independent of the act-card feature.

**✅ DONE 2026-09-15 — and the sweep took Levels 2 and 3 with it.** ⚠️ *The distribution string that was here (`… | 3 2 6 4 2 | 5 6 7 2 2 | …`) went stale within hours, when the discrete-maths batch and the `1==1` pair landed below. Live distribution as of the audit:* `1 1 1 2 2 | 4 2 6 5 3 | 7 7 7 2 2 | 2 2 2 2 3 | 3 2 2 2 2` (74 level cards + 1 secret = 75). Every level hides a card; every level from 4 up rotates on replay. Seven new cards, 7/7 sourced, none dropped:

| Level | Word | Card | Why it lands there |
|---|---|---|---|
| 2 | `jdk` | JAVA — named in a room full of coffee cups | uses BOTH of L2's new keys |
| 3 | `ls` | LIST — the Unix command, since 1971 | uses BOTH of L3's new keys; best-evidenced page of the pass (two primaries 54 years apart, the 1971 man page signed `dmr, ken`) |
| 16 | `555` | THE 555 CHIP | `5` is L16's own key |
| 19 | `win95` | WINDOWS 95 — where the Start button came from | the `9` is the gate |
| 21 | `1=1` | THE EQUALS SIGN, 1557 | the `=` is L21's own key, and L21's content already IS equations |
| 22 | `\n` | THE NEW LINE — the typewriter lever split in two | the `\` is L22's own key |
| 23 | `o'reilly` | THE ANIMAL BOOKS | deliberately the APOSTROPHE — L23 teaches two keys and `` `hack` `` only exercised the backtick |

**⚠️ THE CONSTRAINT THAT MADE THOSE LEVELS SPARSE, now written into the code:** a card attaches to the EARLIEST level that can spell its word (INV-56), so it only LANDS on a late level if its word CONTAINS one of that level's own new characters. `6502` looks like a perfect Level 16 word and is not — `0` and `2` arrive at Levels 20 and 19, so it would attach at Level 20.

**Two corrections the pass forced.** (1) My own `e-mail` lead for L21 was **rejected** — `email` already ships at L11, so it would have duplicated; the equals sign replaced it and is better. (2) `research/computing-history-moments.md` claimed Levels 1–3 *"could not receive a card"* because no word is spellable without a vowel. **The root cause, now named in that doc and in `levels/act1.md`: the vowel rule governs the WORD bank (what a child READS) and had been silently applied to the CARD bank (what a child TYPES).** Different constraints — a card token need only be typeable and citable. The bank had already accepted `\o/`, `386` and `56k` when that sentence was written.

**Verified by playing all seven levels twice each** (`--at=complete:<N> --laps=2`): every level winnable, zero console errors, and run 2 shows the *other* card at each of the five late levels. A **ratchet test** now pins the payout — every level outside a `STRUCTURALLY_SINGLE` allowlist must hold ≥2 cards, and the allowlist is asserted in both directions so it can only shrink.

**Remaining, and structural rather than unfinished:** Levels 1–3 hold one card each because their entire cumulative alphabets are `fj`, `fjdk` and `fjdksl`. `jf`, `jdk` and `ls` are already three of the very few citable tokens that exist in two, four and six letters. Check a fourth is even possible before treating this as a TODO. `TOTAL_CARDS` 61 → **68**. |
| **◐ ACT-EXCLUSIVE CARDS — Act 1 written 2026-09-15, Acts 2–5 outstanding** | 2026-09-14 | The layer shipped 2026-09-14 as MECHANISM ONLY, gated at Level 15, surfacing in Free Play (`docs/specs/act-exclusive-cards.md`). **Act 1's four are now written**, all sourced to **Atari's own service manuals on the Internet Archive** — mostly the manual for *Breakout*, which is Level 1's own cabinet, so these are primary documents about the exact machine in the game: `act1-quarter` (THE COIN DOOR, *"they accept quarters only"*), `act1-marquee` (THE MARQUEE), `act1-attract` (ATTRACT MODE), `act1-initials` (THREE LETTERS). Research: `research/wiki/tech/{arcade-coin-door, arcade-marquee, attract-mode}.md`, `research/wiki/culture/high-score-initials.md`.

⚠️ **FIVE PLAUSIBLE SENTENCES WERE DELIBERATELY NOT WRITTEN**, because no institutional source carries them — each is exactly the kind of fluent claim journal **F7** is about: *why* a quarter rather than a nickel; *how* marquee artwork was printed; whether attract mode came to video games **from pinball**; whether everyone's initials started at **AAA**; and **why exactly three initials** — whose only located explanation (an Atari designer saying it limited obscenities) is a single unattributed blog sentence with no original interview, publication or date. A superlative was also caught before it shipped: **Asteroids was not the first** to take initials — Exidy's *Star Fire*, December 1978, precedes it.

⚠️ **TWO latent defects this content activated, both now fixed — and the first was a ONE RULE VIOLATION.**

  1. **A Free Play session could never be won** (`docs/testing/FINDINGS.md` **TF-A1**). `js/main.js` latched "the moment word was typed" behind `!state.freePlay` — correct for years, because only curriculum levels had cards — while the win gate (`cardPending`) had no such exclusion. With a non-empty bank the gate armed and never cleared: no timer, no failure message, just a child typing sentences until an adult closed the tab. Measured before the fix: the act word arrived correctly as the third pattern, then **250+ further sentences with no completion**. After the fix the same session completes in **28 seconds**.
  2. **The act word was served twice** — the act branch spliced its own pattern AND the generic card-injection block acted on the same `state.currentCard`.

  Both were invisible while the bank was empty, and both were caught by PLAYING, not by any gate — `make test-fast`, `make test-integration` and `static-host-check` were green on both sides of the One Rule violation. New integration suite `tests/integration/act-cards.test.mjs` (INV-102/INV-100) now plays a real Free Play session, asserts it completes, and counts the word.

**Outstanding: Acts 2–5, sixteen cards.** Spec §5.5 wants four per act *because* uniformity is the feature (*"every shelf reads ◆ n / 4"*), so the shelves are uneven until they land. Act 4 is the best-covered in the vault, Acts 2 and 5 the least — one arcade-historian pass each. |
| ~~**No playtest target for THE HARDWARE or for Free Play**~~ **✅ BOTH ADDED 2026-09-15** | 2026-09-15 | Two wings/surfaces had shipped with no way to drive them interactively, which is why nobody had ever looked at them: THE HARDWARE's missing card reveal and the act layer's unwinnable Free Play session were both found only once a target existed. Added `--at=hardware:<station-id>` and `--at=freeplay:<1-25>` to `scripts/playtest.mjs`; both **default to 2 runs**, because a single run cannot show whether a pool rotates. Documented in `scripts/README-playtest.md` with the two traps each one hides. Also hardened `SNAPSHOT.cardShown` to require the complete OVERLAY, not just `#history-card` — the card element is a CHILD of the overlay and keeps its own visibility class, so the old read reported last screen's card after the overlay was dismissed (a stale read that cost a real debugging detour; journal F28). **Still open:** no `capture-hardware.js`/`capture-freeplay.js` for the screenshot tree — `docs/features/hardware-wing.md`'s `capture:` field points at the playtest target rather than a fabricated script, which the content-librarian flagged rather than inventing. |
| ~~**The journal's own index was silently dropping entries**~~ **✅ FIXED 2026-09-15** | found 2026-09-15 | `docs/journal/learnings.md` held 44 rows for 49 lesson files and topped out at **L44**. Cause: `JOURNAL.md` and `scripts/wiki-search.mjs` both define the kinds as `learning | observation | failure`, and five entries had been written `kind: lesson` — a word that is not in the enum, reads perfectly naturally, and is arguably better English. An entry with an unrecognised kind is written to disk, **passes lint**, and then appears in no view at all. **Three of the five were not from this session** — L45 (2026-07-27), L46 (2026-09-11) and L47 (2026-09-13) had been invisible for up to seven weeks, and two of them are high-importance entries *about silent failures*. <br><br>**Root cause:** lint checked `kind` for PRESENCE but not VALIDITY, while the sibling field `status` had a proper enum check. Presence is the weaker half — a missing field fails loudly, a *wrong* field fails silently, and this one selected a destination, so a bad value fell off the end of the bucketing map and the record ceased to exist downstream. <br><br>**Fixed:** all five entries corrected (learnings.md 44 → 49 rows); `--lint` now validates `kind` against the enum AND cross-checks the id's letter prefix against it (`L49` + `kind: lesson` is now two errors, not zero); `--index` now reports any entry it could not bucket instead of printing only the total it read. Both guards verified by deliberately reintroducing the bad value and watching them fire. Journal **F33**. |
| **◐ EVERY KEY MEANS TWO THINGS — a math-vs-code decoding sub-theme · ✅ PROOF PAIR SHIPPED 2026-09-15** | Trevor, 2026-09-15 | **Where it came from.** Trevor, on the freshly-shipped `1=1` card: *"1=1 is essentially a primitive Boolean conditional (though the coding one would be 1==1 or 1===1 depending on the language)"*, then *"1=1 in math would be equality — in engineering yes this is an assignment which isn't right"*, then the idea that makes it a feature rather than a wrinkle: **"Maybe each card could help decipher these differences — as we have each one discoverable."**

**The insight.** A card is found ONE AT A TIME by typing its word, so each card can decode exactly one idea and the collection teaches the differences cumulatively. `1=1` and `1==1` stop being an ambiguity and become a PAIR: mathematics had `=` for equality for four centuries, code took `=` to mean *"make this equal to that"*, so it needed a doubled sign for *"are these the same?"*. Neither card has to carry both meanings; the collection does.

**Why it fits this game specifically:** the bank is already full of cards about KEYS rather than about computers — `asdf` (1868), `jf` (the home-row bumps), `\o/` (ASCII), `\n` (the new line), `1=1` itself. This is that seam, named. And the placement is the elegant part — **each card lands on the level that teaches its key**, because INV-56 attaches a card to the earliest level that can spell it. The card explaining what `,` means arrives the day you learn `,`.

| Key | Maths | Code | Lands on |
|---|---|---|---|
| `;` | — | ends a statement | **L4** — and this is the game's own "eighth key", which it refuses to name until the Level 20 easter egg |
| `,` | separator | argument separator | L13 |
| `.` | decimal point | member access | L14 |
| `/` `//` | division | path separator · comment | L15 |
| `=` `==` | **equality** | **assignment · comparison** | **L21** ← the proof pair |
| `[ ]` `\` | intervals, sets | array index · escape (`\n` ✅ already carded) | L22 |
| `*` `^` `%` `!` `<` `>` | multiply, power, percent, factorial, compare | pointer/wildcard, XOR, modulo, NOT, compare | L24 — all Shift-gated, so they cluster on the level that teaches Shift |

**Status: proof first, by Trevor's choice.** Source and build only `1==1` at L21, see how the decoding actually reads to a child, and scale into the map above only if it works. ⚠️ The `;` card at L4 is the standout and also the most delicate — it would put the eighth key's CODE meaning on a Level 4 card while `easter-eggs.md` deliberately withholds its NAME until Level 20. Decide whether those collide before writing it.

**✅ THE PROOF PAIR SHIPPED, and it works in play.** `1==1` (**EQUALS, TWICE**, 1972) now rotates against `1=1` at Level 21. Played three laps: run 1 WI-FI, run 2 `1==1`, **run 3 `1=1`** — the pair lands back to back, so a player finds one and the next replay hands them its counterpart. That is Trevor's idea working exactly as described, with neither card carrying both meanings.

**The origin story was sourceable, from primaries** (the win was the TUHS mirror of Ritchie's home page, after Bell Labs 403'd): ALGOL 60's Revised Report separates `:=` from `=`; **Ken Thompson's *Users' Reference to B*, 7 January 1972** gives the two signs their two jobs verbatim; and Ritchie's *Development of the C Language* calls the choice *"controversial… a matter of taste"* — ⚠️ **controversy, not regret**, which is how the card is written. **Trevor's SQL hunch CONFIRMED** against Oracle, PostgreSQL and MySQL docs: SQL uses `=` for comparison, so `1=1` is a syntax error in one language and a true statement in another.

**⚠️ THE FIND THAT MAKES THE WHOLE SUB-THEME, and it predates computing by 171 years.** In 1801 Gauss introduced **≡** for congruence *because Legendre was already using plain `=` for it* — in his own words, *"to prevent any ambiguity."* Identical collision, identical fix: invent a near-twin sign. That is why `modulo` is in this batch and why the two pages are cross-linked.

**✅ Discrete-maths half shipped too, 6 cards, spread by spelling:** `edge` L6 (COUNT THE EDGES, 1750), `odd` L9 (c. 300 BC), `graph` L10 (SEVEN BRIDGES, **1735**), `prime` L11 (c. 300 BC), `modulo` L11 (1801), `boolean` L12 (Boole, 1847). **`TOTAL_CARDS` 68 → 75.** All six levels played twice, every one winnable, zero console errors.

**Corrections the pass forced.** (1) **Seven Bridges is 1735, not 1736** — presented to the St Petersburg Academy 26 August 1735; "1736" is the proceedings VOLUME year, and my brief had it wrong. (2) The `edge` card is titled **COUNT THE EDGES, not "Euler's formula"** — Euler did not discover it (Maurolico 1537, Descartes c. 1630), so a title naming him beside a 1750 date would overstate exactly the way journal **F7** is about. (3) Euclid does not say "infinite" — IX.20 is *"more than any assigned multitude"*, so the card says "never run out". (4) Two cards arrived with British spellings (`maths`, `sweets`) against a bank that uses `math`/`program`; normalized — spelling only, no claim touched.

**Dropped rather than padded:** `proof` (a definition, not a story — the idea of proof now lives inside the `prime` card), `truth` (attribution contested between Peirce/Wittgenstein/Post), `sum` (only the schoolboy-Gauss story, the too-good-to-check class), `binary`/`bit`/`base`/`node`/`even`/`logic` (the bank already tells the binary story at L20–22; `logic` would duplicate `boolean`). **`xor` is the named best candidate for a sequel** — the picture *"cake or ice cream, not both"* is lovely, but it has no person, date or institution, and L14 is card-poor at 2.

**✅ RULED 2026-09-15 — THE EIGHTH KEY KEEPS ITS ANONYMITY.** Trevor: *"Let's keep it this way."*

Asked whether the Level 20 confession is fired by being able to TYPE the name. **It is not** — it fires there because L20 is the terminal, *"the level where the computer is finally earned"*, and the line (`THE EIGHTH KEY HAS A NAME. / PROGRAMMERS END EVERY LINE WITH IT;`) deliberately ENDS with the character without ever naming it.

**Measured while answering, and it is worth keeping: `;` is the ONLY symbol whose name lags its key.** Key at L4, "semicolon" first spellable at L13. Every other symbol's name is already spellable by the time the game teaches the key — `,` L13/L13, `.` L14/L10, `/` L15/L5, `-` L21/L12, `=` L21/L10, `[ ] \` L22/L13, `` ` `` L23/L13, `'` L23/L10. **So the mystery key is not arbitrarily withheld: it is the one key a child genuinely cannot spell the name of when they meet it.** That is a better justification than the one previously written down, and it argues FOR the anonymity rather than against it.

**And the Shift row is fully unblocked for whenever it is built:** all 21 names (exclamation, ampersand, caret, tilde, …) are spellable well before Shift arrives at L24. Nothing lags, so the whole row can name itself at once.

**Consequence:** `CLAUDE.md`'s eighth-key rule and **INV-29** (the static grep that fails the build on the word "semicolon" in player-facing strings) both stand, unchanged. A `;` card in the symbol sub-theme may show what the key DOES in code, but must never name it. The other ten symbol reveals are unaffected and remain available. Also believed-true-but-unsourced and worth a future pass: that FORTRAN is where `=`-for-assignment began (the CHM holds the 1956 primary; the fetch returned title and date but no body), and that "graph" was coined by Sylvester in 1878 — *the idea came 143 years before the word* would be a lovely card. |
| **A keyboard-reachable, UNCOUNTED easter egg** | 2026-09-14 | `.claude/rules/easter-eggs.md` already records the open question: **the moth is mouse-only**, which sits oddly in a keyboard-first game for a child learning to type. Distinct from act cards by design — an uncounted egg costs a player nothing when missed, whereas a counted `???` with no path is an obligation (product.md §1). |
| **Act 6 and Act 7 have no exclusive card sets** | 2026-09-14 | THE HARDWARE has `WING_CARDS`; the Text Worlds and the Speedway have nothing. Trevor's *"exclusive cards in each act/wing"* implies they should. Blocked on deciding each wing's attachment axis (a text world is not a station and not a level), which is its own small spec. |
| **⚠️ "PHASE" is undefined** — Trevor named three scopes: *"act/wing/phase cards"* | 2026-09-14 | Act = the five curriculum acts. Wing = the bonus wings (already served by `WING_CARDS`). **Phase is unresolved** — the spec lane explicitly refused to guess and recorded a working assumption that it is a synonym for act. If it is a genuine third scope it is a fourth bank and its own spec. Needs one sentence from Trevor. |
| **THE BUILDER ROOM — world-builders as their own genre wing** (bonus wing, unspecced) | Trevor, 2026-09-14 | **Spawned by a good diagnosis.** Offered Warcraft II / StarCraft / C&C for THE HARDWARE, Trevor instead questioned the framing: *"I do like all of these options — maybe since these are all world builder games which is a genre in and of itself a whole room could be devoted to this?"* He was reading real drift: THE HARDWARE had accumulated Warcraft II + RollerCoaster Tycoon + The Sims — a **genre cluster inside a hardware wing**, telling two stories at once. The builders move out; the network machines stay, because a cable and a modem ARE hardware. <br><br>**Candidate roster — none are in the core 25, so nothing is taken from anybody:** Populous (1989), Civilization (1991), Theme Park (1994), SimTower/SimAnt, RollerCoaster Tycoon (1999), The Sims (2000). **⚠️ SimCity 2000 (L16) and Age of Empires (L18) STAY in the arcade** — the room may *reference* them, never reclaim them (the same don't-take-content-away law that kept the hardware cards in place). <br><br>**Open:** how it differs from Act 6's maker world (there you build; here you run someone else's simulation and watch a system answer back) — that distinction is the spec's first job. **Next step:** `product-manager` spec. |
| **PINBALL ALLEY — a row of PHYSICAL tables off the arcade floor** (unspecced) | Trevor, 2026-09-14 | **Chosen over putting computer pinball and physical pinball in one place.** Arcades really did have a pinball row down one wall, apart from the video cabinets, and a table is a different object from a cabinet in exactly the way the Apple IIe was — which is the observation that started the whole hardware-wing thread. **A table and a screen are not the same machine, so they do not share a room:** 3D Pinball stays on a computer in THE HARDWARE; the alley holds tables with flippers. <br><br>**Already grounded:** the knocker solenoid and Gottlieb's pinball lineage are documented in `research/wiki/games/q-bert.md`, and `research/wiki/pedagogy/pinball-difficulty-settings.md` exists (and carries a scar: the "1979 NOVICE/EXPERT switch" claim this project invented and then had to retract — **cite before use**). **Next step:** `arcade-historian` era pass, then a spec. |
| **Act 8(?) — "The Guild Hall" / MMORPG era** (bonus wing) — **⚠️ SUPERSEDED 2026-09-13: folded into THE COMPUTER ROOM above as its TERMINUS, not its own wing.** Kept for the research and constraints below, which still apply. | Trevor, 2026-09-12 | **New direction, unspecced.** The MMORPG era as a typing act. **Why it fits better than it first looks: in an MMO, typing IS the game's social layer.** Chat, `/commands`, emotes, guild coordination, "LFG", calling an incoming pull — the keyboard is how you exist as a person in that world, not just how you move. That is a genuinely different typing motivation from every act so far (accuracy → speed → *expression under a shared goal*), and it is the natural home for the camaraderie Act 6 could only gesture at. **Existing research to build on:** Act 6's grounding pass already produced [[early-graphical-mmorpgs-1990s]], [[neverwinter-nights-1991]] (AOL, March 1991 — widely credited as the first multiplayer online RPG with graphics), [[mud]], [[mangband]] and the LORD/BBS-door family, and it explicitly **ruled these out** as Act 6's grounding — so they are unclaimed and already citation-verified. Era anchors to research properly: Ultima Online 1997, EverQuest 1999, RuneScape 2001, WoW 2004. **Hard constraints:** (a) **no real networking** — security.md is local-only, and this is a children's game, so "other players" are NPCs/ghost-notes/scripted companions, exactly the framing Act 6 landed on; (b) **the One Rule strips the genre's whole punishment economy** — no corpse runs, no XP loss, no gear loss, no PvP defeat, no griefing surface; cooperation and *grouping* are the mechanic, never competition; (c) it must not re-use a cabinet already assigned (arcade-cabinet rule). **Open:** does an MMO act belong before or after Act 7 (Speed/Racing), and does the numbering hold — see the numbering note below. **Next step: `product-manager` spec, then `arcade-historian` for the era pass.** |
| **Act 9(?) — "Make the Machine Do It" / learn-to-program** (bonus wing) | Trevor, 2026-09-12 | **New direction, unspecced — and arguably the game's thesis completed.** Typing teaches computer-science vocabulary, software-engineering words and practices, and **short one-line code samples that are discovered and assembled into something real over the course of the act** — while staying an **early-reader** experience, not a coding course. The game already says "typing unlocks the world"; this is the act where it unlocks *making*. **It has more existing scaffolding than any other proposed act:** the L20 binary→HELLO beat, the `hello world` history card + easter egg, the Hacker Manifesto coda, the whole hacker-culture card layer — and most of all **Act 6's "YOUR OWN WORLD" maker** (`js/textworld/maker.js`), where the child types words at a prompt and things appear in the scene above, then types `wake` and the world comes alive. That is already a proto-version of this idea; this act is its full expression. **The design tensions to resolve first, honestly:** (a) **real code needs symbols the curriculum unlocks LAST** (`( ) { } ; = < >` — Act 5), so this act either sits after L25 or uses a deliberately symbol-free command vocabulary; (b) an early reader can decode `draw`, `star`, `if`, `dark`, `loop`, `move` — so the language should read as **English imperatives** (`draw star`, `if dark then light`, `repeat 4`) rather than any real syntax, which is also how Logo/Scratch earned their audience; (c) **collect-and-assemble is the hook** — one-liners discovered like history cards, accumulating into a tiny program the child can run and see; the completionist loop is already proven (the Skulltula card system); (d) it must teach *practices* (name things well, small steps, try it and see, fix it — Backspace's "not going back, making it right" framing from L25) without becoming homework. **Do NOT invent the CS history from memory** — route era/attribution claims (Logo, Scratch, `hello world`'s origin, the Hacker Ethic) through `arcade-historian`/the wiki. **Next step: `product-manager` spec.** |
| ~~More easter eggs~~ **✅ ALL TEN BUILT — struck 2026-09-15** | `.claude/rules/easter-eggs.md`, whose section now reads **"Proposed — the menu is EMPTY"** (line 159) | **Every one of the ten shipped, verified in source:** moth (`js/ui/cabinet-art.js` `mothClickWired`), `sudo` + `allyourbase` (`js/main.js` `EGGS`), white rabbit (`js/themes/terminal.js`), rubber duck (`cabinet-art.js` + `DUCK_HINT`), dial-up chirp (`js/audio.js` `modemChirp` ← `js/mystery.js`), Y2K clock (`terminal.js` `Y2K_CLOCK`), themed 404 (`main.go` `LEVEL NOT FOUND`), eighth-key confession (`js/main.js` `EIGHTH_KEY_CONFESSION`), `hello world` (`js/themes/wordprocessor.js` `HELLO_EGG_LINE`). The one genuinely open successor is filed separately below (the keyboard-reachable egg — the moth is still mouse-only). Original menu: | 10-item curated menu: Grace Hopper moth, sudo, white rabbit, rubber duck, dial-up chirp, Y2K monitor, themed 404, the eighth-key confession, all-your-base, hello-world |
| Teacher/classroom mode, mobile/tablet, Godot port | tech.md "Future Considerations" | Far future |

---


**Act numbering is now an open question** *(2026-09-12)*: the built curriculum is Acts 1–5
(Levels 1–25), Act 6 is Text Worlds (built), Act 7 is Speed/Racing (designed, unbuilt), and
2026-09-12 added two more directions above. Four bonus wings hanging off a 5-act spine may want
a different organizing idea than a running integer — the bonus acts are **not** a linear
progression the way 1–5 are (they are parallel wings a graduated player chooses between, which is
already how Act 6's hub works). Worth deciding before a third one is built. Note also that each
new wing must respect the **arcade-cabinet rule** (one game per cabinet, no franchise reuse) and
that Acts 6+ all sit AFTER the full keyboard is learned, so they may use any key.

**⚠️ AMENDED 2026-09-13 (Trevor) — a bonus wing's unlock now depends on what the wing
ASKS OF THE PLAYER, not on a blanket rule.** His decision, in his words:

> *"I think the computer room at level 20 instead of 25 makes sense. We can keep the
> type/create your world levels after the entire keyboard has been unlocked — where the
> player can choose where their adventure goes next."*

So the line splits cleanly, and the split is about what the room is FOR:

- **Wings you READ and EXPLORE can open earlier.** THE HARDWARE is hardware history;
  its content is authored, so its key demands are ours to choose, and Level 20 is the
  game's own "the computer is the point" beat (binary → `HELLO`) — the strongest narrative
  doorway available, and wasted at 25. It also lands exactly where a completionist's
  supply of new cabinets runs dry.
- **Wings where you MAKE something stay at Level 25.** Act 6's text worlds — and above all
  "YOUR OWN WORLD", the maker — remain the reward for the full keyboard. Trevor's framing
  is the reason: that is the point *"where the player can choose where their adventure
  goes next"*, and choosing your own direction is a graduation, not a waypoint.

Act 7 (the Speedway) is unaffected and stays where it is.

**Mechanically** this means `doorUnlocked` (a single shared predicate in
`js/ui/cabinet-art.js`, currently `>= DOOR_UNLOCK_LEVEL` for every wing) becomes
per-wing: a registry row declares its own unlock level. That is one field, and the two
existing wings keep their current value, so nothing shifts for a player mid-game.

---

## 2b — Mobile & tablet support *(design, 2026-09-12 — Trevor)*

**Built 2026-09-12: the touch-device notice.** The title screen now tells a touch-only visitor
this cabinet wants a keyboard, under INSERT COIN. It **informs, never gates** (the One Rule holds
here too), and **self-dismisses on the first real keydown** — a keypress *proves* a keyboard is
attached, so an iPad with a keyboard case, a Chromebook, or a touchscreen laptop sees it for one
keystroke and never again. Detection is capability-based (`pointer: coarse` + `hover: none`),
**never UA sniffing** — UA strings lie and every sniff list rots. Desktop behavior is unchanged.
`index.html` / `css/screens.css` / `js/main.js` `initKeyboardNotice`.

### "Mobile support" is not one feature — it is two very different asks

**Tier A — tablet + a real keyboard. Genuinely supportable, and the honest win.**
iPad + Magic/Smart Keyboard, Android tablet + Bluetooth keyboard, Chromebook. **These already
work today** — real `keydown` events, real home row, the curriculum intact. What is missing is
only *layout*: the theme layout contract's reserved zones were measured at 1280×800, and a
9.7"/11" tablet in landscape is close but portrait is not. Work needed:
- Verify and tune the reserved/stage fractions at tablet aspect ratios (portrait especially),
  since `visual-validation.md`'s zones assume a landscape-ish frame.
- Confirm the keyboard guide and prompt panel stay legible at ~820px wide.
- Check the iPadOS **Magic Keyboard trackpad** does not make `hover: none` false in a way that
  changes the notice (it may report `pointer: fine` — which is *correct*, and simply means the
  notice never shows; verify rather than assume).
- Nothing about the input contract changes.
This is a layout-and-verification job, not a port. **Recommended: do this one.**

**Tier B — touch-only phone/tablet, no keyboard. This is a different game, not a port.**
Two independent blockers, and the second is the real one:

1. *Layout.* The OS on-screen keyboard eats roughly **40–50% of the viewport**, and on iOS Safari
   it shifts the visual viewport rather than resizing the layout viewport (the `visualViewport`
   API is how you would even measure it). The letter prompt, the keyboard guide, and the theme
   scene all live in exactly the space the OS keyboard would cover. There is no arrangement where
   the thing the child must READ survives the thing they must TYPE ON.
2. *Pedagogy — the hard one.* This game teaches **touch typing**: home row, finger
   assignment, `FINGER_MAP`, `KEY_REACH`, two hands, muscle memory built on the F and J bumps.
   A glass keyboard teaches **thumb typing**. It is not a degraded version of the curriculum, it
   is a contradiction of it. Shipping it would quietly teach the opposite of the thing the game
   exists to teach.

If Tier B is ever wanted anyway, the options are — in order of honesty:
- **Decline it, and say so warmly.** (What we do today.)
- **A bespoke in-game on-screen keyboard**, drawn on our own canvas rather than summoned from the
  OS, so we control the layout and never lose the prompt. Solves blocker 1 completely, and
  **leaves blocker 2 entirely unsolved** — it is still thumbs on glass.
- **A different mode for a different goal** — reading/word-recognition, tap-the-letter, card
  collection browsing — explicitly NOT typing practice, and named so a parent is not misled.
  This is the only intellectually honest touch-only product, and it is a new design, not a port.

### ✅ Tier B — REVIEWED AND PARTIALLY OVERTURNED (2026-09-12); the analysis above is the SUPERSEDED first pass

> **⚠️ Heading corrected 2026-09-15 by the roadmap audit.** This read *"UNDER ACTIVE REVIEW — the
> verdict above is a hypothesis, not a conclusion"* — announcing a review that **had already concluded
> 31 lines further down, in this same section**: see "SPEC'D 2026-09-12" and *"Phase 2's evidence gate
> is MET"* below, both citing artifacts that exist on disk (`docs/specs/mobile-touch-mode.md`,
> `research/mobile-touch-typing.md`, both dated 2026-09-12). A reader skimming §2b hit an ACTIVE-REVIEW
> banner over three-day-old settled work. **Treat the paragraphs immediately below as the superseded
> first analysis, kept for its reasoning, not as the live verdict.**

**Trevor pushed back (2026-09-12):** *"touch typing we can layer in under a new style of game play —
maybe send a product manager and researcher off on how mobile/touch typing could be introduced
without sacrificing the entirety of the game."*

**He is right that the analysis above was too narrow, and it is recorded here as superseded-pending.**
Blocker 2 says glass contradicts the curriculum — but that only holds **if you PORT the curriculum**,
which is exactly the assumption worth challenging. "Layer in a new style of gameplay" is a different
proposition from "make the 25 levels work on a phone," and the two were wrongly collapsed. Note also
that **blocker 1 is genuinely solvable**: a bespoke keyboard drawn on our OWN canvas, rather than
summoned from the OS, removes the occlusion problem entirely.

Two lanes dispatched 2026-09-12 to answer it properly:
- `research/mobile-touch-typing.md` (**arcade-historian**) — the evidence base: does touchscreen
  typing transfer to/from physical typing (in either direction, honestly reported if the evidence is
  thin); fine-motor readiness at ages 4–8; **how real children's literacy apps actually handle touch
  input** (the interesting answer is probably not "a soft keyboard" at all); HCI/occlusion
  constraints; and the key question — **this is a dual reading-AND-typing game, so can the READING
  half be advanced on glass even where the typing half cannot?**
- `docs/specs/mobile-touch-mode.md` (**product-manager**) — the option space and the spec, explicitly
  empowered to OVERTURN the verdict above if the evidence supports it.

**The integrity constraint that governs whatever they land on:** a parent must never be misled into
thinking a glass mode builds touch-typing muscle memory if it does not; and a touch mode must not let
a player "complete" the 25-level curriculum without ever touching a physical keyboard, which would
hollow out the achievement the entire game is built around. *Note the terminology trap both lanes were
told to disambiguate: **"touch typing"** (no-look, home row, ten fingers — what the game teaches) and
**"touch-screen typing"** (thumbs on glass) are different skills, and conflating them is how this
decision goes wrong.*

**SPEC'D 2026-09-12 → `docs/specs/mobile-touch-mode.md`.** The product-manager lane **partially
overturns** the Tier B analysis above.
**Upheld:** Tier A is the honest win, and the 25-level curriculum never goes to glass.
**Overturned:** Tier B was given ONE verdict over UNLIKE surfaces. This is a **dual** game (type AND
read) — the typing half is keyboard-bound, **the reading half is not**, and two already-shipped
surfaces live entirely in the reading half: the **collection gallery** (read-only) and Act 6's
**maker** (`js/textworld/maker.js`, whose input is already a fixed 12-word allowlist and whose scene
renderer is input-agnostic). A blanket verdict concluded "near-disqualifying" for surfaces where the
keyboard is *irrelevant*.

**Recommended:** **Phase 0** Tier A layout tuning (now, independent); **Phase 1** read-your-cards on
glass, behind the existing touch notice, shown only when the device already holds a save; **Phase 2**
the maker on glass with word-tiles — the actual "new style of gameplay" — **gated on**
`research/mobile-touch-typing.md`.

**Permanent NO:** a rendered QWERTY keyboard, the curriculum, Free Play, card *collection*, the L25
coda, and the IM-friend on glass. The keyboard rejection rests on a **new, evidence-free argument
stronger than the pedagogy one**: every hint surface in this game is designed to **fade** (the
fog-of-war keyboard guide, the one-time finger diagram, the maker's self-fading palette, hints only
after a miss) — and a rendered keyboard is the one surface that **cannot** fade, because it is
simultaneously the hint and the input device. That is a design contradiction, not a trade-off.
(Secondary: a 10-key QWERTY row at ~390 CSS px yields ~39px keys, under WCAG 2.2 SC 2.5.5's 44×44,
for a five-year-old.)

**The guardrail — a one-way membrane (INV-TM1):** touch mode READS `kk-slots` and **never writes it**
— not `furthestLevel`, `completed`, `nameMoment`, `textWorlds`, cards, `cardRotation` or
`storyRotation`. A byte-comparison of `kk-slots` across any touch session is identical, making it
*structurally impossible* to advance a level, complete an Act 6 world, or collect a card on glass.
You EARN at the keyboard, you READ on the glass (INV-TM2). **Deliberately NOT given an Act number:**
Acts 6+ are post-graduation wings for players who finished the keyboard; this is for someone who
cannot reach it, and must never inherit "you finished the game" semantics.
Parent-facing copy is specified verbatim and made unsuppressible (INV-TM6), with forbidden phrasings
listed. 10 candidate invariants (INV-TM1…TM10) and **8 decisions for Trevor** in spec §13 — including
**a terminology check worth answering first**: "touch typing we can layer in" is ambiguous, and the
lane resolved it toward *touch-DEVICE experience* rather than no-look home-row typing (which the game
already teaches). If the other reading was meant, the spec is the wrong document.

**Residual risk stated honestly rather than papered over:** dilution by substitution — a parent
handing over the iPad *instead of* the keyboard. Only partly mitigable (honest copy, plus keeping the
glass surface deliberately SMALLER than the keyboard game so it reads as a companion, not a
destination).

**⚠️ Cross-doc correction owed.** §2's in-browser-LLM row reasons from *"the game is not playable on
mobile anyway … mobile users are not addressable players."* If any phase of the touch spec ships,
that premise is no longer true as written and must become *"the 25-level **curriculum** is not
playable on touch-only."* The reach *conclusion* is unaffected (touch mode has no LLM surface), but
the premise rots — flagged by the PM lane rather than left to rot silently.

**Research landed 2026-09-12** (`research/mobile-touch-typing.md` + 6 `research/wiki/pedagogy/`
pages) **and the spec was revised against it the same day. Phase 2's evidence gate is MET:**
selection-based word building on a tablet **matched pencil-and-paper on word reading and word
writing** in ~145 five-year-olds (Mayer et al., *Frontiers in Psychology* 10:3054, 2020) — and
note the SHAPE of that result, because it is the design answer: the tablet condition that did
worse was the one **imitating handwriting**; the one that let children **select** letters did
fine. **Six of six** established children's literacy apps use **zero soft keyboards** — all are
Montessori **movable-alphabet** variants (Osmo Words literally reads physical tiles off the table
through the camera) — now the design spine of the maker-on-glass phase.

Phase 2 is justified on **reading and spelling alone**. Glass→physical transfer has **never been
studied**, so *"builds toward keyboard typing"* / *"gets them ready for a real keyboard"* is
**permanently forbidden copy**, enforced by INV-TM6's static scan. The canvas-QWERTY rejection is
now three independent grounds: it **cannot fade**, it **does not physically fit** (NN/g's ≥2cm
child touch targets need ≥20cm of width; an 11-inch iPad is 179.5mm), and **ten-finger training
buys nothing on glass** (Aalto/Cambridge/ETH, 37,370 users). **Speech input newly ruled out** —
13.93% WER on grades 3–5 vs 3.05% for adults; a mic that mishears a five-year-old is a One Rule
hazard with no mitigation.

*Worth recording that the PM lane corrected itself twice, in writing rather than quietly:* it
**withdrew its own look-down-harm hypothesis** ("retracted, not merely unproven — do not repeat
it"), and **softened its own verdict on letter tiles** once the research showed the movable
alphabet is the category norm (now deferred on scope, not evidence). It also recorded that the
"bridge to the keyboard" theory was **tested and killed**, not quietly dropped.

**Context worth keeping:** US Common Core's first measurable keyboarding outcome is **W.4.6,
grade 4 (~ages 9–10)** — older than every child this game targets. Keystroke Kingdom is not
catching up to a standard; it is ahead of one.

**⚠️ NEW open design question (spec §13, decision 5b):** the never-punish feedback contract is
written for **keypresses**. **Touch misses are a different error class** — holdovers, fat-finger,
drift — and children miss targets more than adults, youngest worst. INV-TM7 states the
requirement (no punishment, tile stays, gentle nudge) but deliberately **not** the mechanism.
This is the One Rule on new hardware, and it is Trevor's call, not a builder's default.

**Open question for Trevor:** is Tier A worth scheduling now (small, real, unlocks every iPad in
the house), and is Tier B a permanent non-goal we should state publicly rather than leave as
"not yet"? The README and `visual-validation.md` currently say mobile/touch is out of scope and
unverified — that is accurate, but "not yet" and "never, on purpose" are different promises.

*Cosmetic, found while capturing the notice: at ~390px wide the title screen's
"PRESS R TO REBOOT CABINET" hint wraps awkwardly. Pre-existing, trivial, Tier-A work.*

## 3 — Tech debt & polish (discovered this session)

### Security-review findings — 2026-09-11 (the review the L25 coda wave owed)

*Verdict: 3 confirmed, 3 plausible. **No XSS, no code execution, no PII leak.** Every confirmed
finding is a safety-promise / single-source-of-truth gap, not an injection bug. Full report:
the SECURITY lane's `REVIEW.md`. Clean results worth recording: rules 1/5/11 grep checks return
empty; all 15 DOM sinks in js/ trace to codebase literals except `hud.js:300` (F4); the three
fetch sites are all relative same-origin `/api/*`; `playerName` appears in NO request builder;
`kk-stories` honors every rule-4/rule-8 claim line by line; `sanitizeAvoidList` is symmetric.*

- ~~**F1 — CONFIRMED, kid-safety.**~~ **✅ FIXED 2026-09-11.** The wordgen blocklist is a SECOND hard-coded copy and has drifted.**
  `.claude/rules/security.md` rule 7 asserts the blocklist lives in ONE file (`js/word-blocklist.json`)
  with "no hard-coded copy in either language." False: `main.go:877` `var blocklist = []string{…}`
  is consumed by `isBlocked` (~main.go:785), the **only** gate on `/api/wordgen` generated words.
  Seven floor words are absent from it and not caught by its substring rule — and all are spellable
  well before the end of the curriculum:
  `whiskey` L9 · `liquor` L10 · `murder` L11 · `vodka` L11 · `bitch` L13 · `suicide` L13 · `booze` L15.
  The client is no backstop: `js/wordgen.js` `takeWords()` applies a charset re-check and nothing
  else (no blocklist import at all). Note `main.go` ALREADY loads the JSON correctly for the *chat*
  path (`loadChatWordBlocklist`) — wordgen simply never got switched over.
  **FIX (verified independently by the orchestrator, not just reported):** `isBlocked` is now the
  UNION of the single-source floor (`chatWordBlocklist[w]`, exact-match on the whole word AND on
  each letter-token so `zig-vodka` can't smuggle one through) OR the pre-existing substring layer.
  The Go literal was NOT deleted — it was renamed `wordgenSubstringExtras` and documented as what it
  actually is: an **additive** substring layer, not a copy. It was proven to uniquely catch 16 words
  absent from the floor (`ass`, `crap`, `butt`, `fart`, `poop`, `pee`, `hate`, `war`, …) plus
  inflections an exact-word floor structurally cannot (`killing`, `guns`, `deadly`).

  > ### ⚠️ RETRACTED 2026-09-15 — the reasoning below was overturned the day after it was written
  >
  > This entry closed with *"the key insight worth keeping: **substring matching is only safe on a
  > single generated word, never on prose** — 'hello' contains 'hell' — which is exactly why the
  > coda/chat path uses exact-word matching and the wordgen path can afford substrings."*
  >
  > **Do not act on that sentence.** `.claude/rules/security.md` rule 7 now records substring matching
  > as **a defect, not a conservative trade**: it blocked **`altitude`** for containing `tit`, and with
  > it `compass`, `class`, `passenger`, `speed`, `title`, `award` and `warm` — ordinary vocabulary a
  > child should be learning. It was removed 2026-09-12 and replaced by a **two-tier matcher**:
  > `hardCoreSubstrings` (strings with no innocent English occurrence) plus exact-word matching with
  > generated inflections for everything else.
  >
  > Three specifics below are now also wrong: the variable is **`wordgenExtraBlocked`**, not
  > `wordgenSubstringExtras` (`main.go:896`); `blocklist_sync_test.go` has **8** tests, not 6; and the
  > floor is **53 words**, not 31.
  >
  > **Why this is worth a callout rather than a quiet edit:** the fix was correct on 2026-09-11 and its
  > *reasoning* was deleted as a defect on 2026-09-12 — but a ✅ entry stops being re-read, so the
  > superseded reasoning sat here as advice for four days. Security prose is the worst place for that,
  > because it is what the next lane reasons from.

  Client backstop added in `js/wordgen.js` `takeWords()` via
  `hasBlockedWord` imported from `./word-blocklist.js` (the same single source, same idiom
  `js/keyboard-story.js` uses — no second list hand-rolled). Before/after proof was taken by
  compiling `git show HEAD:main.go` standalone, not asserted from memory: all 7 words `false`→`true`.
  Orchestrator re-verified in-package: 7/7 floor words blocked, 4/4 substring extras retained.
  **New regression gate `blocklist_sync_test.go`** (6 tests *— now **8**, see the retraction box above*) pins floor-coverage for BOTH consumers,
  compound smuggling, extras retention, and fail-closed behavior — its absence is why the drift
  survived undetected.
- **F2 — CONFIRMED, needs Trevor's decision. The parent BLOCKED WORDS promise overstates its reach.**
  The settings screen says *"WORDS YOU ADD HERE NEVER APPEAR IN THE GAME."* In fact
  `settings.blockedWords` is enforced at exactly ONE site (`js/keyboard-story.js:299`) — LLM-generated
  L25 coda sentences. NOT the Act 6 IM-friend, NOT wordgen, NOT the curated static pools. Repro A: a
  parent blocks a word that appears in a `STATIC_STORIES` base — `buildStoryPool` appends the static
  bank WITHOUT `validateGeneratedStory` (deliberately, it is the winnability floor), so the word is
  still served. Repro B: the word appears in an IM-friend reply — the server never receives the parent
  list (correct, rule 6) and `imfriend.js`/`chat.js` never call `hasBlockedWord`.
  **Two honest options, Trevor's call:** (a) narrow the on-screen promise to something true
  ("stories the game makes up"), or (b) extend enforcement to chat replies and curated pools —
  **which requires a winnability fallback**, because filtering a curated pool could otherwise empty
  it and strand a level, a One Rule violation. Per `.claude/rules/testing.md` rule 1 this is a design
  conversation, so no code moved.
- **F3 — CONFIRMED, record integrity. ✅ RECONCILED 2026-09-11** — §2's coda row said the review was
  still owed while commit `797c95c` claimed "clean under two /security-review passes." The
  2026-09-11 review is now the authoritative record and §2 has been updated.
- **F4 — PLAUSIBLE (not currently exploitable). `js/ui/hud.js:300-307` interpolates pattern tokens
  into `innerHTML`.** Safe TODAY only because `lineToTokens` splits to single chars matching
  `/^[A-Za-z .,'-]+$/`, so `< > " &` cannot occur. It becomes stored XSS the moment anyone widens
  the charset or introduces a multi-char token — **notably the still-unbuilt free-type L25 variant
  (§2)**, where a crafted `kk-stories` entry would fire on every L25 play. Harden `renderPrompt`
  with `createElement`+`textContent` (the idiom `renderSlotsScreen` already uses) BEFORE that
  feature is built.
- **F5 — PLAUSIBLE. `avoid=` prompt-nudging.** `sanitizeAvoidList` correctly runs the full inbound
  chain (charset, 120-byte cap, blocklist, word width, capped at 12), so rule 7 symmetry holds and
  output is still forced back through charset+pangram+blocklist+length on both sides. Residual: the
  allowlist permits ordinary English, so a crafted `kk-stories` entry can nudge the prompt. Requires
  local localStorage write access — strictly weaker than editing the page. Optional hardening: send
  only the STATIC bases (codebase literals), which is where the measured yield came from anyway.
- ~~**F6 — PLAUSIBLE. Both blocklist loaders fail OPEN**~~ **✅ FIXED 2026-09-11.** (Original finding: on a malformed-but-parseable JSON.** A renamed
  key or `"words": []` leaves `chatWordBlocklist` empty (→ `chatOutputOK` returns true for
  everything) and `BASE_WORDS` empty (→ `hasBlockedWord` always false). The safety floor silently
  vanishes at runtime for chat AND the coda. A *missing* file fails closed (go:embed won't compile;
  the JSON import fails module load) — only the malformed case fails open. Currently mitigated only
  by build-time tests. Fix: refuse to serve generated content when the loaded set is below a sanity
  floor.) **FIX:** added `minSafetyFloorWords = 10` + `safetyFloorLoaded` + `safetyFloorReady()`.
  `loadChatWordBlocklist` now REFUSES a parseable-but-gutted file (`{"words":[]}`, a 1-word list,
  unparseable JSON) instead of installing it. With no sane floor, `validateWords` returns nil (the
  server serves zero generated words → the client plays its static pools) and `chatOutputOK` returns
  false (chat swaps a safe line; coda sentences drop → static story bank). **Every fail-closed path
  lands on the always-available static content, so winnability is untouched** — the One Rule floor
  holds even when the safety floor is refused. The shipped file has 31 words, ample headroom for a
  legitimate edit.
- **DISCHARGED:** the BLOCKED WORDS editor review that security.md rule 7 explicitly demanded before
  that control shipped. It shipped in `797c95c`; reviewed 2026-09-11 and found **clean** —
  sanitized on both sides, `maxlength=20`, chips built with `createElement`+`textContent`, status via
  `textContent`, count-only settings row, Escape always exits. An `<img src=x onerror=…>` paste
  reduces to the inert text `imgsrcxonerror`.

### ✅ Audit-wave fixes — the eight-lane pass *(2026-09-13)*

Eight lanes audited the game; every finding was re-verified against artifacts before
acting, and **two of their diagnoses were wrong while their findings were right**
(Level 20's counter was occluded by the HUD badge, not clipped by the canvas — and
the crop that "proved" clipping had itself sliced the glyphs). Fixed:

- **A family's saved game could silently FORK.** `ensureGameForBypass()` used
  `if (Slots.getActive())`, and `getActive()` returns a slot INDEX — **index 0 is
  falsy**, so the guard did nothing for the first save every family makes. Typing the
  documented `joshua` egg after naming yourself created a second identical slot, and
  the picker's cursor defaulted to the empty orphan. **INV-94** pins the shape.
- **Level 4's prompt letter was unreadable** — the Galaga formation covered the prompt
  panel, rendering the magenta "A" on top of a magenta bug. The previous pass's own
  comment held the answer it did not take ("without shrinking sprites game-wide" — the
  sprite scale is per-theme). All five ranks kept, now entirely above 0.19H. Its
  capture beam no longer crosses the keyboard guide either.
- **Journal L28 again:** Levels 18/19 never set `textAlign`, inherited `'center'`, and
  rendered "EMPIRE 0/25" as "PIRE 0/25". Measured with a `fillText` probe.
- **Punctuation keys were 1-2 pixel specks** in the keyboard guide (apostrophe, comma,
  period, backtick) on the four levels that teach them. The fix already existed for the
  PROMPT (`SMALL_GLYPH_BOOST`); `isGlyphLabel()` never consulted it, and
  `.key-box-glyph` SHRINKS labels, so the marks needed their own class.
- **The one unprompted hint in the whole game did not exist.** `transitions.md` Phase 5
  and `onboarding.md` have promised a two-hand home-row diagram at the very first
  prompt since the game was designed; a new child actually got nothing until their
  first mistake. Built.

**Also fixed in the follow-up pass:**

- **The whole Tetris well was behind the UI.** The audit reported the symptom — "shows
  a falling piece but NEVER any locked/stacked blocks, even though the LINES counter
  advanced" — and the cause was one line: `GRID_X/GRID_Y = (canvas - grid) / 2`. The
  well was CENTRED, putting a 400x640 playfield at 0.34-0.66W by 0.10-0.90H, straight
  behind both the prompt panel and the keyboard guide. The stack, `lockPiece` and the
  clear-flash all worked the whole time; nobody could see them. Moved into the LEFT
  MARGIN, which is not a compromise — a Tetris well is tall and narrow, so it is the
  shape the well wants. Cells 40px → 24px, and in exchange the well, stack, ghost and
  line clears are all visible.
- **"ENTER YOUR NAME"** — the only instruction on the first screen a child reads — was
  on `--atari-dim`, the shared CHROME grey, at 3.68:1. Promoted out of chrome rather
  than raising the global a third time (it has already gone `#555` → `#8a8a8a`, and
  `levels.css` carries two comments about patching it per-surface since): dimming every
  deliberately-receding surface to rescue one label is the wrong trade. It is not a
  hint, it is the ask.

**⚠️ TWO OF THE WAVE'S FINDINGS WERE FALSE, and the way they were false matters
(journal F31).** A lane scored Sonic (L11) and DKC (L14) WEAK and reported them as
*"PRE-EXISTING, ALREADY-DOCUMENTED open findings... confirmed STILL TRUE today."*
**Both characters move.** Re-verified by typing 40 keystrokes and capturing
time-separated frames: Sonic spin-attacks with afterimage trails and speed streaks;
the Kong runs with a lope cycle, bananas and a shadow. Two independent errors lined up
and looked like confirmation — the lane sampled only the FIRST PROMPT and the VICTORY
burst (neither is mid-play, and both themes gate motion on keystrokes by design,
journal L20), and the document it cross-checked against,
`docs/validation/liveness-audit-2026-07-12.md`, had been invalidated six days after it
was written by commit `9ca6932`, which rewrote **20 theme files** and added the exact
motion it said was missing. That audit is now marked SUPERSEDED, and the two wiki
"downstream notes" that had copied its verdicts outward are corrected in place.
**Every other WEAK verdict in that July document has now been re-checked** and the
results are tabulated in its supersession banner. Summary: **six of the seven are
resolved** — Pac-Man's ghosts are red/pink/cyan/orange outside the frightened window
(the palette was always right; a power pellet fired on EVERY completion and early
patterns are 1-2 keys, so they were blue almost constantly — `pacman.js` now frightens
every 4th), Tetris was fixed this session, Sonic and DKC were never broken after
2026-07-18, and Street Fighter II and Out Run were re-scored by lanes with mid-play
and victory frames.

**✅ ALL SEVEN NOW RESOLVED.** The last one, **Level 17 (GoldenEye)**, was a judgement rather than a measurement, and Trevor made it on 2026-09-14: *"we should be able to see the players see each other and interact as they explore their level. Going in grates, climbing stairs, exploring cells, and silos."* **July was right and the later STRONG score was scoring the container.** The theme gave each quadrant a DIFFERENT level, which is four people playing alone beside each other — the opposite of the thing the mode is remembered for. Rebuilt around ONE shared arena: every quadrant draws all four agents with name tags, the path runs through a grate / stairs / cells / a silo, and when two agents meet, both screens show it. The general rule is now in `theme-authoring.md`: **depicting the FORMAT is not depicting the MECHANIC.**

**Reported and STILL NOT fixed** (ranked, for a later pass): ~~Level 24's victory is thin beside its neighbours~~ **✅ L24 FIXED 2026-09-14 — struck 2026-09-15 by the roadmap audit** (commit `f21a934`, *"…and Level 24 finally celebrates the thing it is about"*; `js/themes/highscore.js:567` `const VICTORY_MS = 3600` returned from `victory()`, plus a banner fade-in and a left-to-right name gild with per-letter bursts — the prior defect was one sparkle in a corner and a `slideT` nothing read). ⚠️ *It went stale because the fix landed in a commit about something else entirely (per-wing unlock levels), and nobody walked back to this residual list three sections away.* Still genuinely open: Levels 7 and 10 are
near-static mid-play with the payoff concentrated in `victory()`; and the rest of the
`--atari-dim` band (select hints, cabinet captions, complete-stat labels) sits at
3.6-4.5:1 — legible in every frame opened, but below the game's own bar, and the
audit tool is known to read conservatively there.

### ✅ The 25 cabinet SCREENS audited against their sources *(2026-09-13)*

The standing exposure — *"only the PANELS have been checked against photographs; all 25
cabinet SCREENS are still text-authored and unverified"* — is now discharged for the whole
set. Each screen was captured and LOOKED AT beside its wiki page. **Four were wrong, one
badly.**

1. **Level 4 was drawing STREET FIGHTER II.** Two fighters facing each other with green and
   red health bars — on the Galaga cabinet, on the home row, in 1981. `levels/act3.md`
   records the cause in its own words: *"This was originally placed at Level 4, which was
   wrong — Street Fighter II belongs in the 90s Basement, not on the home row alongside
   Pac-Man."* **The game moved to Level 12. The cabinet art never did**, and for as long as
   the project has existed the same game has been on two cabinets — a silent breach of the
   one-game-per-cabinet rule that no test could see because it is a fact about pixels.
   Replaced with actual Galaga: a black starfield, three ranks of insectoid aliens in
   formation, and **the tractor-beam capture** — a boss dived out of formation, beaming down
   at the player's fighter — which is the signature mechanic `theme-authoring.md` requires
   the scene to show operating.
2. **Level 1 Breakout drew four rows of green bricks.** Breakout's screen was monochrome;
   every colour anyone remembers came from *"colored cellophane strips overlaid to simulate
   4 colors"* taped over a black-and-white CRT. So the colour arrives in horizontal BANDS,
   one per row, and the paddle and ball — outside the strips — are plain white. The top row
   is red, which is the row that halves your paddle.
3. **Level 2 Space Invaders drew a yellow invader.** *"Black background, white sprites;
   color achieved via transparent colored cellophane strips over screen regions
   (orange/green)."* The invader is white; the colour is an orange strip across the top and
   a green one across the bottom over the cannon. Yellow is a colour that machine could not
   put anywhere on its screen.
4. **Level 7 Dragon's Lair was abstract shapes** — a gold blob, a silver bar, a purple
   rectangle: no visible knight, no dragon. Redrawn as the one image everybody keeps of that
   cabinet, and the one the wiki describes (*"deep purples, gold torchlight, emerald dragon
   scales"*): Dirk with his sword raised, facing Singe.

**Still weak but not wrong: Level 13 (Myst).** Its screen is an abstract tan shape where the
game's iconic image is the island dock or the library. Not a factual error, so not fixed in
this pass; noted so it is not mistaken for verified.

**The lesson, which is the same one twice in two days:** these were all facts about pixels,
and the suite cannot see pixels by doctrine (`testing.md` rule 4). The year bug (INV-93) and
the Street Fighter cabinet were both found by a human-shaped act — taking a screenshot and
looking at it — during work aimed at something else entirely.

### Draw Acts 2–4 as the machines the design bible already names *(found 2026-09-13)*

**The select screen contradicts its own design bible on roughly twelve of twenty-five
cabinets.** Every level in Acts 2–4 is drawn as an upright arcade cabinet, while the act files
specify the actual object per level — L9 *"the NES in the center of the room"*, L10 *"a
gold-cartridge NES beside a wooden TV"*, L11 *"a Genesis console"*, L13 *"a computer running
the first great CD-ROM game"*, L14 *"a SNES cartridge"*, L15 *"a Game Boy Pocket on a backlit
stand"*, and Act 4 an explicit late-90s server room.

This is the **DRAW A REAL THING** rule (`.claude/rules/theme-authoring.md`) applied to the
levels that have been quietly violating it since Act 2 shipped. It is also the real reason the
Apple IIe looked out of place: it was the only machine in the row drawn as a machine.

**Costs are contained:** `drawCabinetArt` already dispatches per-cabinet (`drawScreen`,
`drawExtras`, and now `controls`), and `HOME_MACHINES` proves a non-cabinet shell renders fine
in the same row. The reference page `research/wiki/tech/console-hardware-silhouettes.md`
already carries NES, SNES, PlayStation and a period beige PC.

**Hard requirement, per journal F29:** each machine needs a PHOTOGRAPH looked at before it is
drawn, not just the text silhouette notes — text-only produced three wrong panels in one
afternoon. Store the reference in `research/wiki/media/` with its licence (research/WIKI.md
§Media). ~~Gaps still to source: Genesis, Game Boy Pocket, N64, a wooden-cabinet TV.~~ **Only ONE gap remains — the wooden-cabinet TV** *(corrected 2026-09-15: `sega-genesis-model-1.jpg`, `game-boy-pocket.jpg` and `nintendo-64.jpg` are all present in `research/wiki/media/console-hardware-silhouettes/`).*

**✅ ACTS 2, 3 AND 4 DONE 2026-09-13 — the sweep is complete.** L9 + L10 NES under a wooden TV, L11 Genesis, L13 a beige
PC on a **monitor** (a console plugs into a television; a computer has a monitor — drawing
Myst's 1993 CD-ROM on wood veneer was the first thing that looked wrong once they were on
screen together), L14 SNES with its two purple switches, L15 a Game Boy Pocket on its stand.
**L6 Donkey Kong, L7 Dragon's Lair and L12 Street Fighter II correctly stay arcade cabinets** —
all three are arcade-first, and seeing SF2 stand as a coin-op among Act 3's consoles is the
debut-platform rule visible on screen. ⚠️ *Machines drawn from photographs — corrected 2026-09-15; this said "Every machine drawn from an
Evan-Amos public-domain photograph", which is wrong twice. The **Elektronika 60** is **Vahram
Mekhitarian, CC BY-SA 3.0** — not Evan-Amos, not public domain (`console-hardware-silhouettes.md:580`);
this section's own item 1 already said CC BY-SA 3.0, so the two sentences contradicted each other. And
the **wooden TV has no photograph at all** — it is drawn from the act2.md prose at
`js/ui/cabinet-art.js:1971`, with no file in the media vault, which breaks this section's own
"each machine needs a PHOTOGRAPH looked at before it is drawn" rule stated three lines above.*
Machines otherwise drawn from a photograph, stored and credited in `research/wiki/media/console-hardware-silhouettes/`.

**STILL OPEN — two, both deliberate:**

1. ~~**L8 Tetris — a genuine research gap.**~~ **✅ CLOSED 2026-09-13, and it turned into the
   best station in the act.** The debut machine is a **1984 Elektronika 60**, a Russian
   PDP-11 clone at the Dorodnitsyn Computing Center — charcoal and bone-grey with a red lamp,
   nothing beige, nothing western. A photograph was found (CC BY-SA 3.0, stored and credited).
   **And the screen is the find:** *"Because the Elektronika 60 had no graphical interface,
   Pajitnov modeled the field and pieces using spaces and brackets"* (Sheff & Eddy 1999 p.299).
   The original Tetris was **typed characters**. So the Level 8 station shows a well built out
   of brackets on a monochrome phosphor — on the level that teaches **T and Y**. The coloured
   tetrominoes belong to the IBM PC port and everything after, and the level the player
   actually plays keeps them; `drawStationScreen` lets the wall show the 1984 truth without
   touching `js/themes/tetris.js`.
2. ~~**Act 4 (L16–20) — needs a decision.**~~ **✅ DECIDED AND BUILT 2026-09-13** — Trevor's
   client/server framing; see `.claude/rules/levels/act4.md` §"The machines in this room".
   Original note: **Act 4 (L16–20) — needs a decision, not just drawing.** The games are console and PC
   titles (SimCity 2000 PC, GoldenEye N64, Age of Empires PC, Final Fantasy VII PS1), and the
   N64, PlayStation and PC machines are already drawn and photograph-sourced. But **Act 4's
   premise is a late-90s SERVER ROOM**, not a living room, so a console on a domestic TV may
   read wrong there in a way it does not in the Basement. It also wants a **plastic 90s CRT**
   rather than the wood-veneer television, which is a third display variant. Worth Trevor
   looking at one before the act is swept.

### Found 2026-09-11 (pre-existing, surfaced by the swarm — not caused by it)

- ~~**Gate: narrow the "no framework" tenet for graphics**~~ **✅ APPLIED 2026-09-12.** The Act 7 PM
  lane correctly **refused to edit `.claude/rules/tech.md` / `CLAUDE.md` itself** and escalated instead,
  citing `testing.md` rule 1's ordering (*the design doc moves FIRST, with sign-off, then the feature*).
  Trevor's *"a new graphics rendering library… should be ok"* is that sign-off, so the docs now carry the
  **narrowed** exemption — deliberately narrower than what was authorised: **graphics rendering only,
  never the engine**; vendored ESM under `js/vendor/<name>/`; **no build step** (Pages serves the repo
  root with no bundler); **no CDN** (security.md rule 6); repo-relative imports only (never root-absolute
  — journal F26); in the static-host-check graph at 200 in BOTH host shapes; LICENSE committed; payload
  stated; and **always additive to a Canvas-2D fallback**. `tech.md` Stack table + `CLAUDE.md` §Stack.
  **No vendored byte has landed and none should until Trevor confirms the backend choice (Q10).**

- **Close-out follow-ups from the 2026-09-13 librarian pass:**
  - ~~**`js/main.js` never passes `onComplete` to `Speedway.start`**~~ **✅ CLOSED 2026-09-13 —
    by DELETING the hook, not by wiring it.** Investigating it settled the question the note
    left open: `Ghost.commitLap` already writes the track's record to `kk-slots[i].speedway`
    from `crossTheLine()` in `track.js` — **the moment the lap finishes, not the moment the
    player leaves** — so the record is safe on every exit path already. A second credit path
    would have been redundant, and **dead code that LOOKS wired is worse than an absence**: the
    next reader assumes completion is tracked through it. Removed `onTrackComplete` and its
    now-orphaned partner `Track.hasWon()` (the pair existed only for each other), with a note
    in `hub.js` explaining why Act 7 has no completion hook where Act 6 needs one — Act 6's hub
    credits on LEAVE, Act 7 records earlier. TF-T1's lesson is honoured by recording sooner,
    not by a second hook. Speedway integration 17/17 green after.
  - ~~**Cosmetic, Act 7:** the start-line card and pit board cover the track's right-margin
    furniture~~ **✅ ALREADY FIXED — the note outlived the fix.** `CARD_SAFE_X = 0.245` in
    `track.js` exists for precisely this, and its comment names the symptom: *"Monaco GP's
    CHARGE rail caption used to be sliced in half by the start-line card; that is what this
    constant exists to prevent."* The per-phase scoping the note asked for is also there
    (racing/finish draw only inside `RESERVED`; grid/pit draw one centred card kept inside the
    horizontal safe area). Struck after reading the code and re-racing the track.
  - ~~**Cosmetic, back wall:** the `▼ THE SPEEDWAY` next-line crowds the door's hint.~~
    **✅ CLOSED 2026-09-13.** A bonus act's wall is short — one door, or a handful of machines —
    so its labels end far higher up the screen than a five-cabinet act's, and the ▼ navigation
    line landed directly under the machine's own hint. Both are small faint grey text, so they
    read as one block and the eye cannot separate caption from navigation. Fixed with a scoped
    rule (`.select-cabinets.wing-wall + .select-act-next { margin-top: 34px }`) so only the
    short walls change and the five-cabinet acts are untouched. The page had the room; it just
    was not spending it.
  - ~~**`docs/screenshots/capture-cards.js` is broken**~~ **IT IS NOT — CORRECTED TWICE.** Two
    separate doc-audit passes (2026-09-11 and 2026-09-13) reported this script broken — and
    then a THIRD and FOURTH time in the 2026-09-13 audit wave. All four were
    wrong, and both times it was verified WORKING by running it (`capture-cards.js L13` → exit 0,
    6/6 cards, zero console errors). **The cause of the false report is a COMMENT in the file
    describing the bug that was fixed on 2026-07-28** — read as present tense. The comment has
    been rewritten to say so explicitly. *Worth generalizing, now FOUR-FOR-FOUR: a description of a past failure
    is not evidence of a current one, and "I read the code" is not the same claim as "I ran it."*
    **The fourth instance moved the diagnosis on:** the script's own comment had already been
    rewritten, so that time the false report came from `docs/features/history-cards.md`, whose
    paragraph opened *"capture-cards.js **fixed** (2026-07-27/28)"* and then described the old
    bug at length — and the description is what travelled, not the headline. So the fix is not
    "reword one comment" but a WRITING RULE: **when documenting a resolved failure, lead with
    the resolution and the date it was last verified, and mark the history explicitly as
    history.** That paragraph now opens "WORKS. Do not report it as broken." with the
    last-verified command and result, and the post-mortem is fenced below it. Same shape as the
    "do not do X with no do Y beside it" lesson in theme-authoring.md: **the words a reader
    lands on first are the ones that travel.**

### ✅ Act 7 "THE SPEEDWAY" — BUILT 2026-09-13 (Phase 0 + Phase 1, five-lane swarm)

**The wing exists and is playable.** A second back-wall door → a hub (*"every lap you drive, you
drive with yourself"*) → two tracks eleven years apart. Storage, ghosts, the sacred contract, and
the era ladder all land; `/security-review` discharged.

- **Phase 0 — the door registry.** `state.doorFocused` (boolean) became `BACK_WALL_DOORS` +
  `state.doorIndex`, so **a third wing is one data row plus one line** — `renderDoorView`,
  `navigateAct`, `navigateWithinAct` and `selectByPosition` never need touching again. Act 6
  verified unchanged: identical unlock predicate, identical art/labels, **same navigation
  distance** (5× ArrowDown still lands on the Green Dragon, which `game-driver.mjs` depends on),
  textworld 28/28 + hidden-layer 10/10 green.
- **The hub is imported LAZILY, deliberately.** A static import would put a bonus room in the
  critical module graph, so on the published static host a missing `js/speedway/*` would abort
  `main.js` and **brick all 25 levels**. Lazily, a failure costs exactly one warm card — proven by
  deleting the file and watching the game stay playable.
- **Two tracks, maximally distant Canvas-2D tiers:** Monaco GP (Sega, Nov 1979, `ttl`) — one ink on
  black, five authored areas that narrow, ice/gravel as dither, a ghost made translucent the only
  way 1979 could (an ordered dither); its clock and car destruction **deleted**. F-Zero (Nintendo,
  Nov 1990, `mode7`) — a per-pixel affine ground plane with real yaw, a raster-**banded** dusk sky
  (no gradient primitive exists at that tier); its power meter becomes CHARGE, **no lives, no
  retirement**. Both drawn from `research/wiki` ground truth, never model memory.
- **Graphics-climb enforced by ABSENCE** (journal O21). `kitFor(tier)` returns a frozen,
  null-prototype pen holding only that era's primitives, AND era-forbidden members of the **shared**
  canvas context become throwing tripwires for the duration of a frame, restored in a `finally`.
  Verified: `p.gradient(...)` at `ttl` → `TypeError`; reaching around to `ctx.createLinearGradient`
  → *"does not exist in the ttl era"*; released after the frame. **Virtua Racing physically cannot
  texture a polygon**, so the compression Trevor forbade is *unavailable*, not merely discouraged.
  Resolution and filtering climb too (240px at `ttl` → native at `modern`; smoothing off until
  `texpoly`, exactly where bilinear enters the historical record). The kit draws its **own 5×7
  bitmap font** — era-honest AND a complete sidestep of the Press Start 2P glyph trap (O11).
- **The sacred contract re-proven, not assumed.** Act 7 is a parallel input path, so `track.js`
  re-implements the wrong-keypress contract clause-for-clause — and the tests cite **INV-1..INV-5
  directly**, not Act 7's own invariants: 400 wrong keys → zero laps and an odometer of exactly 0;
  60 wrong keys on one letter → accuracy exactly `round(100·L/(L+1))` (**one mistake charged
  once**); a clean lap with Shift/Ctrl/Alt/Meta held → accuracy **exactly 100**.
- **A drawn-TEXT test oracle** (new, worth reusing): wraps `fillText`/`strokeText` and asserts
  **strings only** — never position, size or colour. It makes *"no placement string, ever"* and
  *"no minus sign"* enforceable on a canvas-only wing **without** violating `testing.md` rule 4's
  ban on pixel assertions — the check the spec had flagged would otherwise need the rule to move.
- **New invariants INV-76…INV-91.** INV-89/90/91 are catalogued but untested pending a live
  renderer in a lap, the `modern` tier, and an actually-vendored library.

**Three bugs the lanes caught in each other, all fixed:**
1. **`MAX_MS = 999999`** carried the comment *"a lap can never plausibly exceed this"* — an
   assumption about **how fast a CHILD types**, baked into a storage constant. At WIZARD a 120-char
   track is 420 characters, so it broke at **~5 WPM**. The slowest typist in the game would have
   been the one player who never got to race herself, in an act built entirely on *"did you beat
   you?"* Raised to 40 min; byte budget re-verified (9,867 B/slot worst case).
2. **Nothing injected the track registry** — the placeholder TEST OVAL was the whole wing, and
   Monaco GP and F-Zero were unreachable. Wired; static-host module graph 62 → 66.
3. **The lazy import blinded the static-host gate** (journal L47) — F26's exact failure class
   walking back in through a door the fix didn't cover. Crawler now follows dynamic imports and
   WARNS on computed ones; proven by deleting `hub.js` and watching the gate FAIL.

**Also retired a naming collision before it calcified:** two lanes spelled one quantity
`t`/`crashed` and `progress`/`spin`, and the core lane was emitting BOTH in lockstep to avoid
breaking either. One name per concept now — `spin` also because `crash` is on the act's own
never-word list.

**Gates:** 373 unit pass / 1 todo · **161 integration pass / 0 fail / 0 cancelled** · static-host
PASS (66 ES modules) · wiki lint clean · `go vet` clean.

**⚠️ Still open for Trevor (none blocking):**
- **The wing name** — the lanes shipped **THE SPEEDWAY**; spec §11 Q5 offers alternatives.
- **Does Act 7 award history cards?** Currently **no**, deliberately: it would inflate the
  "★ found / total" denominator with cards unreachable until L25 **and** the door.
- **The rendering backend** (spec §11 Q10) — still gated by INV-91's doc-first ordering. The
  `modern` tier's primitives are Canvas 2D today and a WebGL path slots in **behind
  `kitFor('modern')` without touching a single renderer**, so this stays cheap to defer.
- **Phase 2+**: the remaining 9 tracks, incl. the locked Virtua Racing (`flatpoly`) + Daytona USA
  (`texpoly`) pair the kit was built to keep distinct.

### Act 7 `/security-review` — 2026-09-13 (the review the build owed)

*Verdict: **2 confirmed, 2 plausible — all four FIXED same day.** **The Act 7 wing itself is
clean**: no DOM sinks, no dynamic code, **zero network calls**, no PII, and the player name never
enters `js/speedway/**` at all. The one high-severity finding was not in Act 7.*

- **F1 — CONFIRMED, HIGH, kid-safety. ✅ FIXED.** The 2026-09-12 substring removal (Trevor's
  correct call — *"'altitude' isn't 'tit'"*) **reopened the COMPOUND PROFANITY class**, which
  `expandBlockedForms` structurally cannot reach because it only appends SUFFIXES. Reproduced
  against the real `validateWords`: the generator served **`asshole shithead bullshit
  motherfucker dickhead dumbass pornography nazism warzone`** — and the client backstop caught
  none of them either, so **both layers were open**. **Fix: a two-tier matcher.** The principle is
  not "substrings are bad" but **"substring matching is safe ONLY for strings with no innocent
  English occurrence"** — `fuck`/`shit`/`cunt`/`porn`/`nazi`/`slut`/`whore`/`piss`/`bitch` match as
  substrings; everything whose letters appear inside ordinary words stays exact+inflection with
  compounds enumerated in the floor (41 → 53 words). **`rape` and `cock` are deliberately NOT
  hard-core** — `grape`/`drape`/`scrape` and `cocktail`/`peacock`/`cockpit` are words a child
  should learn. Verified both directions: 30 unsafe blocked, 42 innocent free.
  **Two new pinning tests**, because the absence of one is why this gap survived the first fix.
  *Scope honesty from the review: inert on the static host (no backend), and Act 7's curated bank
  was verified clean — 173 words, 0 unsafe.*
- **F2 — CONFIRMED, LOW. ✅ FIXED.** `kit.js` set the `inFrame` re-entrancy latch **before** the
  buffer/pen work, which sat outside the try/finally — so if `getBuffer` threw (a null 2D context
  suffices) the latch stuck `true` and every later frame threw "not re-entrant" forever. Because
  `track.js` swallows render throws by design (a broken scene must never trap a player), the
  visible symptom was a **silently frozen track for the whole session**. Latch now released by the
  same `finally` as the guard.
- **F3 — PLAUSIBLE, LOW. ✅ FIXED.** `words.js basePool()` used unguarded bracket lookups, so a
  track id of `constructor`/`toString` would resolve to an inherited `Object.prototype` member and
  return a function as a word pool. Not reachable today (ids are authored) but a data-driven
  registry is exactly where it would be. Now `hasOwnProperty`-guarded, matching `slots.js`.
- **F4 — doc drift in brand-new code. ✅ FIXED.** `words.js`'s header claimed `speed`/`cockpit`/
  `warm`/`forward` were blocked by the substring layer — **false since the previous day**, and
  `blocklist_sync_test.go` now asserts the opposite. The L41 failure class, 24 hours old. The stale
  claim is left *visible* and struck rather than silently deleted, because believing it would lead
  a future author to design around a constraint that no longer exists.
- **✅ AFFIRMATIVELY CLEARED, with evidence:** the **canvas guard never leaves the shared 2D
  context mutated** — nine adversarial scenarios (throwing renderer, tripwire fire, same-kit
  re-entrancy, two interleaved kits, inner-kit throw, buffer-allocation failure) all leave the
  own-property list empty and `__kkGuard` absent. **Storage passes rules 4 and 8**: ~30 malformed
  inputs all degrade to "no ghost", nothing throws, **prototype pollution independently verified
  absent** (`__proto__` regex-rejected; `constructor`/`prototype` land as inert own props), caps
  hold (200 seeded tracks read back as exactly 14), worst case **9,867 B/slot** so the `MAX_MS`
  raise stays inside budget. The themed 404 **reflects nothing** (verified empirically against the
  built binary — the payload appeared 0 times). `ghost.js` genuinely has no second validator.

- ~~**The wordgen blocklist over-blocked ordinary vocabulary via substring matching**~~
  **✅ FIXED 2026-09-12 (Trevor).** *"the substring layer catches 'tit' … but 'altitude' isn't 'tit'
  and it shouldn't be caught — only the word exactly 'tit' or the plural form … should."*
  **He is right, and it was a defect rather than a conservative trade.** `main.go`'s `isBlocked` used
  `strings.Contains`, so any word merely CONTAINING a blocked string was rejected. Verified casualties
  (measured in-package, not assumed): **`altitude`** (via `tit` — al-**tit**-ude), `attitude`,
  `latitude`, `compass`, `mass`, `class`, `assist`, `assembly`, `passenger`, `passing`, **`speed`**,
  `speedway`, `speedometer`, `airspeed`, `title`, `titanium`, `competition`, `forward`, `award`,
  `warm`, `steward`, `cockpit`, `chassis`, `scrap`, `diesel`, `warning`, `shell`. Two acts' worth of
  on-theme vocabulary — **`altitude` is the single most on-theme word in the proposed flight act, and
  `speed` in the racing act.**
  **A test had even written the defect down as a requirement:** `main_test.go` asserted `shell` must
  be blocked, with the comment *`// "shell" contains "hell"`*.
  **The fix:** matching is now **exact word + generated inflections** (`expandBlockedForms` — plural,
  -ed/-ing/-er/-y/-ly/-ful/-ness, silent-e drop, CVC doubling, y→ies, and ie→y so `die`→`dying`, which
  a real test caught rather than anticipation). Compound smuggling is still stopped by matching each
  letters-only TOKEN (`zig-vodka`) — tokenization, not substring matching.
  **The safety floor did not shrink — it got more honest.** The words the substring rule had been
  catching only *incidentally* were audited and the genuinely-unsafe ones added EXPLICITLY to
  `js/word-blocklist.json` (`assassin`, `assassinate`, `harass`, `warfare`, `warhead`), along with
  **pre-existing gaps the substring rule never caught either** (`molest`, `bastard`, `bugger`,
  `stupid`, `idiot`) — floor 31 → 41 words. Verified: 80+ unsafe forms still blocked, 30 innocent
  words freed. `TestIsBlockedKeepsSubstringExtras` renamed and rescoped, and now asserts the
  counterpart invariant — *innocent words containing a blocked string must PASS* — so substring
  over-blocking cannot silently return.
  **Note the client was already correct:** `js/word-blocklist.js` is exact-word only and its own
  comment already said *"a substring match would over-block innocent words."* Only the Go wordgen
  path was wrong. **Consequence for both new acts: the "use a static bank, generation can't say
  `speed`/`altitude`" workaround in the Act 7 spec and the flight research is now UNNECESSARY** —
  both specs should be revised.

- **Select-screen door registry — an Act 7 PREREQUISITE, useful even if Act 7 slips.**
  `js/ui/cabinet-art.js` hard-codes exactly ONE back-wall door: `state.doorFocused` WAS a boolean (retired 2026-09-13 → `BACK_WALL_DOORS` + `state.doorIndex`),
  `renderDoorView()` writes the literal `'THE GREEN DRAGON · a text world'`, and `navigateAct()`
  returns early because the door "is the last thing here." Generalize to a `BACK_WALL_DOORS`
  registry + `state.doorIndex` **before a second wing lands**, so Acts 8/9 are a data row rather
  than another edit to the same function. Spec: `docs/specs/act7-speed-racing.md` §5.0.
- **The 7 automotive history cards should go into the EXISTING level pools now** — independently of
  whether Act 7 is ever built. `flag` L5 · `volt` L11 · `regen`/`brake` L12 · `bertha` L12 ·
  `seatbelt` L12 · `record` L13 · `zoox` L15, each with earliest-typeable level computed,
  citation-verified, and draft ≤160-char copy already written (`research/automotive-vocabulary.md`
  §8). They pre-seed Act 7's vocabulary. **Act 7 itself awards NO cards in v1** — doing so would
  inflate the "★ found / total" denominator with cards unreachable until L25 *and* the door.
- ~~**Ghost-car / time-trial lineage has NO research page.**~~ **✅ IT HAS ONE — struck 2026-09-15.** `research/wiki/tech/ghost-car.md` exists (`sources: 15`, `verified: 2026-09-13`, commit `0bcb409`) and goes further than this bullet asked: it **corrects the Mario Kart attribution** (Hard Drivin', 1989, "challenge lap" vs Mario Kart 64, 1996, for the word *ghost*) and records that **Super Mario Kart has no ghost at all** — which materially changes the premise of the opaque-ghost row in §2. Original note: Act 7's core loop is the ghost, and
  `research/racing-games-by-era.md` does not cover where ghost cars came from. If any player-facing
  text ever tells that story it needs a citation-verified **arcade-historian** pass first — never
  written from memory.
- **⚠️ Act 7 does NOT inherit the sacred wrong-keypress contract for free.** Like Act 6, it is a
  parallel input path that never routes through `js/main.js`'s pattern engine — so
  `js/speedway/track.js` must **re-implement** "wrong key → gentle nudge, letter STAYS and waits,
  logged quietly, correct key advances with no double penalty", and its tests must cite **INV-1..5
  directly**, not Act 7's own invariants. **Two implementations of one sacred contract is the
  structural cost of a parallel wing**, and it is the single thing to review hardest in this build.


- **⚠️ DEFERRED BY TREVOR — a graphics-fidelity audit of the existing 25 levels** *(2026-09-12)*.
  Trevor: *"really we should do this with the existing levels we have put in the game as well since
  some of them aren't fully rastered or textured as they should be — but we can run that audit
  after this is built."* **Explicitly sequenced AFTER Act 7 ships**, so Act 7's rendering work
  establishes the technique first and the audit then applies it backwards.
  Scope when it runs: check every level's theme against its act's documented graphic-quality bar in
  `.claude/rules/levels/act<N>.md` — Act 1 is *meant* to be primitive (1-bit Breakout, 2-colour
  Invaders) and must NOT be "improved", but Acts 2–5 climb (16-colour NES → 16-bit parallax →
  early 3D → modern shaders) and some themes are suspected of sitting below their era's bar.
  Known-adjacent findings already logged: `ff7.js` and `terminal.js` `victory()` return `undefined`
  (the legacy 4s dead-air path — a documented product violation); L20's `PROGRAM n/25` label is
  clipped by the canvas top edge. The audit should also re-check **mechanics fidelity** (STRONG /
  WEAK / NONE per `theme-authoring.md`), since a level rendered at the right fidelity can still
  fail to show its game's signature mechanic operating.


- **Tablet viewports are covered by NO automated check.** `visual-validation.md` excludes
  "mobile / touch / small viewports … entirely" and the README says the same — yet Tier A
  (tablet + a real keyboard) is where the spec recommends starting, and those players exist today.
  Phase 0 of `docs/specs/mobile-touch-mode.md` requires adding tablet portrait + landscape viewports
  to `docs/screenshots/capture-all.js` (via `launchPage(viewport)`), so the theme layout contract's
  reserved/stage fractions — **measured at 1280×800 and assumed landscape-ish** — are actually
  verified where Tier A players live. Folds in the cosmetic ~390px "PRESS R TO REBOOT CABINET" wrap.


- **New follow-ups from the 2026-09-11 close-out:**
  - **`js/themes/highscore.js` — the L24 high-score slot shows the wrong word.** On the "YOU TYPED
    YOUR NAME" completion screen the #1 slot shows whatever word was typed LAST (observed: "Ada"),
    not the player's name. `act5.md` says the name *"appears as a high score entry"* — that is the
    emotional payoff of the whole level. Pre-existing, not caused by the L24 crowding fix. The
    theme should latch the player's name into slot #1 on victory.
  - **`ff7.js` / `terminal.js` `victory()` return `undefined`** → the legacy fixed 4000ms hold,
    which theme-authoring.md calls a product violation for a theme without a real celebration.
    Needs a designed era-faithful celebration, frame-verified from an actually-won run.
  - **Six of the nine new eggs have no capture path** (moth, white rabbit, eighth-key confession,
    themed 404, dial-up chirp, duck hint line). The **confession and the duck line are the two
    worth building** — both deterministic, both would fit `capture-screens.js`.
  - ~~**`js/word-blocklist.json` + `js/word-blocklist.js` route to NO feature page**~~ **✅ THEY ROUTE NOW — struck 2026-09-15.** `docs/features/wordgen.md:3` lists both in its `code:` array and both patterns are emitted in `scripts/feature-map.json`. Original note: they were unrouted, despite being
    the single source of truth for the kid-safety floor that three pages describe. Two-line fix:
    add both to `wordgen.md`'s `code:` and regenerate `scripts/feature-map.json`.
  - **`scripts/feature-map.json` schema limit, now worse:** `main.go` is one pattern routing to
    one page but hosts FOUR surfaces (`/api/wordgen*`, `/api/chat`, `/api/keyboard-story`, the
    themed 404) owned by four pages; the easter-egg layer spans six files across five pages.
    Handled by cross-reference tables today; a multi-doc-per-pattern schema would fix it properly.
  - **Optional:** schedule the static-host gate against the REAL published URL (CI only simulates
    the prefix locally). That is the one failure class local simulation structurally cannot see —
    a file that exists locally but was never committed is a live 404 for every player.
  - **Optional:** a per-saved-game latch for the duck hint (currently per page load) would need a
    `seen: {}` map alongside `nameMoment` in `js/slots.js` — a storage schema change, so it would
    carry its own `/security-review`.
- **CORRECTED 2026-09-11:** a close-out report claimed `docs/screenshots/capture-cards.js` was
  still broken. **It is not** — verified by running it (`L13` filter: 6/6 cards captured, exit 0,
  live data reporting 55 cards = 54 pooled + 1 secret). The 2026-07-28 "FIXED" note above stands.


- ~~**`ff7.js` and `terminal.js` `victory()` return `undefined` → 4 seconds of dead air.**~~ **✅ BOTH BUILT 2026-09-15.**
  `.claude/rules/theme-authoring.md` §"Victory must celebrate" is explicit that a `victory()` with
  no return value falls back to a legacy fixed 4000ms hold, and that for a theme without a real
  celebration animation this is *"4 seconds of dead air — a product violation"* against product.md's
  "Level Completion — full celebration sequence — this is the big moment." FF7 does fire
  flashes/shards/camPush but declares no duration; the L20 terminal just pushes two text lines.
  Both need a real era-faithful celebration built and **frame-verified from an actually-won run**
  (code that looks animated but renders identical frames is the documented failure mode). Found by
  the EGGS-ACT4 lane while working in those files; deliberately NOT fixed there, because it needs a
  designed celebration, not a patched return value.

  **✅ BUILT 2026-09-15 — designed celebrations, not patched return values.**

  **L20, the terminal — "the first program runs" (4800ms).** This was the worst place in the game
  to have dead air: `levels/act4.md` calls the binary→HELLO beat *"the whole game has been building
  here… Letters are numbers. Numbers are electricity. Typing is computation."* The old `victory()`
  pushed two lines into a scrolling log. Now the log **clears** — the machine stops echoing the
  player and starts speaking for itself — the binary types itself in one byte at a time with a
  trailing cursor, and each byte then RESOLVES into the letter it encodes, left to right, each
  landing **directly under the eight bits that encode it**. Then `YOUR FIRST PROGRAM`, then the
  prompt blinking as it always did. No sprite, no import from a later era: a terminal's only
  vocabulary is text, a cursor and phosphor bloom, which is the honest 1960s–∞ answer.

  **L19, Final Fantasy VII — the results screen (4200ms).** The flash/shards/camera-push were over
  in about a second; the other three were empty. Now a PS1-style results panel slides up — flat
  translucent blue, hard white border — and EXP / AP / GIL count up into it. It is the original's
  own win moment rather than a generic firework, **and it is the right reward for this level in
  particular**: Act 4's thesis is *"You know every word. Now let's count."*, so the number-row level
  ends on a screen full of numbers counting. (GIL totals 1997, the year on the cabinet.)

  **Verified per journal L36 — frames from actually-won runs, never code-reading:**
  `--at=victory:19` and `--at=victory:20`, **8 of 8 distinct frames** on each, zero console errors.
  **And looking caught two defects the hashes could not:** FF7's `VICTORY` was drawn above the
  panel's top edge, where it landed straight across Sephiroth's sword and was unreadable — it is now
  a header band *inside* the panel; and the HP bar showed **through** the translucent panel
  ("SEPHIROTH 0 / 999" inside the results box), so `drawHPBars` is now suppressed once the results
  are up. Both are exactly the class theme-authoring.md means when it says verify from frames.

- **⚠️ SIX MORE THEMES DECLARE NO VICTORY DURATION — unmeasured, NOT yet a known defect** *(swept
  2026-09-15; ⚠️ **corrected the same day — the first sweep was wrong twice**)*. `breakout.js` (L1),
  `invaders.js` (L2), `pacman.js` (L3), **`fighter.js` (L4 — Galaga, NOT L12)**, **`pokemon.js` (L15)**
  and `wordprocessor.js` (L25) all have a `victory()` that returns nothing, so each gets the engine's
  legacy fixed 4000ms hold. **This is deliberately NOT filed as five bugs, because "declares no
  duration" is not the same as "has no animation"** — `invaders.js`'s ship takeoff is cited in
  theme-authoring.md as the reference bar, so at least one of these certainly animates. The real
  question, which needs frames and not a grep: **does each one's animation actually fill 4000ms?**
  A 1.5s celebration followed by 2.5s of nothing is still dead air, just quieter. Cheap to check now
  that `--at=victory:<N>` exists and reports distinct-frame counts. Whoever picks this up: measure
  first, then declare the duration that matches what is actually on screen.

  ⚠️ **Both errors in the first sweep are worth keeping, because they are method errors, not typos.**
  (1) It labelled `fighter.js` **L12** from the filename. `js/themes/fighter.js:1` reads *"Level 4 —
  Galaga"*; the file was formerly a Street Fighter II brawler and **SFII moved to `streetfighter.js`
  at L12**, which *does* declare a duration and never belonged on this list. Whoever acted on the old
  bullet would have measured the wrong level. (2) It **missed `pokemon.js` (L15)** — the FULL KEYBOARD
  UNLOCKED milestone, arguably the most important celebration in Act 3 — because the sweep tested
  `grep -q return` and `pokemon.js` opens with a bare `if (victoryMode) return;` guard. **A guard
  clause is not a declared duration.** The correct test is `return <value>`, not `return`.

- ~~**Cosmetic, pre-existing:** L20's `PROGRAM n/25` label is clipped by the canvas top edge~~
  **✅ ALREADY FIXED — this ROADMAP line was stale** (found 2026-09-15). `js/themes/terminal.js`
  `drawProgress()` carries a dated 2026-09-13 note: the glyphs were never clipped by the canvas at
  all, they were *occluded by the HUD badge DOM panel* which visual-validation.md reserves at
  ~0.02–0.11W × 0.02–0.07H, and the label was moved into the top band's free span between the two
  HUD corners. The collection-gallery clipping in the same bullet is untouched and may still be
  live — it was never re-measured.
- **`wordprocessor.js` coda text overflowed the page above EXPERIENCE 1× — ✅ FIXED 2026-09-11.**
  `drawText()` computed its wrap width as `fontSize * 0.62`. Press Start 2P is monospace with an
  advance of **exactly 1.0× fontSize** (measured in-browser via `ctx.measureText` on a 20-char run:
  16px/char at 16px, 23px/char at 23px — not assumed), so line length was overestimated by ~61%.
  Invisible at the default tier because the coda's visible text never needs to wrap there; at 1.5×
  and above the document ran past the paper's right edge, slid **under the reserved top-right HUD
  stats region** and spilled off-canvas — a violation of the `visual-validation.md` layout contract.
  Found by the POLISH lane's four-tier capture run, fixed by the orchestrator: the wrap width is now
  MEASURED with `ctx.measureText`, which also stays correct for the `monospace` fallback before the
  webfont loads. **Lesson worth keeping: a magic constant standing in for a text measurement is a
  bug waiting for the first input long enough to wrap.**
- **Cosmetic, pre-existing:** L20's `PROGRAM n/25` label is clipped by the canvas top edge; the
  collection gallery's last card row is clipped by the bottom hint line at 1280×800 with 55 cards
  (not host-specific — identical locally and on Pages).

### Tooling breakage found and fixed mid-wave (2026-09-11)

- ~~**`scripts/kk-playwright.js` pinned a rotted absolute Playwright path**~~ **✅ FIXED 2026-09-11.**
  The shared helper — which `.claude/rules/visual-validation.md` requires every validation script to
  use — hard-coded `~/.npm/_npx/<hash>/node_modules/playwright`, resolving to 1.61.1 whose browser
  revision 1228 was no longer installed (only 1234 / 1.62.1 remained). Every `launchPage()` died at
  `launch()` with an error naming a path, not a cause; three concurrent browser lanes were each about
  to rediscover it independently. Now resolves dynamically: `PLAYWRIGHT_DIR` override → plain
  `require` → npx cache entries newest-version-first, accepting a candidate **only if its browser
  binary exists on disk** (so the failure surfaces at import with a fix hint, not at launch).
  `scripts/wordgen-static-check.mjs` now reuses that one resolution instead of re-pinning its own.
  Proven: `goToLevel(page, base, 7)` → `game-screen`, zero console errors.
  **Still stale elsewhere:** `.claude/rules/visual-validation.md` documents the old absolute path —
  reconcile at close-out.


- **`docs/screenshots/capture-all.js` can't drive gameplay into the L25 "MY STORY" coda (found 2026-07-28).** Its L25 shot only captures pre-game chrome, so the coda frame in `docs/screenshots/levels/act5-full-circle/25-word-processor.png` was captured ad-hoc by the content-librarian (flagged in level-themes.md + feature-map.json `_comment` so a future library-scope `capture-all.js` run doesn't silently revert it to the chrome shot). Follow-up for the screenshot-tool owner: add a coda-driving capture path (play L25 past the win target, seed a known `storyRotation`, screenshot the coda). NOT a blocker.

- ~~**`docs/screenshots/capture-cards.js` broken since the 2026-07-19 card rebuild.**~~ **✅ FIXED 2026-07-28.** Rewrote the wire-check + capture loop against the flat-array/rotating-pool model: derives everything from data (`HISTORY_CARDS.filter(c=>!c.secret)` = 54, `TOTAL_CARDS`), and steers `pickGuaranteedCard` deterministically to force a specific card (seed every OTHER card in that level's pool as collected in `kk-slots` → target is the sole candidate) so every pooled card is captured guaranteed, then verifies the overlay shows the forced card before shooting. Regenerated all 54 pooled-card PNGs in `docs/screenshots/history-cards/` (stale old-model shots cleared) + the secret `joshua` card from its gallery cell. Added a CLI filter (`node capture-cards.js L13` / `id,id`) for fast partial reruns. (~30min full run — background it.)
- ~~**Wordprocessor finale sub-line spacing cosmetic ("outsmartingyou").**~~ **✅ FIXED 2026-07-28.** `js/themes/wordprocessor.js` now inserts a space between consecutive finale sub-lines in the decorative document (theme-side only, reconstructing sub-line lengths via `finaleLinesForRatio` — the `finale-quote.js` data + its `join(' ')` verbatim test are untouched, and the player-typed prompt is unchanged). The document now reads "…outsmarting you, something…". (The earlier ribbon-busyness was already fixed by `beginFinale()` on 2026-07-27.)
- ~~**Collection gallery truncates multi-word card WORDS.**~~ **✅ FIXED 2026-07-28.** `css/screens.css` `.collection-cell-label` now wraps (`white-space:normal; overflow-wrap:break-word; text-align:center; line-height:1.3`) instead of ellipsis-clipping — `RUBBER DUCK` / `HELLO WORLD` render in full on a tidy centered second line; single-word labels are visually unchanged (no space to break on); cells keep their fixed 104×74 size so the grid stays aligned. CSS-only (label is `textContent`, no DOM sink). Before/after screenshot-verified.
- ~~**`hello world` easter egg (easter-eggs.md proposal #6).**~~ **✅ BUILT 2026-07-28.** When the L25 word-processor document accumulates "hello world" (which the guaranteed `hello world` history card types), the theme prints once — warm gold, bottom strip, ~5s fade — `★ EVERY PROGRAMMER'S FIRST WORDS. WELCOME TO THE CLUB. ★`. Latched once-per-play, fixed-literal `fillText` (no DOM sink), never gates flow (One Rule). Moved to easter-eggs.md "Implemented"; landed as a document-content trigger, not the originally-imagined free-type mode.
- ~~**`docs/screenshots/capture-screens.js` §5 is stale after save slots (2026-07-19).**~~ **✅ FIXED 2026-07-28.** Retired the dead `continue`/`kk-progress` block and added built-in, filter-selectable capture for the current screens: `slots` → `slots-picker.png` + `slots-erase-confirm.png`, `collection` → `collection-gallery.png` (so `node capture-screens.js slots,collection` regenerates all three — no ad-hoc script needed). Seeds `kk-slots` from the live `js/slots.js` shape with card ids pulled live from `js/history-cards.js` (★ counts never drift against a literal). Full no-filter run: 13/13 green, exit 0, all pre-existing screens intact.
- **Save-slot polish nice-to-haves (2026-07-19):** (a) confirm the slot-picker still reads
  well at very large game counts on small viewports (scroll landed: `.slots-list` is
  `max-height:62vh; overflow-y:auto`, verified at 12 games); (b) consider a per-game
  "last played" ordering or timestamp so the most-recent game floats to the top (no
  `Date.now()` in engine code — would need a play-counter or similar); (c) the WOPR/`joshua`
  dev bypass into a level with no active game is ephemeral (collects/records nothing) — fine
  as a dev path, revisit only if it becomes a real player path.

- ~~**Act 6 — Text Worlds: the Green Dragon "first room"**~~ **BUILT 2026-07-13** (first
  slice of the §2 Act 6 vision). A back-wall **door** on the select screen (navigate down
  past Act 5; unlocked at `maxUnlockedLevel>=25` or WOPR bypass) opens a new `'textworld'`
  screen running a self-contained text-adventure engine (`js/textworld/engine.js` +
  `greendragon.js`). Guided typed-command input (type one of the room's offered commands;
  the matcher accepts a key only if the buffer stays a prefix of an authored command → the
  One-Rule "gentle nudge, line waits" wrong-key feel, and **zero new untrusted-input
  surface**); emerald CRT renderer with measured word-wrap; a warm, friendly-Dragon finale
  (no death/loss/timers). Parallel screen — `handleGameKey`/`levels.js` untouched (journal
  L40). Persists to a tolerant `textWorlds` namespace in `kk-progress`. Verified end-to-end
  via Playwright (door→play→win→return, zero console errors); embed build serves
  `js/textworld/*`. Reference shots: `docs/screenshots/textworlds/`. **Follow-ups:** unit +
  integration tests (test-engineer, in flight); a `docs/features/` page + `goToTextWorld`
  capture helper; ~~the hybrid "hints fade" mechanic~~ **DONE 2026-07-13** (mastery-driven
  full→dim→hidden, always restored on a nudge/new-room/idle — One-Rule safety);
  ~~the ASCII/MegaZeux world~~ **DONE — now TWO tile worlds, 2026-07-14; REDESIGNED MUCH
  BIGGER + grounded, 2026-07-17**: a data-driven ASCII overhead engine `js/textworld/tileworld.js`
  + `tile-worlds.js`, feeding **THE GLIMMER DEEP** (a cave → a night-sky cavern of twinkling
  crystals) and **THE WHISPERWOOD** (an old forest → a moonlit glade of drifting fireflies).
  **Redesign (2026-07-17, arcade-historian-grounded — `research/wiki/tech/ascii-overhead-world-conventions.md`):**
  the old 15×9 single-key `n/s/e/w` maze became a proper explorable world — **~46×16 × 3 chained
  screens** (MegaZeux edge-exits), a **10-glyph** themed vocabulary, roguelike **lit/dark
  fog-of-war** (line-of-sight torch, remembered dim tiles), and **TYPED movement** (`up`/`down`/
  `left`/`right` via the guided prefix-matcher, `n/s/e/w`+compass-word aliases — movement is now
  spelling practice; single-key n/s/e/w was flagged historically inauthentic, WASD is anachronistic
  — see the research). **Authored riddle creatures** (no LLM): step adjacent → read an early-reader
  riddle → TYPE the answer (forgiving, case-insensitive; wrong = gentle nudge, hint after 2 tries,
  answer after 3; Space steps back). **One-Rule floor proven by BFS:** the goal is always reachable
  without solving any riddle or opening any gate — riddles/gates are pure bonus.
  **RIDDLE ENRICHMENT — all three worlds, one pattern (2026-07-18, Trevor):** a new shared
  `js/textworld/riddles.js` (`buildPool`/`answerMatches`, letters-only, hint escalation) drives
  BOTH engines. Every creature now carries a **rotating riddle POOL** (a flat primary + `more:[…]`),
  so revisiting a character gives a NEW puzzle ("different each time"). The riddles are **logic /
  word-play** puzzles (not "what am I") — children's-lit (Tolkien's *Riddles in the Dark*, Alice's
  raven, Humpty), kid-safe tech/hacker winks (Grace-Hopper moth, `xyzzy`, `hello`, rubber duck,
  ONE→GONE), a difficulty spread that ages up — all citation-verified in `research/act6-riddle-bank.md`
  + new wiki pages [[riddles-in-the-dark]]/[[localhost]]. **Casts expanded:** THE GLIMMER DEEP now
  6 creatures (added Ora the ember-moth, Boulder the rock-golem, Deep the echo-bat); THE WHISPERWOOD
  now 7 (added Pip the woodsprite, Bramble the hedgehog, Silvermane the unicorn, Fen the duck).
  **THE GREEN DRAGON now has riddlers too** (the prose engine gained a TYPED riddle sub-mode — a
  reply is always typed, never selected: it is a learn-to-type game first): Fern the wood-sprite,
  the badger, Astra the unicorn (new MOSSY GLADE room), Quill the raven, and the Dragon itself —
  riddles are BONUS, never on the win path (BFS/derivation floors intact; INV-42/45/55 green). Dead
  unreachable answer alternates (`'the river'`,`'a fox'`,`'7'`…) cleaned out. The door **hub
  chooser** `js/textworld/hub.js` lists them (unchanged ids/titles). **Act 6 = 5 worlds; ALL 5 BUILT (2026-07-14) — Act 6 is COMPLETE:** Green Dragon
  (prose) + Glimmer Deep + Whisperwood (tile) + **YOUR OWN WORLD** (`js/textworld/maker.js` — the
  keystone: type words at a prompt bar → things appear in the scene above → type `wake` and the
  world comes ALIVE (birds/clouds drift, stars twinkle, chimney smoke, flowers sway, lit windows).
  Fixed word palette = allowlist, **no untrusted-input surface**; hints toggleable (Tab) AND
  mastery-fading; progressive vocab unlock. The MegaZeux "type a world into being" thesis, handed
  to the child).
  ~~**REMAINING — the IM-friend**~~ **BUILT 2026-07-14** (5th world; handoff
  `docs/handoffs/im-friend-build.md`): **A FRIEND TO TALK TO** — a kid chats with a warm character
  powered by the LOCAL Ollama (`js/textworld/imfriend.js` + `personas.js` + `js/chat.js` +
  `main.go` POST `/api/chat`). Every persona is a KK-aware **gentle teacher-companion** (short
  early-reader words, cheers typing, asks easy questions, never scary, never asks for personal
  info) — that lives in the **server-composed** system prompt (`main.go chatBaseSafety`), which the
  client CANNOT strip. Ships curated **PIXEL** (chirpy letter-loving robot) + **SPROUT** (gentle
  growing plant); the child can **make their own friends** via a short Q&A (name/what/loves/like)
  that assembles a persona — made friends **PERSIST and remember** across launches (`kk-friends`
  localStorage), with a **"forget this friend"** erase valve. Graceful **offline "napping"**
  fallback (Ollama asleep → scripted in-character warmth, never broken — mirrors wordgen's static
  fallback). Security (this was the wing's first real untrusted-input surface): free-text chat is
  DATA to the model + canvas-only rendering (no DOM sink, no external host); persona free-text
  fields charset-allowlisted + capped on BOTH sides; message/reply structure validated; light
  output word-check backstop; PII-floor exception documented in `.claude/rules/security.md`
  (2026-07-14). Server-side pure functions covered by Go unit tests (`chat_test.go`); 17 JS/browser
  integration tests (INV-48..52, `tests/integration/textworld-imfriend.test.mjs`) green. **Earlier worlds' TF-T1 FIX still holds** — a
  won/visited world records completion on ANY exit (incl. Escape) via each engine's `hasWon()` +
  `hub.js returnToMenu()`.
- ~~**Wordgen cache not keyed by length window + cold-model warmup (2026-07-13)**~~
  **LANDED 2026-07-13.** Reworked the wordgen supply into two clearly-roled tiers so
  the LLM stays the source of FRESHNESS and the cache is only a fallback (Trevor's
  design intent): **(1)** the fresh BUFFER is now keyed by `(level, charset, minLen,
  maxLen)` — a batch generated under one length window can never serve a request
  declaring another, so generated long words land reliably and the long-word GENERATION
  test flakiness is gone (`main.go cacheKey`). **(2)** a new fallback RESERVOIR
  (`resPool`, bounded/deduped per level+charset, fed from every successful generation)
  is served — window-filtered, shuffled — ONLY when the model is unreachable at request
  time (`modelReachable`), so a transient model hiccup keeps serving real generated
  words instead of snapping to static pools; when the model is healthy the reservoir is
  never read (freshness stays primary). **(3)** cold-model **warmup**: `keep_alive=10m`
  on generate requests + a rate-limited `maybeWarm()` fired at startup and on every
  health→available transition (the client already nudges health rechecks at act
  transitions), so only the first generation pays the ~40s cold-load cost; background
  gen budget widened 30s→60s to survive an unwarmed cold gen. Go tests added
  (window isolation, reservoir served-only-when-unavailable, reservoir window filter +
  dedup/cap, warmup no-op safety); full `make test-fast` green. Neither tier ever
  blocks play (static pools always serve).
- **MAX WORD LENGTH top tier (12) < true static content ceiling (2026-07-13)** — the
  curated pools include a couple of 13–14 letter outliers (`extraordinary` L14,
  `keyboard/world` L15) reachable only under MAX=ANY, not the highest numbered tier 12.
  Not a bug (MAX is best-effort; ANY covers them), but if those should be selectable at a
  numbered tier, add a 13/14 option — Trevor's call.
- **Number-level word+digit prompts (2026-07-13)** — DICT added combos like
  `district56`, `keyboard10` at levels 16–20: key-valid and test-clean, but whether they
  read well as prompts is a taste call for Trevor's playthrough.
- ~~**Favicon / browser-tab identity**~~ **LANDED 2026-07-13** — on-brand favicon
  (a crowned cyan arcade keycap: "Keystroke" + "Kingdom", in the in-game key-box
  palette). `favicon.svg` (crisp primary) + real multi-size `favicon.ico` (16/32/48,
  kills the bare `/favicon.ico` probe) + `apple-touch-icon.png` (180, iOS/bookmarks);
  wired via `<link>` tags + `theme-color` in index.html, the `//go:embed` line, and
  the `.dockerignore` allowlist. Zero 404s on the real Go server (verified); the only
  remaining static-host 404 is the by-design `/api/wordgen/health` probe (see the
  capture-all.js note below). New root files still need committing.
- ~~**Docker builder base was the heavy download**~~ **LANDED 2026-07-13** — the
  `make docker-build` ~1GB pull was the build stage (`golang:1.26` Debian), not the
  22.6MB final image (already distroless/static). Switched the builder to
  `golang:1.26-alpine` (~4× smaller download); safe because `CGO_ENABLED=0` emits a
  fully static binary independent of the builder's libc. Runtime stays distroless
  (smaller + lower attack surface than alpine). Verified: builds, final image
  unchanged, container serves HTTP 200. Journal L37. (Dockerfile/.dockerignore/
  docker-compose remain untracked on this branch — commit when partitioning.)
- ~~**TF findings triage (2026-07-12 test swarm)**~~ **ALL 6 RESOLVED 2026-07-13**
  (4-lane fix wave per Trevor's triage; details in docs/testing/FINDINGS.md):
  TF-H1 FIXED (select()-on-reveal at all three name-entry sites); TF-H2 BY-DESIGN
  (cap is 16 — docs updated); TF-H3 BY-DESIGN (Space TYPES a space in names, Return
  confirms; Space stays the deliberate quick-advance key on every other screen —
  thumbs-rest rationale now in transitions.md/onboarding.md); TF-3 FIXED
  (platform-aware canvas ENTER label — defensive: Trevor confirmed the original
  confusion was prose, already handled by data-enter-key; the label is currently
  behind fog anyway); TF-4 FIXED (pacman miss() = nearest-ghost double-take with
  frightened-blue flinch, wiki-grounded, frame-verified); TF-E1 FIXED+EXPANDED
  (request-declared maxWordLength on /api/wordgen, clamped to play-logic ceiling 8,
  prompt adherence + validateWords re-enforcement, structure-layer per-line/whole-body
  size caps, client filter aligned 12→8, live-smoked on Ollama). Suite now runs with
  ZERO todos — every finding's test is a live gate.
- **game-driver hardening (2026-07-12 test swarm)** — promote lane-local workarounds
  into tests/helpers/game-driver.mjs: wait-for-screen in toLevel (Lane F's
  ensureGameScreen), live progress seeding that survives reload observation (Lane H's
  seedProgressLive), WPM reader distinguishing hidden vs '--' (Lane G). Also: no
  driver path observes cabinet-lock gating (wopr bypass unlocks all) — add a
  non-bypass select route if lock-state tests are ever wanted; Survival×FreePlay has
  no player-reachable combined path to test.
- **Stale comment in js/themes/tetris.js victory()** (content-librarian, 2026-07-12) —
  says "engine currently ignores the return value"; false since the victory-duration
  wiring landed. One-line comment fix next time that file is open.
- ~~**capture-all.js false-positive on static hosts**~~ **FIXED 2026-07-13** —
  the expected `/api/wordgen` probe 404 (static host, no Go backend) is now filtered
  at the shared collector (`kk-playwright.js` `isExpectedWordgenProbe404`, matched by
  the failing resource URL so real 404s still surface) and surfaced as one clear line
  instead of a failure exit — fixes every launchPage/captureGif tool (capture-all,
  a11y audit). Paired with `js/wordgen.js` now emitting ONE clear `console.info` on the
  disabled path ("server-driven word generation unavailable — falling back to the
  built-in static dictionary"), asserted by a wordgen-client unit test. Verified:
  `capture-all.js 3` on a static server exits 0 with "No JS errors."
- ~~**Theme→artifact mapping gap**~~ **FIXED 2026-07-13** — `scripts/feature-map.json`
  gained a per-theme `themes` map (each `js/themes/*.js` → its ONE level screenshot +
  minimal-blast-radius `capture-all.js <L>` + the `research/wiki/games/*.md` grounding),
  synced from canonical source `docs/features/level-themes.md`. Closes the gap where the
  coarse `js/themes/` catch-all let a theme change (e.g. `pacman.js`) skip its specific
  screenshot/research refresh. Surfaced one **research gap**: Missile Command (L23) has
  no `research/wiki/games/missile-command.md` — arcade-historian follow-up.
- ~~**`fighter.js` art mismatch**~~ FIXED 2026-07-11 (swarm) — full rewrite as faithful
  Galaga: 3-layer starfield, 8×5 rainbow bug formation (anchored high per journal L17),
  keystroke dive-bombs, ambient capture-beam flourish; F1-style sentinel-frame math
  guarded; wrong keys non-punishing. Victory path exercised without the F1 crash.
- ~~**Two keyboard-geometry sources of truth**~~ FIXED 2026-07-11 (swarm) — `hud.js` now
  exports `getKeyGeometry()` / `KEYBOARD_UNITS_PER_ROW`; keyboard-preview.js derives its
  layout from it (duplicate KB_LAYOUT deleted). Preview gained true-ANSI staggers/widths
  and permanent-fog Tab/Caps/Enter silhouettes — subtle intentional appearance change,
  worth a human glance.
- ~~**a11y audit tool artifact**~~ FIXED 2026-07-11 (swarm) — audit.js now strips
  text-shadow before sampling and skips label-less boxes; `DEV_URL` env override added.
  New baseline: audit-fixed.json. **3 REAL contrast FAILs remain** (see Swarm follow-ups).
- ~~**Survival × Free Play combined path**~~ QA'D 2026-07-11 (swarm) — all tiers pass:
  quarters/WPM/timer HUD coexist without overlap, 25 wrong keys cost nothing, timer expiry
  gives the warm game over, mercy-quarter refund works, Free Play never records progress.
  One latent bug found (see Swarm follow-ups).
- ~~**Playwright helper duplication**~~ FIXED 2026-07-11 (swarm) — `scripts/kk-playwright.js`
  exports launchPage/resolveBaseUrl/goToSelect/goToLevel/ACTS_CONFIG; capture-all.js and
  audit.js refactored onto it; visual-validation.md points at the helper. Supports
  `DEV_URL` env override for agent-local static servers.
- **Performance pass** — upgraded themes (particles, parallax, projection) target 60fps and
  were spot-checked headless; verify on a low-end machine, esp. Acts 3-4.
- ~~**levels.md size budget regressed**~~ FIXED 2026-07-11 — re-split by concern: Act 5's
  per-level detail (Levels 21–25) moved to new `.claude/rules/act5-full-circle.md`,
  mirroring the transitions.md split; levels.md now 37,088 bytes (was 40,970). Enforcement
  added: `scripts/docs-currency-hook.sh` now also warns once per session if any
  `.claude/rules/*.md` exceeds the 40k budget, naming the file and size. (Journal F21,
  closed.) *(Since re-split again into per-act `.claude/rules/levels/act1-5.md` on
  2026-07-12 for targeted context loading — act5-full-circle.md was absorbed into
  `levels/act5.md` and deleted; the hook's size check now also globs
  `.claude/rules/levels/*.md`.)*
- ~~**Level 24 pattern crowding**~~ **✅ FIXED 2026-09-11.** Four real defects, all confirmed by an instrumented playthrough: (a) the second name injection was spliced at the pattern-list midpoint but L24 wins around pattern 11, so it was **unreachable at 3 of the 4 EXPERIENCE tiers** — "the name twice" was really "the name once plus dead content"; (b) the two guaranteed injections were **adjacent** (drills → ENIAC → Oona → first real word), sandwiching the level's marquee moment; (c) a **lowercase** name could land on the capitals level via the 35% familiar-visitor branch; (d) nothing **win-gated** the name at L24 — it was reached by arithmetic alone, so a card word of ≥15 chars would have silently let "the player types their own name" be won without the player typing their name. Fixed by ordering/proportion only — nothing guaranteed was filtered or dropped: name spliced first-after-drills AND win-gated via `l24NamePending`, card word moved two slots later, the midpoint duplicate replaced by adding the name to the level's own shuffled pool, lowercase visitor suppressed at L24. INV-74. *Honest limit: only ~2–3 of ~11 patterns are the level's own capitalized words; the remaining levers are `WIN_CHARS` in `js/themes/highscore.js` and L24's intro drills in `js/levels.js`.* (Original note: level 24 injects BOTH the player's name (twice) and the
  'Eniac' card word; fine in testing, but watch pacing when Oona plays it.

### Swarm follow-ups (found 2026-07-11 by the journal-debt swarm) — ALL RESOLVED same night

- ~~**Latent Survival-timeout bug**~~ FIXED — `handleSurvivalTimeout()` now draws via a
  shared `drawRandomPattern()` and only writes in-bounds; unit-tested + verified in-browser
  through a 70-pattern Free Play exhaustion run.
- ~~**3 real contrast FAILs**~~ FIXED — L9/L12: fully opaque prompt scrim (the 0.72-alpha
  scrim was letting the bright canvas bleed through) + widened glyph box (the audit partly
  measures glyph width — wide W/B glyphs cap the ratio); L25: level-scoped label color.
  Results: 5.07:1 / 5.02:1 / 6.25:1, zero new FAILs across two clean audit runs.
- ~~**Keyboard-preview header overlap**~~ FIXED — vertical-budget clamp in render(); the
  unified (taller) keyboard geometry had shifted up into the DOM header. Verified L1/12/17/25.
- ~~**L20 terminal left-clip**~~ FIXED — root cause was canvas 2D state leaking between
  screens (keyboard-preview leaves `textAlign='center'`); terminal.js now sets text state
  explicitly. New rule: journal L28.
- ~~**Erase-scope divergence**~~ FIXED — both erase paths now call one exported
  `eraseProgress()`: clears `kk-progress` + `kk-cards`, keeps name + `kk-settings`.
- ~~**Optional Galaga tuning**~~ DONE (cleanup batch, late 2026-07-11) — startY 0.10H +
  tightened gapY; top three rows now fully above the prompt panel. The bottom two rows
  still graze it — a 5-row formation can't fit entirely above 0.19H without shrinking
  sprites game-wide; documented inline as the tightest faithful fit.
- ~~**fighter.js fresh-eyes dead-code sweep**~~ DONE — none found; all declarations live.
- **Cleanup batch extras** (same pass): L25 "MY STORY" title now page-centered, clear of
  the HUD badge; mystery/basement/commandcenter cinematics got fullcircle's defensive
  hideAllScreens()/restore pattern (verified before/during/after from a fresh load);
  `body.level-15 .complete-stat` contrast bump mirroring the L25 fix (CSS verified,
  full overlay-reach playtest skipped as not cheaply scriptable).

### Theme-space rework wave (2026-07-11, from Trevor's screenshot review) — LANDED

Trevor's review: levels 9/10/13/15/16/17/22/23/24/25 had "strange... use of space around
the keyboard", the fullcircle-phase screenshots looked broken, and L24 was illegible.
Root cause: themes composed focal art at canvas center, where the prompt panel + keyboard
guide permanently sit. Fix: the **Theme Layout Contract** — "the UI owns the center; the
theme owns the frame" — now codified in `.claude/rules/visual-validation.md` (screenshot
check #5) and journal L29. All ten themes recomposed into the stage regions (7-lane wave,
every lane re-measured the panel rects, zero console errors, before/after screenshots):
Mario bottom-strip world; Zelda walls-as-frame dungeon (brightened); Myst island + large
linking book; Pokémon Game Boy battle layout (textbox below keyboard, HP boxes off the
HUD); SimCity grounded districts that grow as patterns complete; **GoldenEye = Trevor's
4-player split-screen idea** (P1–P4 tinted quadrants); Q*bert pyramid in the left margin;
Missile Command full-width skyline + margin-only trails; L24 high-score table in the side
margins with the typed name assembling into the blinking #1 slot; L25 visible page with
words accumulating + gentle Backspace lift-off. Also: fullcircle cinematic title-bleed was
a capture-path artifact — defensive screen-hiding added anyway, corner cabinets got real
silhouettes, `docs/screenshots/capture-fullcircle.js` checked in, all 4 phase PNGs
regenerated clean. Tiny-glyph prompts (backtick/apostrophe/comma/period/dash/equals) now
render 64px with quiet canonical captions (hud.js). All 30 screenshots regenerated, no JS
errors. *(The one nit — L25 "MY STORY" overlapping the LEVEL 25 badge — was fixed in the
same-night cleanup batch; see Swarm follow-ups below.)*

## 4 — Tooling / process

- **`arcade-historian` agent** (`.claude/agents/arcade-historian.md`) — reusable research
  agent encoding the citation standard (2-4 live-verified sources per claim, institutional-
  first hierarchy, no URLs from memory, [fetched]/unverified labels, corrections sections,
  downstream flags for player-facing text). Use for ANY new historical content: future
  history cards, easter eggs, Act 6 cabinet research, Lyria-prompt era research. Registry
  loads at session start — available from the session after its creation (2026-07-11).

- **`game-player` agent + playthrough recorder** (2026-07-11) — `scripts/record-playthrough.js`
  records a deterministic, human-paced full playthrough to video (seeded typing cadence
  ~1.6 keys/sec "kid" profile with occasional wrong-key-then-correct moments, cinematics
  played in full; Playwright recordVideo → ffmpeg → .mov). `.claude/agents/game-player.md`
  encodes the flow knowledge (DOM-read expected key, name-entry prefill gotcha, cinematic
  skip-on-keypress, determinism boundaries) — registry loads next session. Refresh the
  reference film: `DEV_URL=<server> node scripts/record-playthrough.js` (defaults:
  docs/keystroke_kingdoms.mov, levels 1-25, seed 1979, name OONA; kid ≈ 18-25 min run).
  Game-side word-pool shuffles are unseeded by design — input track reproduces, word order varies.
- **Security review + secure-coding rules** (2026-07-12) — `/security-review` of the full
  act5-full-circle branch: zero findings (Opus finder + independent verification of every
  rejection: player name is textContent-only everywhere, Level 24 name allowlisted to
  [a-zA-Z] before the prompt sink, hook scripts quote all jq output, no eval/new Function
  anywhere, node tooling uses array-arg execFile). Conventions codified as requirements
  with grep-level checks in `.claude/rules/security.md`; re-run the review before merging
  any branch that adds a DOM sink, hook script, child-process call, localStorage schema
  change, or free-text input.
- **Chrome DevTools MCP** — registered in project config; connects on next Claude Code session
  (this session predated the registration). Prefer it over the Playwright fallback when live.
- **Screenshot regeneration** — `node docs/screenshots/capture-all.js` (server must be running;
  Go binary embeds assets → rebuild after any js/css change: `go build -o keystroke-kingdom .`).
- **Contrast audit** — `node docs/a11y/audit.js --out=docs/a11y/audit-<name>.json`.
- **Visual validation rule** — `.claude/rules/visual-validation.md` is mandatory after
  theme/level/UI changes.

## 5 — Open design questions (decide when relevant)

- ~~**Does the touch surface get an Act number?**~~ **✅ DECIDED — this was never an open question**
  *(struck 2026-09-15 by the roadmap audit)*. The bullet printed its own answer: `docs/specs/mobile-touch-mode.md`
  §5.0 says **no**, deliberately — Acts 6+ are post-graduation wings for players who finished the keyboard;
  a touch surface is for someone who *cannot reach it*, and must never inherit "you finished the game"
  semantics. A filed decision sitting in the open-questions list. **The question that IS still open is the
  separate bonus-act numbering one in §2** — and even that is settled de facto by shipping:
  `js/ui/cabinet-art.js` carries `num: 6`, `num: 7`, `num: 8`.

- Should Survival mode ever appear in the child-facing UI, or live behind a "parent" framing?
  (Currently a neutral settings row, defaulted to ADVENTURE.)
- Word banks were AI-curated for early readers — worth a pass with an actual educator or
  against a published decodable-word list?
- Do history cards deserve a **sound** (paper pickup) on the complete overlay? ⚠️ *(corrected
  2026-09-15: this said "and/or a card-flip animation… kept minimal in v1", which is now wrong — a
  **0.4s `cardDrop` drop-in already exists** (`css/screens.css:984`) and is load-bearing enough that
  `.claude/rules/playtest.md` builds a capture rule around it. What genuinely does not exist is a
  SOUND: `js/audio.js` exports correct/wrong/coin/levelComplete/start/timeout/bonusQuarter/gameOver/
  modemChirp and nothing for a card pickup. A flip, as distinct from the drop-in, is also unbuilt.)*
- The keyboard-preview screen ("KNOW YOUR KEYS") is skipped in Free Play — should a
  condensed version appear the first time Free Play is ever entered?

---

## 2026-10-30/31 — the persona-playtest wave (journal F34, L51, L52)

Five reproducible persona testers (first-timer, struggling-beginner, family-parent, speedrunner,
explorer) played the branch; two fix waves and a regression re-run followed. All persona runs name
their seed and decision-trace hash (see `.claude/rules/playtest.md` §Personas).

**Built.** The persona harness (`scripts/personas.mjs`, `--persona` / `--seed` / `--pace` on
`scripts/playtest.mjs`; 23 unit tests). `explorer` replaced an age-bearing persona id.

**Fixed, and played by a persona afterwards** (frames opened; regression runs on the final fix wave
for Escape-to-arcade, rename, active-game attribution, `;` glyph, Survival confirm and floors, held
keys and the pattern gap, card-header overlap, Return/Enter labels, L17/L20/L24/L25 and L2/L4/L22
overlaps and victories, Speedway ghost legends, tile-world length (~690 → ~100 keystrokes), riddle
typo recovery, the Hardware `]` prompt and caption):
- A returning player can reach the arcade select screen in the UI (Escape on READY), unlock gates
  honoured; rename is the labelled **R** action. Previously Escape dropped into an unlabeled name
  field where typing `wopr` + Return renamed a family's saved game (DAD → WOPR). The active game is
  unambiguous whenever a game starts; a win is credited to the game the player last pointed at.
- The eighth key shows its real `;` glyph on the prompt and every keyboard. The WORD "semicolon" stays
  withheld (INV-29). The docs now say so (CLAUDE.md, easter-eggs.md, levels.md, act1.md).
- Survival asks Y/N before being saved; held keys count as one press; a key in the 300 ms pattern gap
  is judged against the drawn pattern; a one-letter Survival prompt allows ≥ ~9.5 s; at 1 quarter a
  15-streak earns one spare quarter (once per run, again after TRY AGAIN).
- History-card headers no longer collide (10 of 84 before, 0 after). The next-level cue is visible from
  the first frame. The slot picker shows `★ found / total` for the arcade bank (76).

**Fixed in the second pass, verified by the lanes' own play and 63 new tests (INV-145..152) — not yet
re-run by a persona:** the four act cinematics are unskippable on a first viewing and skip only with
Space/Escape on replays (title card: Space only); Level 4 and Level 25 complete cards carry a Space
cue; the rename field clears on the first key; erase prompts name what they erase; picker hints match
context; `renameSlot` never changes the active game; L13/L21/L24 counters and the L24 board;
top-edge clipping on L2/L4/L22; IM-friend footers tell the truth; Text Worlds hint contrast
(worst lines 1.8–2:1 → ≥ 4.7:1); the F-Zero ghost legend.

**Decisions recorded (Trevor):** per-slot difficulty is a separate PR; Escape on the complete card
stays as is (progress is saved); persona time-budget overruns warn only; the persona id is `explorer`.

---

## 2026-10-31 — THE KEY HAS A NAME: the Level 13 semicolon teaching beat (journal F35, L53)

Trevor's direction: the game teaches the word "semicolon" at the level where its last letter unlocks
(C, Level 13); the NAME and its meaning as punctuation are taught there, the PROGRAMMING meaning waits
for the Level 20 terminal; typing the word discovers a keyboard card. Spec:
`docs/specs/semicolon-teaching-beat.md`. Facts: `research/wiki/tech/semicolon.md` (verified;
"first printed", Venice, February 1496 — never 1494, never "invented").

**Built, tested (INV-153..166, ~57 new cases) and played at real pace** (struggling-beginner seed 13,
first-timer seed 11, family-parent seed 5, speedrunner:survival seed 3, plus fresh-machine and erase
runs; frames opened):
- `semicolon` is served once, as a normal pattern at intro index 4, on a save's first Level 13 play;
  the wrong-key contract is untouched (6 wrong keys mid-word, the letter waited every time). On
  completion: a two-line non-modal caption in the gap band (`ITS NAME IS SEMICOLON.` / `IT CAN JOIN
  TWO SENTENCES.`), the `;` key glows, a keyboard card is credited at once and shown at LEVEL COMPLETE
  (`KEYBOARD CARD 1 OF 1`, header FOUND ON THE KEYBOARD). No beat on replays; it returns after an erase.
  The arcade L13 rotation does not advance on a beat play.
- A fourth card bank `KEY_CARDS` (`js/key-cards.js`): `TOTAL_CARDS` stays 76. A KEYBOARD shelf in the
  collection gallery (locked tile: `;` + `???`, never the word). INV-29 now allowlists exactly that
  one file for the word; the `;` glyph is never restricted.
- No programming meaning at Level 13 on any surface (checked on a save that had already cleared L20).
  The Level 20 couplet now reads `YOU MET ITS NAME AT LEVEL 13.` (saves that met it) or `THE EIGHTH KEY
  HAS A NAME.` (saves that did not) over `MANY CODERS END AN INSTRUCTION WITH IT;` — the old "EVERY
  LINE" was false and was corrected in four docs.
- Survival: no clock and no timer bar on the beat.

**Fixed alongside (TF-V1, journal F35):** a Survival timeout used to delete a guaranteed word that was
the current prompt (history-card word, Name Moment, Level 24 name), stranding the level. The word is now
re-queued as the next prompt; clock and quarter accounting are unchanged; game over at 0 quarters is
unchanged. Played: card `ada` and Name Moment both win after an expiry.

**Decisions recorded (Trevor):** Phase 1 is the semicolon only; keyboard cards live in a new fourth bank
(topic grouping is a separate follow-on spec); the keyboard card takes the first L13 play's card slot;
guaranteed words are re-queued with the clock kept.

---

## 2026-11-24 — Context budget trim (rules path-scoped, CLAUDE.md slimmed)

Claude Code warned that 19 instruction files totalled 237.9k chars against a 150k limit. CLAUDE.md said
the rule files were "not auto-included", but every `.claude/rules/**/*.md` loads at session start unless
it has `paths:` frontmatter, and three were also `@`-imported. Commit `6543b0d` (journal L54):

- `paths:` frontmatter on every rule file except `product.md`, mapped to the files each governs. No rule
  content was removed or relocated, so every cited path and the runtime read of `levels.md` in
  `tests/static/invariants.test.mjs` still resolve.
- The `@` imports of `product.md`, `tech.md` and `visual-validation.md` were removed from CLAUDE.md, and the
  Built Features Quick Map moved verbatim to `docs/features/QUICK-MAP.md`.
- Verified 2026-11-26 in a fresh session on the main checkout: `/memory` lists only the user and project
  CLAUDE.md and `product.md`. Always-loaded context is ~39k chars (was ~238k). A worktree created before
  the commit still loads the old set until it merges the commit.
- Checks run 2026-11-26 on the combined tree (node 26.13.1): `make test-fast` 516 pass / 0 fail / 1 todo
  + `go test` ok; `make static-host-check` PASS (79 resources, 70 ES modules); wiki `--lint` clean (434 pages)
  and `--index` regenerated (L54 views). The lint first failed on `docs/features/QUICK-MAP.md`, which is an
  inventory, not a feature page, so `scripts/wiki-search.mjs` now skips it like `README.md`. The full
  `make test` integration run was not repeated after this commit (339/339 on the previous tree).

---

## 2026-12-09 — Two small playtest findings closed

- **Survival HUD plural label.** One coin read `QUARTERS ●`. The label is now its own element
  (`hud-quarters-label`, `index.html`) and `renderQuarters` (`js/ui/hud.js`) writes `QUARTER` when the run's
  total is 1, `QUARTERS` otherwise. The mercy spare coin makes a 1-quarter run total 2, so it correctly
  reads plural then. Pinned by `tests/unit/quarters-label-singular.test.mjs`.
- **Persona typed-log undercount.** A mash key that equalled the prompt's token advanced the word but was
  never pushed to `pctx.typed` (`scripts/playtest.mjs`, mash case), so the report could show `semicol` for
  `semicolon`. It is now recorded. The One Rule verdict and the decision-trace hash are unaffected.
- Checks: `make test-fast` 518 pass / 0 fail; the two Survival integration suites 16/16. Not played in a
  browser by a person or the game-player agent; the label change is a one-word HUD text swap.

---

## 2026-12-09 — The back-wall door no longer looks like a cabinet (Trevor)

On the Act 7 and Act 8 walls the entry door was drawn as a cabinet-sized card under the wing's own name
("THE BACK ROOM", "THE HARDWARE"), and Trevor reached for it as if it were pickable. It was always set
dressing (`pointer-events: none`, never a cursor target); it just did not look like it. In
`js/ui/cabinet-art.js` `renderWingAct` its label is now `◀ THE DOOR` with the hint `YOU CAME IN THIS WAY`,
and `css/screens.css` `.select-wall-door` draws it smaller, greyer, and behind a dashed divider. Act 6 is
unchanged: its door IS the target, so it keeps its own name. Pinned by
`tests/unit/wall-door-affordance.test.mjs`. Checked in frames of the Act 7 and Act 8 walls; `make test-fast`
520 pass / 0 fail, `tests/integration/speedway.test.mjs` 17/17. `docs/screenshots/speedway/00-the-speedway-door.png`
refreshed.

---

## 2026-12-09 — Nav arrows vertically centred on their text (Trevor)

The `▲` `▼` `◀` markers on the select screen (act lines, the wall door's label) and the card gallery's
`MORE ABOVE` / `MORE BELOW` sat low against their text: Press Start 2P's triangle glyphs are small and
drawn low in the line box, so no CSS on a typed glyph centres them. They are now CSS-drawn triangles
(`.tri`, `css/screens.css`) built by `navLine` (`js/ui/cabinet-art.js`) and in `index.html`, coloured by
`currentColor` so every dimming rule still applies. Calibrated by measuring rendered ink rows at 6x zoom:
the line box centre sat 0.14em below the capitals' centre, so the triangle is lifted by that; afterwards
the triangle centre is within ~0.5 zoomed px of the caps' centre on all three lines. Pinned by
`tests/unit/wall-door-affordance.test.mjs`. `make test-fast` 521 pass / 0 fail; `collection-gallery` and
`speedway` integration 21/21. Other typed arrows (`▶` slot cursors, the key-hint line's glyphs) are not
touched and may show the same low-sitting; not reported.

---

## 2026-12-09 — Every other typed arrow is now a drawn triangle (Trevor)

Follow-on to the same day's nav-triangle fix: the remaining typed arrows sat low against their text and
looked different on every visitor's machine (Press Start 2P's glyphs are small and low; a fallback font
supplies them elsewhere). DOM: the select prompt's `↑ ↓`, the card-gallery hint, the Settings and Blocked
Words hints (`&uarr; &darr; &larr; &rarr;`, entity-encoded and so missed by the first glyph search), and the
save-slot `▶` cursors are `.tri` spans (`css/screens.css`; new `.tri-right`). Canvas: a new
`js/ui/canvas-arrows.js` `fillArrowText(ctx, text, x, y)` draws `↑ ↓ ▸` as paths centred on the capitals'
measured ink (each takes one monospace cell, so menu rows keep their alignment); used by the Speedway,
Text Worlds, Hardware and IM-friend hint lines and the Speedway and Text Worlds `▸` menu cursors. The
select prompt now rewrites only its `#select-prompt-fp` suffix, so its drawn arrows are not flattened.
Pinned by `tests/unit/canvas-arrows.test.mjs`. Checked in frames of every screen above; `make test-fast`
527 pass, `make static-host-check` PASS (71 modules), `make test-integration` 339/339. Left alone: the
keycap legends `⇧ ⌫ ␣`, which are key symbols, not navigation arrows.

---

## 2026-12-09 — Ready to be public: licence, self-hosted font, credits, SBOM (Trevor)

The repo was already public with no licence and the page asked Google for its font on every load. Trevor's
rulings: real game names are fine; his daughter's name in the repo is fine; add the MIT licence and an
open-source thanks as part of the SBOM; download the font so Google never sees a visitor's IP.

- **MIT licence** — `LICENSE` (the unmerged `origin/add-mit-license` commit, cherry-picked).
- **Font self-hosted** — Press Start 2P (SIL OFL 1.1) in `css/fonts/` with `OFL.txt`, `@font-face` in
  `css/base.css`; the Google Fonts `<link>` is gone. Fetched from the `google/fonts` source repo and
  hash-pinned (`js/credits.js` `sha256`). Old and new builds diffed pixel for pixel: text identical.
- **One list, three outputs** — `js/credits.js` feeds the in-game **Settings → THANKS AND CREDITS** screen
  (`renderCredits`, `js/main.js`), `THIRD-PARTY-NOTICES.md` and a CycloneDX 1.5 `sbom.cdx.json`
  (`node scripts/gen-credits.mjs [--check]`). Licences verified against each project's repo, not memory.
- **Privacy guards** — `tests/static/no-third-party-requests.test.mjs` (index.html + every stylesheet; bites
  — checked by putting the Google link back), `tests/integration/settings-credits.test.mjs` (a real browser,
  every request checked against the game's own origin, run twice), and a `url()` crawl in
  `scripts/static-host-check.mjs` (fails with exit 2 if the font is missing). `security.md` rule 6 amended.
- README: privacy sentence, licence and thanks. `make test-fast` 534 pass / 0 fail; Settings, boot and
  credits integration suites 64/64; static-host-check PASS (82 resources).


---

## 2026-12-10 — Public cleanup: AGENTS.md canonical, SECURITY/CONTRIBUTING, security review (Trevor)

- **`AGENTS.md` is now the project instruction file**; `CLAUDE.md` is the one-line `@AGENTS.md` import the
  Claude Code docs recommend (Claude Code reads AGENTS.md only when no CLAUDE.md exists and only from
  v2.1.277, so a bare rename could have silently dropped the rules). The old AGENTS.md pointer's unique
  parts (agent non-negotiables, test commands) were folded in; its stale "never say semicolon" line was
  dropped. Live references (`js/`, `tests/`, `scripts/`, `.claude/`, specs, features, research) now cite
  AGENTS.md; journal and history files keep their wording.
- **`SECURITY.md`** (private reporting, scope, what the game does with data) and **`CONTRIBUTING.md`**.
- **No machine paths in the repo**: `tests/static/invariants.test.mjs` derived its repo root from a
  hard-coded home folder (broke every other clone); it now uses `import.meta.url`. Serve commands say
  `--directory .`; recorder transcripts record a repo-relative output path (`scripts/record-playthrough.js`);
  old transcripts' scratchpad paths read `<scratchpad>/`.
- **A first security pass** over the same diff reported no findings. It was incomplete: the Fable and Opus
  review recorded below reproduced real gaps in the optional server-plus-Ollama deployment.
- `make test-fast` 534 pass / 0 fail.

---

## 2026-12-09 — security review before sharing (Fable and Opus, independent)

No critical or high findings; the static site had none of consequence. Fixed from the optional
server-plus-Ollama deployment: chat and story text matched exact words only, and no list held slurs
or most explicit words (both reproduced); the local API accepted other sites and rebinding hosts and
ran unlimited generations; dev servers listened on the whole network; CI had no permissions block.
Also fixed, not security: the Docker image had not built since the icons were added to `go:embed`
(verified by reproducing the build context; no Docker daemon was available to build the image).

## 2026-12-10 — third-party Obsidian plugin code no longer tracked

Dataview, Templater and Smart Connections are still named by the vault config and listed in the credits;
their code is installed from inside Obsidian. Copies remain in git history.

## 2026-12-10 — GitHub security settings (Trevor)

Private vulnerability reporting, secret scanning and Dependabot alerts and security updates turned on;
no open alerts when read back. Secret-scanning push protection turned on later the same day.

## 2026-12-10 — violent and drug words join the floor (Trevor)

Stab, knife, bomb, terrorist, drunk, weed, slave, corpse and strangle are now blocked on every
generated surface, with their ordinary endings ("stably" is listed as innocent). No game text used any
of them, and the shared test cases cover both languages.

## 2026-12-10 — follow-ups to the public release branch

Knives, drunken, slavery and terrorism joined the floor (forms the ending rule did not reach from the
words added earlier that day). Added a CI job running `make test-fast` on pushes to `main` and on pull
requests, and a Dependabot config for GitHub Actions and Docker.
