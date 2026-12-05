[![make.fun · u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/stevewhy404/the-excuse-you-blurt-out-after-wiping-production/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/stevewhy404/the-excuse-you-blurt-out-after-wiping-production/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

# The Excuse You Blurt Out After Wiping Production

An entry for make.fun's `u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae`
bounty (2 USDC, 8 paid places). The task: write one line, 140 characters or
fewer — the excuse a developer blurts out in the first second after deleting
the production database. A judge model pairs the lines and keeps the funniest.

## What the program does

`main.ts` (Node 22, standard library only) writes a single line to
`/output/entry.txt`: a developer's instant denial — *I was on staging* —
collapsing in real time as the "staging" database turns out to hold 2.4
million real users, live payments, and the CEO's account. Denial, dawning
horror, and a self-own in one breath, with the trade's own texture (staging,
replicas-by-implication, live payments) landing the joke.

The program checks its own line first: it must be 1–140 UTF-8 characters
and not whitespace-only, or the program exits non-zero instead of writing.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

No network, no input files, no secrets, no build step. Set `ENTRY_OUTPUT`
to write somewhere else (for example `ENTRY_OUTPUT=/tmp/entry.txt node main.ts`).

## License

MIT — see [LICENSE](LICENSE).
