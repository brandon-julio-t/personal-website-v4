---
title: "The portal that runs a food supplier's day"
period: "Aug 2023 to present"
role: "Software Engineer, then Senior Software Engineer, now Staff Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui", "Effect", "PostgreSQL", "Drizzle"]
summary: "One web portal where sales, pricing, purchasing, warehouse and finance teams work from the same records."
results:
  - "The platform serves 1,800+ customer accounts and 2,200+ stores"
  - "Orders with complete product costs rose from under 1% to 60%+ of a month's orders: SGD 35K+ a year in modeled manual costing work"
  - "With colleagues, cut the logistics team's daily packing preparation from 30-40 minutes to 5: SGD 4K+ a year in modeled time"
order: 6
cover: /work/operations-portal/close-up.webp
coverAlt: "An order in the portal, with its products, prices, quantities and total."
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

![Silent 26-second screen recording. An order is opened from the list, then its stock by batch, then its cost and gross profit for each product.](/work/operations-portal/01-one-order.mp4#demo "One order: what was sold, which stock it uses and what it earned.")

![Three products compared. Brown eggs show 120 ordered, 110 received and 120 billed, marked for review. The other two match.](/work/operations-portal/04-ordered-received-billed.webp#demo "The portal flags a vendor bill for more than arrived.")

## Key decisions and trade-offs

**Keep one price rule for everyone.** The portal, the sales workspace and the AI that takes orders all ask the same pricing code. Moving to it meant replacing the old price table while the business was running. I removed the old table only after a check showed that every existing price had a replacement.

![Price tiers for a tray of eggs. The price drops at 20, 60 and 150 trays, and a floor price is shown beside each tier.](/work/operations-portal/03-quantity-prices.webp#demo "Prices step down with quantity and stay above a floor.")

**Show a shortage instead of hiding it.** When the chosen warehouse runs out, the system could quietly take stock from another site. I left the shortage visible for a person to decide, because a silent swap creates a delivery nobody planned. Staff can trust the numbers.

**Say when a figure is incomplete.** Profit by order is only as good as the cost records behind it. The portal warns when costs are missing, so nobody mistakes a partial figure for the full picture.

**Build our own component library.** In 2024 I started a shared set of React components on top of shadcn/ui and Tailwind. Moving an existing product to it took more than a year alongside feature work. Within 14 months, two-thirds of portal screens used it.

![Buttons, badges, a table, date picker, dialog and other controls in light and dark themes.](/work/operations-portal/06-component-library.webp#demo "The shared component library in both themes.")

**Fill it in for them.** Receiving stock happens at the busiest moment of the day, so the system fills in the product's date from its last order, and staff change it only when needed.

## Results

- The platform serves 1,800+ customer accounts and 2,200+ stores across Singapore and Hong Kong. I lead its architecture and the decisions behind it across 10 areas: SGD 35K+ in modeled annual architecture capacity, from 190 cross-team decisions a year.
- For a recent month, orders with complete product costs rose from under 1% to 60%+. That equals SGD 35K+ a year in modeled manual costing work, at 2 minutes an order.
- Automated packing notes cut the logistics team's daily preparation from 30-40 minutes to 5: SGD 4K+ a year in modeled time.

## What I'd do next

I'd watch a full shift in the warehouse and a full day in sales before adding any features. Then I'd measure a few everyday tasks, such as receiving a delivery, and remove steps from the slowest one.

## Credit

Many people built this portal. In its first year, colleagues wrote much of the code. Other engineers wrote much of the first purchasing module and the first packing note. A product colleague researched the logistics workflow and helped the team adopt it. Sales, warehouse, purchasing and finance staff shaped every part by telling us what slowed them down.
