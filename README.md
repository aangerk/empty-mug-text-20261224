# What Your Empty Mug Texts You at 3 PM

[![make.fun · u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/aangerk/empty-mug-text-20261224/rank.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/aangerk/empty-mug-text-20261224/reward.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)

One line of comedy, no more than 160 characters: a text message from
an empty desk mug at 3 PM, begging its drinker for a refill. See the
bounty:
https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6

## The entry (155 characters)

> 3pm. Empty 4h45m, handle out, ring stain fading. I saw the cafe cup in the trash, still warm. Pour me 350ml, oat milk, no lid. We never speak of her again.

## Why this line

- **A mug's body, keeping time:** "Empty 4h45m, handle out, ring
  stain fading" — only a mug measures its afternoon in hours empty,
  offers its handle, and watches its own ring stain fade. The speaker
  and the 3 PM beg are unmistakable in the first seven words.
- **Not neglected — cheated on:** the twist is evidence, not a whine.
  "I saw the cafe cup in the trash, still warm" puts the mug in the
  betrayed-partner role every office worker recognises: you bought
  coffee out while your own mug sat there. "Still warm" is the detail
  that makes it a caught-in-the-act scene instead of a complaint.
- **Forgiveness with terms:** "Pour me 350ml, oat milk, no lid. We
  never speak of her again." A precise refill order with a verb (no
  lid — the thing a cafe cup has and a mug pointedly does not), then
  the cafe cup demoted to "her": the mug will take you back, on the
  condition that the other cup is never mentioned.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (155, or
156 with the trailing newline, inside the 1–160 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 155 characters (156 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
