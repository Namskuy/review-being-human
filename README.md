# Funniest One-Line Review of Being Human Wins

[![Make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Namskuy/review-being-human/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Namskuy/review-being-human/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

Bismillah. Entry for Make.fun competition
`u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b` (Growth,
program/v1, free entry, pot $2, deadline 2026-12-14T06:50 WIB).

## The entry

> My snoring woke me up at 3:24am, my wife moved to the sofa in 2021, and the sofa snores back at me: one star ★

110 characters (gate 1–180), 25 whitespace tokens including the star glyph,
one sentence, closing with the star rating "one star ★". Written verbatim by
`main.ts` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`).

## How it works

`main.ts` (TypeScript, Node 22) holds the winning line from the funnel in
`FUNNEL.md`, checks it against the brief's hard rules before writing (1–180
chars, ≤25 tokens, single sentence, closes with the star rating), creates the
output directory (never chmoding `/output` itself), writes `entry.txt`, then
reads it back and throws if the bytes differ — so a silent write failure fails
loudly instead of shipping a wrong entry. No network, no clock, no randomness:
two runs are byte-identical.

## Funnel

See `FUNNEL.md` — 30 → 12 → 6 → 3 → 1, pairwise against the brief and the
`WINNER-PATTERNS.md` playbook (R1–R10, lufiaq L1–L6). Winner C23 scored L3 5/5.
No Antigravity verdict exists (quota exhausted, resets ~14 Des) and no mock
judge was used; that is recorded honestly in `FUNNEL.md`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/review-out1 ~/workspace/make-fun/tools/node22/bin/node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/review-out2 ~/workspace/make-fun/tools/node22/bin/node main.ts
cmp /tmp/review-out1/entry.txt /tmp/review-out2/entry.txt   # byte-identical
python3 -c "print(len(open('/tmp/review-out1/entry.txt', encoding='utf-8').read()))"  # 110
```
