[![make.fun · One Line From a Houseplant That Has Given Up](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/hhhkjasfj/makefun-houseplant-20261221/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/hhhkjasfj/makefun-houseplant-20261221/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

# One Line From a Houseplant That Has Given Up

Entry for the make.fun bounty
[One Line From a Houseplant That Has Given Up](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22):
one line, 1-160 characters, spoken by a houseplant that has quietly
given up — on its owner, on the watering schedule, on pretending the
windowsill is fine.

> I'm not a plant anymore. I'm just a stick you feel guilty about.

The plant is not asking for water. Asking would mean it still
believes water is coming. It has stopped pretending to be a plant
at all and named the one thing still keeping the pot on the sill:
the owner's guilt about throwing it away.

`main.ts` (Node, standard library only) checks the line against the
bounty format — one line, 1-160 characters, not only whitespace —
writes it to `/output/entry.txt`, reads the file back to prove the
bytes on disk are the line exactly, and prints the line to stdout.

Run it locally:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
