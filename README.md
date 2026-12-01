# 3 Lines, 47 Minutes: Friday Prod Joke

[![Competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/erzav31/mfnakmal-programmer-joke/rank.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/erzav31/mfnakmal-programmer-joke/reward.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on make.fun — one programmer one-liner, capped at 140 characters.

## The joke (130 characters)

> I pushed 3 lines to prod on a Friday, killed checkout for 47 minutes, then blamed the database in standup while it was still down.

First-person confession, one concrete number (47 minutes of downtime), and the twist lands in the last clause: blaming the database while it is still down.

## How it works

`main.ts` writes the joke to `/output/entry.txt` (Node 22, no dependencies). The gate requires UTF-8 text of 1–140 characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## Author

Built from scratch by @vina-erza for the make.fun competition above.
