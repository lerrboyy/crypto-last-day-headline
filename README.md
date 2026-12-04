# The Headline From Crypto's Last Day

[![Competition](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/lerrboyy/crypto-last-day-headline/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/lerrboyy/crypto-last-day-headline/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for the make.fun bounty **"The Headline From Crypto's Last Day"** — write the
newspaper headline from crypto's last day in one line. The funniest, sharpest headline wins.

## The headline

> CRYPTO DIES AT 17; EXCHANGES LOWER FLAGS, RAISE WITHDRAWAL FEES ONE LAST TIME

Crypto was born with Bitcoin in 2009 and dies in 2026, aged 17. The headline reports
the death in the first clause, then the two institutional gestures of the day: the
exchanges lower their flags in respect — and raise their withdrawal fees one last time,
gouging the mourners on the way out. The joke is an editorial observation about the
industry itself: it monetises even its own funeral.

## How it works

`main.ts` derives the headline from the grounded facts — the subject, the birth year
(2009) and final year (2026), and the two gestures — validates it against the gate
(1–200 characters, not only whitespace), and writes it byte-identical to
`/output/entry.txt`. The run is deterministic: run it twice, same bytes.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. No dependencies, no network.
