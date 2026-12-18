# Miles Ahead

A static copy of the Miles Ahead page, ready for Netlify. No build step.

## Files

- `index.html`: the page itself (layout, text and logic).
- `data/offers.js`: everything that changes when offers change. The page loads it first.
  - Promotions: `PR`, `YE`, `CX`, `YE_SRC`, `LOCAL`, `MERCH`
  - Conversion fees: `FEE`
  - Credit cards: `CARDS`, `CARDS_ASOF`, `CSRC`, `BANKS2`, `EEA`
  - Cards where you choose a bonus category (HSBC Red Hot Rewards, WeWa): `CHOICE`. A card names its set with `ch`; an offer with `pk` counts only while that option is chosen, one with `pkn` only while it isn't, and `pool` marks a limit shared across a customer's cards.
  - Cash on top of award flights: `HKFEE`, `FEE_ASOF`, `CXFUEL`, `UOFUEL`, `UOFUEL_X`
  - Cathay's award alert list: `ALERT0`
  - Airport lounge access by card: `LOUNGE`, `LOUNGE_ASOF`
  - Citi Global Wallet promotion phases: `CITIGW`
  - What other airlines' miles count as next to an Asia Mile on the cards page: `MILEPROG`, `MILEPROG_ASOF` (a card that earns them has `pg` set to the programme)
- `data/seats.json`: seat counts from the weekly seat check (empty for now).
- `map/*.json`: country outlines for the shop map.

An update to offers, cards, fees or the alert list only changes `data/offers.js`.
Each block keeps the same name and shape it had inside the Claude page.

## Put it on Netlify

1. Make a GitHub repository (for example `miles-ahead`) and add these files at its top level.
2. In Netlify choose **Add new site**, then **Import an existing project**, then GitHub, and pick the repository.
3. Leave the build command empty and the publish directory as the top level, then deploy.

After that, every change pushed to GitHub is published automatically.

## Differences from the Claude version

- Points and ticked cards are saved in each visitor's browser, not in a Claude account.
- Watched trips are kept in each visitor's browser too.
- The award alert list comes from `data/offers.js`.
- The weekly seat check isn't running for this site yet. `data/seats.json` stays empty until it does, and the page simply shows no seat counts.
