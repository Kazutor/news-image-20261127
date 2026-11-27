# THE WORLD TODAY — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/c/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Kazutor/news-image-20261127/rank.svg)](https://make.fun/c/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Kazutor/news-image-20261127/reward.svg)](https://make.fun/c/news-image-20261127)

Entry for the make.fun bounty [Sum up 27 November's world news in one image](https://make.fun/c/news-image-20261127).

## The image

A newspaper front page, **THE WORLD TODAY**, dated **FRIDAY 27 NOVEMBER 2026**,
summing up the day's world news in one picture.

![THE WORLD TODAY — Friday 27 November 2026](entry.png)

## Stories pictured

- **“Victory at hand” — Trump warns Iran.** Trump tells troops the US has
  “victory at hand” in the Iran war, warning it would “absolutely hit
  Pickaxe Mountain” if attacked again. He also says Putin “would like to make
  a deal” to end the Ukraine war.
- **Patriots delayed, lives lost.** Zelensky tells the BBC US Patriot delays
  are costing Ukrainian lives.
- **EU summit ends in deadlock.** No deal on the budget or a €45bn Ukraine loan.
- **Two Italians killed in Kuwait drone strike.** A drone strike kills two
  Italian technicians in Kuwait; the Jazan refinery in Saudi Arabia is also hit.
- **Coalition loses its majority.** Official results: New Zealand's National-led
  coalition falls one seat short of a parliamentary majority.
- **Storm cuts power to 724,000.** The Thanksgiving storm batters the eastern US:
  bridges shut, 56-mph gusts at LaGuardia.

The front page was duel-tested against two other layouts built the same morning
(a Kuwait-led banner broadsheet and an EU-led 2×2 grid). The Trump-led
broadsheet won: it leads with the day's most consequential and most
recognisable story, its targeted-mountain visual reads at a glance, every
story carries its own drawn visual, and it stays legible at ~300 px wide.
The Kuwait banner lost on its lead visual (mostly empty dark sky, and a less
consequential lead), and the EU grid lost on a flag-only lead visual that
reads as a Europe story rather than the day's biggest news. All three
candidates and the renderer are kept in `candidates/` (`render.py` draws the
pages with PIL; `a.png` is the winner, `b.png` and `c.png` the losers).

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), creating the directory
if needed. It takes no input and writes the same bytes on every run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic: two runs write byte-identical files (same sha256), and the
image is 1024×1024 at 147,141 bytes, under the 1 MiB cap.

## Sources

- Global Journal / ANI, 27 November 2026 — Trump says the US has “victory at
  hand” in the Iran war and offers Tehran a chance for a deal; Trump says
  Putin “would like to make a deal” to end the Russia-Ukraine war.
- News Media House / CH News, 27 November 2026 — Trump says Pickaxe Mountain
  would be a target if the US strikes Iran again; Trump tells troops on
  Thanksgiving that “victory is at hand”.
- The Daily Brief (Instagram), 27 November 2026 — drone strike in Kuwait kills
  two Italian Rheinmetall technicians (blamed on Iran); Houthi projectile hits
  Saudi Aramco's Jazan refinery, killing a Nepali worker; EU summit ends early
  with no agreement on the 2028–2034 budget or a €45bn Ukraine loan; De Cos
  put forward to lead the ECB; Zelensky tells the BBC US focus on the Middle
  East is delaying Patriot missiles for Kyiv; New Zealand's National-led
  coalition loses its parliamentary majority by one seat after special votes.
- Global Journal, 27 November 2026 — Thanksgiving storm batters the eastern US,
  leaves over 724,000 without power, shuts major bridges; 56-mph gusts at
  LaGuardia (Global Pulse, 27 November 2026).
