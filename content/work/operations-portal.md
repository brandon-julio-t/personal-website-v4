---
title: "The portal that runs a food supplier's day"
period: "Aug 2023 to present"
role: "Software Engineer, then Senior Software Engineer, now Technical Lead at Farmio"
stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui", "Effect", "PostgreSQL", "Drizzle"]
summary: "One web portal where sales, pricing, purchasing, warehouse and finance teams work from the same records."
results:
  - "The platform serves 1,800+ customer accounts and 2,200+ stores"
  - "Orders with complete product costs rose from under 1% to 60%+ of a month's orders"
  - "With colleagues, cut the logistics team's daily packing preparation from 30 to 40 minutes to about 5, by their own account"
order: 6
cover: /work/operations-portal/cover.webp
coverAlt: "The portal comparing ordered, received and billed quantities, with the sales workspace on a phone in front."
---

## The problem

A food supplier's day passes through many hands. Sales agrees a price. Purchasing buys the stock. The warehouse receives it and packs it. A driver delivers it, and finance collects the money.

When each team keeps its own spreadsheet, the gaps between them cost money. A salesperson promises an old price. The vendor bills for more than arrived. Nobody can say whether an order made a profit.

## What I built

I made the first commits to Farmio's supplier portal in August 2023 and have worked on it since. The clearest way to explain it is to follow a single order.

- **Sales.** A salesperson opens their own workspace and sees their customers, with recent orders, prices and unpaid invoices in one place.
- **Pricing.** Prices step down with quantity. Templates apply to many customers at once, and a minimum price guards against selling too low.
- **Purchasing.** A buyer raises a purchase order, gets approval and records what arrived, even in several deliveries. The portal then compares what was ordered, received and billed. AI reads the vendor's files, so nobody retypes them.
- **Warehouse.** Staff pack from specific batches, move stock between sites and record spoiled goods with a photo. Mistakes can be reversed without losing the history.
- **Profit.** Each order traces back to the purchase that supplied it, so its cost is based on what was paid for the stock.

![Silent 30-second clip through six portal screens: the customer's account, quantity prices, an order, a purchase comparison, the batch that was packed, and the order's profit.](/work/operations-portal/01-one-order.mp4 "One order seen by sales, pricing, purchasing, warehouse and finance. Real screens, sample data.")

![Three products compared. Brown eggs show 120 ordered, 110 received and 120 billed, marked for review. The other two match.](/work/operations-portal/04-ordered-received-billed.webp "The portal flags a vendor bill for more than arrived. Real screen, sample data.")

## Key decisions and trade-offs

**Keep one price rule for everyone.** The portal, the sales workspace and the AI that takes orders all ask the same pricing code. Moving to it meant replacing the old price table while the business was running. I removed the old table only after a check showed that every existing price had a replacement.

![Price tiers for a tray of eggs. The price drops at 20, 60 and 150 trays, and a floor price is shown beside each tier.](/work/operations-portal/03-quantity-prices.webp "Prices step down with quantity and stay above a floor. Real screen, sample data.")

**Show a shortage instead of hiding it.** When the chosen warehouse runs out, the system could quietly take stock from another site. I left the shortage visible for a person to decide, because a silent swap creates a delivery nobody planned. It asks more of staff, and they can trust the numbers.

**Say when a figure is incomplete.** Profit by order is only as good as the cost records behind it. The portal warns when costs are missing, so nobody mistakes a partial figure for the full picture.

**Build our own component library.** In 2024 I started a shared set of React components on top of shadcn/ui and Tailwind. Moving an existing product to it took more than a year alongside feature work. Within 14 months, two-thirds of portal screens used it.

![Buttons, badges, a table, date picker, dialog and other controls in light and dark themes.](/work/operations-portal/06-component-library.webp "The shared component library in both themes. Real components, sample content.")

**Undo a bad idea quickly.** In December 2026 I made one extra date mandatory when receiving stock. It slowed people down at a busy moment, and I had misunderstood what the date meant to them. We removed it the same day. The system now fills in a date from the last order of that product, and staff can change it.

## Results

- The platform serves 1,800+ customer accounts and 2,200+ stores across Singapore and Hong Kong.
- For a recent month, orders with complete product costs rose from under 1% to 60%+. These costs come from purchase prices and aren't audited.
- Automated packing notes cut the logistics team's daily preparation from 30 to 40 minutes to about 5. This is the team's own estimate.

I don't have before-and-after measurements for the sales, pricing or purchasing tools, so I describe them here as work delivered.

## What I'd do next

I'd watch a full shift in the warehouse and a full day in sales before adding any features. Then I'd measure a few everyday tasks, such as receiving a delivery, and remove steps from the slowest one.

## Credit

Many people built this portal. In its first year, colleagues wrote about half of the code. Other engineers wrote much of the first purchasing module and the first packing note. A product colleague researched the logistics workflow and helped the team adopt it. Sales, warehouse, purchasing and finance staff shaped every part by telling us what slowed them down.
