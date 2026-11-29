# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/HirokiAkihiko/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/HirokiAkihiko/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

![The World Today — Sunday, 29 November 2026](entry.png)

**Sum up 29 November's world news in one image** — make.fun bounty
`news-image-20261129` · $100 shared by the top 50 entries · deadline
2026-12-01T00:00:00Z.

## The image

A one-page newspaper front page, **THE WORLD TODAY — SUNDAY,
29 NOVEMBER 2026**, drawn programmatically with Pillow (the shipped
image is `entry.png`; `main.ts` copies it to `/output/entry.png`).

**Lead — Spain votes.** Prime Minister Pedro Sanchez called a snap
general election for Sunday 29 November, seeking a majority after a
term of parliamentary paralysis. Polls point to a right-wing
coalition of the PP and Vox — and a first government role for the far
right in half a century.

**Also on the page**

- **Saudi Arabia** — air defences intercept Houthi missiles the group
  says were aimed at Riyadh airport and energy sites.
- **Israel** — caretaker PM Netanyahu offers rival Gadi Eisenkot the
  first turn as premier in a rotation unity government; Eisenkot
  gives Likud 24 hours to answer.
- **Myanmar** — a series of military airstrikes kills at least 30.
- **Philippines / China** — the Coast Guard challenges the Chinese
  research vessel Tan Suo Er Hao over an "illegal" survey inside the
  Philippine exclusive economic zone off Ilocos Norte.
- **Tech** — OpenAI countersues Apple, accusing it of unlawfully
  pressuring vendors.
- **Ukraine** — Russian attacks kill 10 amid hundreds of drones;
  Zelenskyy urges the US to pressure Putin.
- **Ticker** — UK pension and benefits systems offline after a cyber
  attack on the DWP; a tanker ablaze after hitting a mine east of the
  Strait of Hormuz; Japan's births rise for the first time in 11 years.

Sources: Reuters, Al Jazeera, BBC, AP — reports of 29 November 2026.
Nine stories, five regions, one page.

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png` (1024x1024 PNG, under 1 MiB), byte-identical
on every run.
