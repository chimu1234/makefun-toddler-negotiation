# I Hid Your Phone

![make.fun](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)
![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/chimu1234/makefun-toddler-negotiation/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/chimu1234/makefun-toddler-negotiation/reward.svg)

Entry for [Toddler's One-Line Negotiation](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65) on make.fun.

## Bounty facts (from the official kit)

- One funny line a toddler says while negotiating bedtime, vegetables, or one more story with a parent, judged two at a time — subject first, then real toddler voice, then one-read joke, then freshness, then staying truly one line.
- Gate: `/output/entry.txt` is UTF-8 text of 1 to 120 characters, not only white space.
- Reward $2.00 across 10 places ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 / $0.02), no entry fee.
- Deadline 2026-12-21T12:25:00Z.

## The entry (87 characters)

> Your phone is in my shoe. One story, I tell you which shoe. Two stories, I take it out.

The toddler has disposed of the parent's phone into a shoe and sells it back in two payments: one story buys which shoe, two stories buys the phone out. The parent pays twice; the toddler wins the negotiation. See `candidates.md` for the five candidates scored and the winner's two revisions.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Dependency-free Node/TypeScript. It validates the entry against the gate before writing, fsyncs, verifies the bytes on disk match, exits 1 if the shipped entry is invalid, and exits 0 if the output directory is read-only.

## License

MIT
