---
title: "Inventory: what came in, what went out and what was spoiled"
period: "Jun to Dec 2024"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "shadcn/ui"]
summary: "The first version of Farmio's stock system, bringing purchases, sales, spoiled goods and unit conversions together."
cover: /work/inventory-first-version/cover.webp
coverAlt: "The stock page listing batches of eggs, milk, oil and butter with their warehouse, expiry date and quantity."
---

## The problem

Food has a clock on it. A supplier has to know how many trays of eggs are on the floor, when they expire, how many are already promised and how many broke on the way in.

At Farmio, purchases, sales and spoiled stock were each tracked somewhere different. Nobody could open one page and see a product's full story.

## What I built

I designed the first stock tables and built the pages on top of them.

- **Purchases.** Record what was bought, edit it and remove mistakes, with a full history.
- **One page per product.** Purchases and sales side by side, with totals at the top.
- **Spoiled goods.** Broken or expired stock is recorded, so the count stays true.
- **Unit conversion.** Buy by the carton and sell by the tray. The system converts between them.
- **A warehouse role.** Warehouse staff got their own login that opens straight onto stock, with a review step before any adjustment is saved.

![Silent clip through four stock screens: batches with expiry dates, quantities by product, goods written off with a reason, and the history of every change.](/work/inventory-first-version/01-stock-story.mp4 "One product's story across four screens, in today's portal. Real screens, sample data.")

## Key decisions

**Keep the story behind the number.** A purchase, a sale and a spoiled tray each stay on record. Anyone can open a product and see why the quantity is what it is.

![Stock history: each row shows the product, the batch, the quantity before and after, who made the change and why.](/work/inventory-first-version/02-stock-history.webp "Every change has a before, an after and a reason. Real screen, sample data.")

**Review before saving.** Counting stock is repetitive work done on a busy floor. The adjustment screen shows only the products that changed and asks for one last look.

**Give the warehouse only what it needs.** The warehouse role can adjust stock, and it opens on the products that are in the building.

![Three write-offs, each with its warehouse, date, reason and note, such as "Dropped during unloading".](/work/inventory-first-version/03-write-offs.webp "Spoiled goods are recorded with a reason. Real screen, sample data.")

## Result

Farmio had one place to see stock for the first time. The design grew into [multiple warehouses](/work/multiple-warehouses), purchase orders and batch tracking, and later into a full rebuild that traces each order back to what its stock cost.

## Credit

I built the first version. From late 2024 another engineer built stock counts and dispatch on top of it.
