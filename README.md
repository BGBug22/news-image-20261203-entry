# Thursday 3 December 2026 — The World in One Day

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/BGBug22/news-image-20261203-entry/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/BGBug22/news-image-20261203-entry/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Entry for make.fun [`news-image-20261203`](https://make.fun/c/news-image-20261203):
one 1024×1024 image summing up the world's news of Thursday 3 December 2026.

## The image

A newspaper front page: **40 dated stories from 10 regions and 14 fields**,
all reported on 3 December 2026 — the Kyiv mall strike, tankers hitting sea
mines in the Strait of Hormuz, Bitcoin's 12% plunge, Nepal declaring 3,915
flood missing dead, India's parliament vote, the Europa Clipper Earth flyby,
and 28 more, with a UTC timeline, a key-numbers row, region counts, a world
map with numbered pins, and a DATE CHECK box that names what was deliberately
left out (events of 1–2 December) and what had not happened yet.

Every story was checked against its source's publication date (Reuters, AP,
BBC, Al Jazeera, UN, NASA, USGS, Zacks and others); one-sided assertions are
labelled CLAIM.

## The program

`main.ts` (Node 22, standard library only) validates `entry.png` against the
gate limits (whole PNG/JPEG, ≤ 1 MiB, ≤ 1024×1024) and copies it to
`/output/entry.png`. No network, no writes outside the output directory, and
two runs write identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
