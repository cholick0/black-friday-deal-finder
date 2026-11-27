# Bargain Beacon — Black Friday 2026 deal finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/cholick0/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/cholick0/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday deal finder for [make.fun](https://make.fun/bounty/black-friday-deal-finder-01): 27 real deals, each found and checked at its store on Friday 27 November 2026, with sale price, usual price, discount, store link, check time and source — plus an honest verdict on whether each one is really a deal.

## What it does

- **Search** across all 27 deals by product, store or category
- **Filter** by category, store, minimum discount and verdict
- **Sort** by biggest discount, biggest saving, price or name
- **Verdicts**: NEW LOW (lowest price ever tracked), STRONG DEAL (a genuinely large cut), ROUTINE SALE (a real discount, but small)
- **Deal pages** (`#/deal/<id>`) with the full check: when the price was read, where it was read, and why the verdict says what it says
- **Phone layout** that works at 390px wide

## How the deals were checked

Every price was read on 27 November 2026 from the named store's own Black Friday sale or from a deals roundup that names the store and quotes its price. The discount on each card is computed from the sale and usual prices, never typed by hand. Store links open the store's own search for the exact product, so the link always lands on the matching listing.

## Run it

```sh
node --version  # Node 22.18+
```

Serve `app/` with any static server (for example `node serve.ts` if present, or `python3 -m http.server` inside `app/`) and open `index.html`. No build step, no network requests — everything the site shows is a file under `app/`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).
