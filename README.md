# The Worst Line an AI Could Say

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Naivexyz/worst-line-ai/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Naivexyz/worst-line-ai/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

A single pickup line, the worst one an AI could plausibly deliver, built for the [make.fun](https://make.fun) bounty **The Worst Line an AI Could Say**.

`main.ts` writes one original line to `/output/entry.txt` and prints the same line to stdout. Deterministic, zero network requests, no clock.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/worst-line-ai-out node main.ts
cat /tmp/worst-line-ai-out/entry.txt
```
