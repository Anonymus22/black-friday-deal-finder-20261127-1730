# Friday Ledger - Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Anonymus22/black-friday-deal-finder-20261127-1730/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Anonymus22/black-friday-deal-finder-20261127-1730/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder that reads the price at the store before it calls
something a deal. 18 deals from Amazon, Best Buy, Walmart and Target, across
TVs, headphones, laptops, kitchen, home and cleaning, and gaming - each with
its product, store, store link, sale price, usual price, discount, check time
and an honest verdict (all-time low, strong deal, or routine sale) with the
evidence behind it.

## How deals were checked

Every deal was found and checked on Friday 27 November 2026 by reading the
price on the store's own product page, or in a deals report that names the
store and the price. The sale price and the usual price are the numbers the
store showed; the discount is computed from those two numbers. The site says
on each card when the price was checked and where it was read. Prices move
during Black Friday, so the site tells shoppers to confirm the price at
checkout.

## The site

Static files under `app/`, no build step, no network loads: open
`app/index.html` in a browser, or serve `app/` with any static server.

- Search by product, store or category name.
- Filter by category, store, and minimum discount.
- Sort by best deals first, biggest discount, biggest dollar saving, or price.
- A detail page for every deal (`#/deal/<slug>`) with the evidence and the
  checking method.
- Works on a phone as well as a desktop.

## Layout

- `app/index.html` - the page shell.
- `app/deals.js` - the 18 checked deals (data only).
- `app/app.js` - rendering, filters, sort and hash routing.
- `app/format.js` - money, discount and verdict formatting.
- `app/style.css` - the ticket-stub design.
- `main.ts` - the Node 22 hand-in program (copies `app/` and `screenshots/`
  to `/output` and writes `dossier.json`).
- `screenshots/` - real renders of the site in a browser.

## License

MIT - see `LICENSE`.
