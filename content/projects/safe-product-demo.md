---
title: "A full product demo with an invented business inside"
period: "Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["Next.js", "PostgreSQL", "AWS", "OpenTofu"]
summary: "A separate copy of the portal, filled with invented data, so people can explore the real product freely."
results:
  - "All 139 database tables matched after the move to a managed database"
cover: /work/safe-product-demo/cover.webp
coverAlt: "Orders and batch stock screens from the demo portal, filled with invented restaurants and products."
---

## The problem

The best way to understand a business system is to use it. Ours is full of real customers, prices and balances, so we couldn't hand someone a login.

Screenshots and slides were the usual way around that. They answer the questions we expected, and the person watching never gets to click on the thing they care about.

## What I built

I built a separate demo of the supplier portal in five days, from 23 to 27 November 2026.

- **The real product.** It runs the same portal code that staff use every day.
- **A believable business.** Invented restaurants, orders, stock, purchases and invoices fill the screens, so a page looks the way it does on a working day.
- **Its own everything.** The demo has its own server, database and file storage.
- **Automatic updates.** When the portal changes, the demo is rebuilt and checked, and the previous version comes back if the new one fails its check.

![Silent clip through five portal screens: orders, one order, products, batch stock and purchase orders.](/work/safe-product-demo/01-tour.mp4 "A working day at a company that doesn't exist. Real screens, sample data.")

## Key decisions

**Separate it completely.** A demo account inside the live system would be one wrong setting away from showing a real customer. A separate system has no real customer to show.

![Diagram: one set of portal code feeds a live portal and a demo portal, each with its own server, database and files.](/work/safe-product-demo/04-separate-system.webp "Same portal, separate everything else.")

**Fill it with connected data.** An order needs a customer, products, stock and a price. The sample data joins up, so a visitor can open an order, follow it to a batch and arrive at the purchase that supplied it.

![A list of orders from invented restaurants with delivery dates, amounts and status.](/work/safe-product-demo/02-orders.webp "Invented restaurants, real screens.")

**Keep it current.** A demo that falls behind starts to mislead. Updates arrive on their own, so people see this week's product.

![Batch stock with batch codes, expiry dates, quantities and unit costs for five products.](/work/safe-product-demo/03-batch-stock.webp "Stock down to the batch and its cost. Real screen, sample data.")

## Result

People can click through the whole portal, change an order and make mistakes without touching a real business. When I moved the demo to a managed database, with daily backups, all 139 tables matched the original.

## Credit

I built the demo system, its data and its update process.
