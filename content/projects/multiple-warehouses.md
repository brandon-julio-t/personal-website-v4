---
title: "One stock system, many warehouses"
period: "Aug to Sep 2024"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "shadcn/ui"]
summary: "Connected stock, purchases and delivery routes to the right warehouse, with one view per site or all sites together."
cover: /work/multiple-warehouses/cover.webp
coverAlt: "Stock filtered to one warehouse, Northside Cold Store, with its eggs, butter and milk."
---

## The problem

Farmio's system was built when the business had one warehouse. Every purchase, every delivery and every tray of eggs was assumed to be in the same building.

A second site breaks that assumption everywhere at once: in purchasing, in deliveries, in stock counts and in the route a driver follows. "We have 900 trays" is only useful when you know which door to send the driver to.

## What I built

I added warehouses to the portal in eight steps, connecting one part of the business at a time.

- **Warehouses.** Staff add and edit sites with their own address.
- **Delivery routes.** Each route belongs to a warehouse.
- **Purchases.** New stock is received into a chosen site.
- **Deliveries.** Each order leaves from the right place.
- **Stock.** One view shows every site together, and a filter narrows it to one.

![Silent clip: stock across all sites is filtered to Northside Cold Store with 360 trays of eggs, a transfer of 80 trays is confirmed, and the same page then shows 440 trays.](/work/multiple-warehouses/01-move-stock.mp4 "Moving 80 trays from one site to another, in today's portal. Real screens, sample data.")

## Key decisions

**Go one area at a time.** Routes came first, then purchases, then deliveries, then stock. Each step worked on its own, and the combined view came last, once every record knew its warehouse.

**Connect the warehouse to each record.** The warehouse is stored on the route, the purchase and the delivery itself. Any report can then answer "where?" without guessing from an address.

**Show everything first, then one site.** Managers think about the whole business, and warehouse staff think about their own building. The page opens with all sites, and one choice switches it to a single one.

![The warehouse filter open on the stock page, listing three sites above the combined stock.](/work/multiple-warehouses/02-all-sites.webp "All sites together, or one at a time. Real screen, sample data.")

**Replace spoiled-stock entries with stock adjustments.** Staff correct a count for many reasons, and spoilage is one of them. I replaced the separate spoilage form with a single way to adjust stock at a site.

![A stock transfer from Dock 2 Warehouse to Northside Cold Store, asking for confirmation before 80 trays move.](/work/multiple-warehouses/03-confirm-transfer.webp "Stock leaves one site and arrives at the other in one step. Real screen, sample data.")

## Result

The portal went from one assumed building to any number of sites. Purchasing, deliveries and stock transfers all rely on these warehouse records today.

## Credit

I built this end to end, working from Figma designs.
