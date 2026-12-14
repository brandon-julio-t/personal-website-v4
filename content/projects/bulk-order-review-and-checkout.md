---
title: "Bulk order review and a new checkout"
period: "Nov 2023 to Jan 2024"
role: "Software Engineer at Farmio"
stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Prisma", "MUI"]
summary: "Staff review and confirm many orders in one table, and web and mobile share the same checkout rules."
cover: /work/bulk-order-review-and-checkout/cover.webp
coverAlt: "A table of customers and products in the portal, where staff type the quantity to fulfil for each order."
---

## The problem

Every order needed a person to open it, check the quantities, accept it and go back to the list. On a busy morning that meant the same few clicks, repeated for every customer.

It also hid the bigger question. Looking at one order at a time, nobody could see how many trays of eggs the whole day needed.

Checkout needed attention too. Drafts, repeat orders and delivery details each had gaps, and a mobile app was on its way.

## What I built

**Bulk review in three steps.** Staff tick the orders they want, adjust quantities in one table, then confirm everything together.

![Silent 20-second clip: nine orders are selected, one quantity is changed in a table, the totals are reviewed and all nine are confirmed.](/work/bulk-order-review-and-checkout/01-nine-orders-at-once.mp4 "Nine orders confirmed in one go. The original portal, sample data.")

**One checkout service.** Web and mobile send the same request, and the server does the rest.

## Key decisions

**Make it feel like a spreadsheet.** Everyone in an office can use a spreadsheet. Customers are rows, products are columns, and one click on a cell starts editing. The count above each product updates with every change, so stock and orders are checked on the same screen.

![A grid with customers as rows and products as columns. One quantity is being changed from 2 to 4.](/work/bulk-order-review-and-checkout/02-adjust-quantities.webp "Adjusting one customer's order, with product totals above. The original portal, sample data.")

**Show the packing totals before the final click.** The last step adds up each product across all selected orders. It's the number the warehouse needs, and the easiest place to spot a typing mistake.

**Trust the server with prices.** The new checkout looks up each customer's price itself, splits a basket by supplier, and creates the order together with its invoice. I covered the pricing, order and invoice steps with tests.

![Diagram: web and mobile checkout both call one checkout service, which creates the order and invoice.](/work/bulk-order-review-and-checkout/04-one-checkout.webp "One set of rules behind both checkouts.")

## Result

Accepting a day of orders went from one screen per order to three steps for all of them. The idea is still in the portal today: staff pick a delivery date, untick the exceptions and schedule the rest together.

![Today's portal with 7 of 9 orders selected for one delivery date and a button to schedule them.](/work/bulk-order-review-and-checkout/03-today.webp "The same idea in today's portal. Real screen, sample data.")

## Credit

I built the review flow and the checkout service. The design team drew the screens.
