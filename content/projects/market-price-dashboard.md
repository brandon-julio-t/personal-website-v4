---
title: "Market prices beside our own, on one screen"
period: "Oct 2026"
role: "Staff Software Engineer at Farmio"
stack: ["Metabase", "SQL", "Amazon Redshift"]
summary: "A dashboard that puts a year of public shelf prices beside our own, so pricing talks start from the same facts."
results:
  - "Compared 55K+ order lines with public price history in the first version"
cover: /work/market-price-dashboard/cover.webp
coverAlt: "A Metabase dashboard with our price, the middle public price, the source date and a price history chart."
---

## The problem

Food prices move every week. When a salesperson hears "your eggs are expensive", the useful question is: compared with what, and since when?

Public shops publish their prices, and we had our own sales history. They lived in different places, in different units, with no shared timeline. Each pricing discussion began with someone searching for numbers.

## What I built

I led and built a dashboard in two days, 14 and 15 October 2026.

- **One chart per product.** Our price and the public ones share a timeline, so a gap that is growing stands out from one that has always been there.
- **Search and time groups.** People pick a product, then read it by the period that suits the question.
- **Source dates on screen.** Each comparison shows the date its public price was collected.
- **A growing history.** Each refresh adds new prices and keeps the old ones.

![Silent clip of a price dashboard. The chart for fresh eggs is outlined, the product changes to sunflower oil, and the source date is outlined.](/work/market-price-dashboard/01-compare-a-product.mp4 "Switch the product and the whole page follows. Real Metabase screens, sample data.")

## Key decisions

**Show history as well as today.** A single price starts an argument. A year of prices shows whether the market moved, whether we moved, or whether both did.

**Put the date beside the number.** An old public price can look like a bargain or a threat. With the date in view, people judge how fresh a comparison is before they use it.

**Use the tool the team already opens.** Farmio's reports already lived in Metabase. Building there meant the same login, the same filters and nothing new to learn. It also left my time for the difficult part, which was matching products and units so that each line compares like with like.

![The dashboard for fresh eggs: our price SGD 7.96, middle public price SGD 9.49, source date 14 Dec 2026, and four price lines over a year.](/work/market-price-dashboard/02-price-history.webp "One product, four price lines, one timeline. Real Metabase screen, sample data.")

## Result

The first version compared 55K+ order lines with public price history. A pricing discussion can now open on one chart, with the source and date in front of everyone.

## Credit

I designed the comparison, wrote the queries and built the dashboard. Business colleagues asked the pricing questions it answers.
