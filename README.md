# MAKNA — Rantai Makna

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/renprayoga/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/renprayoga/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**MAKNA — Rantai Makna** is an original word game that runs offline in a
desktop browser from static files — no network requests, no libraries, no
build step. The twist: you chain words by **meaning, not spelling**. A word
appears — say **LAUT** *(sea)* — and the next word must be related to it in
meaning: a **synonym** (SAMUDRA), an **opposite** (there is none for LAUT —
try PANAS → DINGIN), or a word from the **same family** (OMBAK, PANTAI,
PASIR). 158 hand-curated Indonesian words in 13 meaning families, each
with an English gloss, so the game plays in Indonesian and reads in
English.

## Rules

- **Link by meaning.** Type a word (or click a suggestion chip) that is a
  synonym, an opposite, or a same-family word of the current word. Every
  accepted link grows the chain and scores: 1 point per letter, +5 for
  same-family, +10 for a synonym, +15 for an opposite, plus a streak bonus
  of +1 per link in the streak (capped at +10).
- **Follow the contract.** Every 6 links the contract card changes:
  BEBAS (any link) → SEJENIS (same family) → SINONIM (synonyms) →
  LAWAN KATA (opposites) → back to BEBAS. A link whose relation matches
  the contract scores **double**. A link of any other relation still
  counts — the contract is a bonus to chase, never a wall.
- **Beat the clock.** You start with 75 seconds. A correct word buys +4
  seconds (never above 75), a wrong word costs −3 seconds and resets the
  streak, swapping the current word for a fresh one costs −2 seconds.
  Level up for +5 seconds. The chain ends when the clock hits zero.

## Controls

- **Type + Enter** to play a word; **click a suggestion chip** to play it.
- **↻ Kata baru** swaps the current word for a fresh one (−2 dtk) — a
  tactical change when a word's family is played out or its links pay
  too little.
- **Enter** starts the game from the title screen and restarts it from the
  game-over screen. Best score is kept in the browser (localStorage).

## Run it

```sh
node serve.ts
# open http://127.0.0.1:8080/
```

Or serve `game/` with any static server and open `game/index.html`.
Screenshots are staged scenes of the real game
(`?shot=start|play|end&seed=7`), played forward by a simple autopilot
that always takes the first suggestion chip.

---

<sub>Entered on [make.fun](https://make.fun/?ref=renprayoga&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
