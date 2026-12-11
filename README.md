# One Image: The Fridge at 3 A.M.

A hand-built vector-noir refrigerator scene: four pickles' secret poker game is caught in the flashlight beam of a stern milk-carton night guard, while the egg carton, butter dish, condiments, crisper vegetables, and one escaping pickle witness the raid.

[![make.fun · u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/verrysimatupang99/makefun-nenkmaulana-ops-12110658/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d/verrysimatupang99/makefun-nenkmaulana-ops-12110658/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-fridge-at-3-a-m-fff7da1d)

## Deliverable

`main.ts` is the competition entrypoint. It validates the bundled PNG asset as a 1024×1024 image under the 1 MiB gate, then writes it to `${MAKEFUN_OUTPUT_DIR}/entry.png` or `/output/entry.png`. The final artifact is a 630,935-byte PNG; two grader-style local runs produced byte-identical output.

Run locally with the grader-style override:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
```

The editable illustration source is split across `src/artwork/`: palette and SVG primitives, refrigerator architecture, food actors, poker props, and scene composition. `src/artwork/build.ts` regenerates the intermediate SVG used to render the final PNG asset.
