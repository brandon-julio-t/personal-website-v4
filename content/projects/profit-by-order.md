---
title: "What each order really earned"
period: "Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Every product on an order traces back to the stock it came from and the price we paid for it."
results:
  - "November orders with complete product costs rose from under 1% to 60%+"
  - "SGD 35K+ a year in modeled manual costing work, from 2,900+ fully costed orders a month"
cover: /work/profit-by-order/cover.webp
coverAlt: "An order's finance page with the sales value, cost and profit of each product."
---

## The problem

We buy the same eggs at different prices through the month. An order packed on Monday may use last week's cheaper stock, and Tuesday's may use a new, dearer delivery.

Ask what one order earned, and an average cost gives a tidy answer that belongs to no real order. The true answer depends on which stock went into the van.

## What I built

I connected three records that already existed: the order, the batch of stock it was packed from, and the purchase that brought the batch in. Each product on an order now shows what it sold for, what it cost and what it earned.

![Silent clip: an order, the batch of stock behind one of its products, the purchase behind that batch, then cost and profit for each product.](/work/profit-by-order/01-walkthrough.mp4 "Order, batch, purchase, profit. Real screens, sample data.")

## Key decisions

**Record the cost when the goods arrive.** Receiving a purchase now saves its price on the batch. Nobody fills in a separate form, so the cost is there before the first order uses it. I then filled in earlier batches from their purchase prices.

**Show coverage beside profit.** Each total says how many of its products have a known cost. A reader can see at once whether a margin rests on the full picture.

![An order total and its three products, each with sales, cost, profit and a label showing that the cost is known.](/work/profit-by-order/02-cost-and-profit-by-product.webp "Every line carries its own cost. Real screen, sample data.")

**Let the people who buy correct the cost.** My first design locked a cost once it was verified. Purchasing staff fix typos every week, so I opened it up. They edit the cost directly, with the purchase price and vendor invoice in view, and every change keeps its history. The page warns when a value looks unlikely and leaves the decision to them.

![A dialog to correct the cost of one batch, with the purchase order and vendor invoice prices above the field.](/work/profit-by-order/03-correct-a-batch-cost.webp "The evidence sits beside the field. Real screen, sample data.")

## Result

In November 2026, orders with complete product costs rose from under 1% to 60%+. Tracing those costs by hand, at 2 minutes an order, equals SGD 35K+ a year in modeled work. Finance can open an order and follow its profit back to a purchase.

This is one part of the [operations portal](/work/operations-portal), where the same order passes through sales, warehouse and finance.

## Credit

I built the trace, the cost records and the pages. Finance and operations colleagues explained how the stock really moves and checked the results.
