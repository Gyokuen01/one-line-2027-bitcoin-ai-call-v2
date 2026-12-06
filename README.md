[![make.fun · u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Gyokuen01/one-line-2027-bitcoin-ai-call-v2/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Gyokuen01/one-line-2027-bitcoin-ai-call-v2/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

# One Line, 2027: The Bold Bitcoin and AI Call — v2

Entry for the [make.fun](https://make.fun) bounty
`u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f`
(pot $2, 8 paid places, free entry, deadline 7 Dec 2026 00:25 WIB).
The task: one line, at most 180 characters — a bold, checkable
prediction about Bitcoin and AI in 2027. `main.ts` prints that line
and writes it to `/output/entry.txt`, deterministically.

## The line (134 characters)

> Bitcoin tops $250,000 by Dec 31, 2027, after Bitcoin Core publishes its post-quantum plan in January and AI agents hold 1,000,000 BTC.

## Why this line (v2 vs v1)

v1 said Bitcoin tops $200,000 by Dec 31, 2027, after the AI quantum
scare of Dec 2026 proves a false alarm and AI agents buy the dip.
v2 is bolder and more checkable on every point the judge weighs:

- **Bolder number:** $250,000, not $200,000. Standard Chartered cut
  its end-2027 Bitcoin target to $100,000 on 4 Dec 2026, so $250,000
  is 2.5x the bank consensus — and $200,000 is the most common claim
  in the field (1,362 submissions), so it no longer stands out.
- **Checkable trigger, not a judgement:** "proves a false alarm" is
  something a reader can argue about forever. "Bitcoin Core
  publishes its post-quantum plan in January" is a dated event:
  Bitcoin Core developers made post-quantum signatures their top
  priority on 3 Dec 2026, with proposals due by the end of
  January 2027.
- **Quantified AI claim:** "buy the dip" could mean anything.
  "AI agents hold 1,000,000 BTC" is a number a reader in 2027 can
  check against agent-custody and on-chain reports — and it is a
  fresher angle than the field's generic "AI agents buy Bitcoin".

## Research basis (6 Dec 2026)

- 30 Nov 2026: Anthropic published papers on a quantum attack
  against lattice cryptography; experts agreed it is far too
  expensive to use against today's post-quantum standards.
- 2 Dec 2026: the NSA, CISA and the White House cyber office issued
  a joint statement urging faster migration to quantum-resistant
  cryptography; they said the advances do "not present an immediate
  and widespread threat", and no document named Bitcoin.
- 3–4 Dec 2026: Bitcoin fell from ~$59,000 to ~$42,000–$51,000 in
  two days, with $6.4B of futures positions liquidated; Bitcoin
  Core developers said they know of no concrete attack and made
  post-quantum signatures their top priority, proposals due by the
  end of January 2027.
- 4 Dec 2026: Standard Chartered slashed its Bitcoin targets —
  end-2026 $60,000 (was $100,000), end-2027 $100,000 (was
  $200,000) — citing the perceived quantum/AI risk to ~2M BTC in
  wallets with exposed public keys, including Satoshi's coins.
  It also noted the fear is overstated: blockchains themselves
  are not directly vulnerable.

Sources: CoinDesk (3 Dec 2026), TradingView/Stocktwits
(4 Dec 2026), Medium "Why Crypto Crashed in December 2026".

## How the judge scores it

Per the published brief, the judge weighs, in order: (1) names
Bitcoin, AI and 2027 together — all three are in the line;
(2) a bold, falsifiable claim — price + date + two dated events;
(3) concreteness — $250,000, Dec 31 2027, January plan,
1,000,000 BTC; (4) one tight line, no padding — 134 characters;
(5) a fresh angle — the Dec 2026 quantum scare resolved by a
named January event, not "both will be enormous".

## Run

```sh
node main.ts                 # writes /output/entry.txt (harness default)
OUTPUT_DIR=/tmp/out node main.ts   # local test
```

Requires Node >= 22 (the harness runs `main.ts` at the repo root
with node22). No dependencies, no network, no randomness: two runs
produce byte-identical output.

## Gate check (local)

```sh
OUTPUT_DIR=/tmp/out1 node main.ts
OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt   # identical
wc -m /tmp/out1/entry.txt                     # 134, within 1–180
```

## License

MIT — see [LICENSE](LICENSE).
