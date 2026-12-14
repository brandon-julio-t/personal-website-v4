---
title: "Purchase orders: bringing buying into the portal"
period: "Nov 2024"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "PDF generation"]
summary: "Gave buyers a place to create purchase orders, follow them and send them to vendors."
cover: /work/purchase-orders-first-version/cover.webp
coverAlt: "A purchase order document for eggs and butter, addressed to a demo vendor."
---

## The problem

By late 2024 Farmio's portal handled everything after the food arrived: stock, orders, deliveries and invoices. Buying the food still happened outside it.

That left a gap at the start of the story. To compare what was ordered with what arrived, the order itself has to be in the system.

## What I built

Two of us brought buying into the portal in November 2024. I set up the base and the first working version:

- **The data.** The tables behind a purchase order: the vendor, the warehouse it ships to, the products, the prices and the delivery date.
- **The pages.** A list of purchase orders, a form to create one and a page for each.
- **The document.** An export that buyers can send straight to the vendor.

![Silent clip: the list of purchase orders, one order with its vendor, warehouse and products, and the document sent to the vendor.](/work/purchase-orders-first-version/01-purchase-order.mp4 "A purchase order from the list to the document, in today's portal. Real screens, sample data.")

## Key decisions

**Start with the base screen and the data.** I built the page layout first, then the tables, then the two together. My colleague then built on a working structure.

**Tie every purchase to a warehouse.** I had just added [multiple warehouses](/work/multiple-warehouses), so each purchase order names the site that will receive it. The warehouse team knows what is coming and where.

![Purchase order PO-1042: the vendor, the warehouse, the delivery date and the products with quantity, price and subtotal.](/work/purchase-orders-first-version/02-purchase-order.webp "Vendor, warehouse and products on one page. Real screen, sample data.")

**Make the document look like one a vendor expects.** Vendors work from paper and PDF. The export puts the order number, delivery date and address at the top, with the products in a plain table below. Today there are two versions: one with prices for our own team, and one without prices to send out.

![The purchase order as a document, with the vendor, the delivery address, the dates and three products with their quantities.](/work/purchase-orders-first-version/03-purchase-order-pdf.webp "The document itself. Real layout, sample data.")

## Result

Buying became part of the same system as stock and sales. Receiving, vendor bills and the comparison of ordered, received and billed quantities were all built on these records. That later work is part of the [operations portal](/work/operations-portal) story.

## Credit

This was a joint project. I built the data structure, the first pages and the export. Another engineer wrote most of the rest and carried it forward.
