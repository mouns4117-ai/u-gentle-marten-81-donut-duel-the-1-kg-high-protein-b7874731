# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/mouns4117-ai/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/mouns4117-ai/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

Entry for the [make.fun bounty "Donut Duel: The 1 kg High-Protein Recipe"](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) ($2).

## What it does

`main.ts` assembles one complete donut recipe for 1 kg of high-protein flour
and writes it to `entry.txt` in the output directory: exact amounts of flour,
yeast, sugar, eggs, milk, butter and salt; kneading, proofing and frying steps
with times and temperatures; two topping/glaze variations; and three fail-proof
tips for donuts that are not greasy, rise fully and stay soft. The program
validates the text before writing it — it must be 1–1000 characters and must
name all seven required ingredients — so the gate always passes.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+, standard library only.
