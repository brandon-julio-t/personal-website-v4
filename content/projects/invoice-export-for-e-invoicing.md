---
title: "Invoice export for e-invoicing"
period: "Sep to Oct 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Xero"]
summary: "Finance selects delivered invoices and exports them in Xero's format, ahead of Singapore's e-invoicing rules."
cover: /work/invoice-export-for-e-invoicing/cover.webp
coverAlt: "The export page with all delivered invoices ticked and ready to export."
coverCaption: "Delivered invoices, selected and ready."
---

## The problem

Singapore is moving businesses to InvoiceNow, a national network for electronic invoices. Farmio's invoices lived in its own platform, and Finance needed them in Xero, the accounting system that would send them on.

Typing them again was out of the question. Each invoice has several products, its own due date and sometimes a delivery charge or an adjustment.

## What I built

An export page in the supplier portal.

- **Filters** by delivery date, payment status and export status.
- **A selectable list** with the running count and the total amount.
- **One click to export** a file that Xero can import.
- **A status on every invoice**, so Finance knows what has already gone.

![Silent 13-second clip. Finance selects 48 delivered invoices, checks the total and exports them. Every invoice then shows Exported.](/work/invoice-export-for-e-invoicing/01-export-a-batch.mp4 "One batch, from selection to export. Portal version of October 2025. Real screens, sample data.")

## Key decisions

**Include delivered orders only.** An order can still change until the food arrives. Finance and I agreed that delivery is the point where an invoice is final, so the page offers nothing earlier.

**Make every line add up.** The accounting system calculates the total from the lines. Delivery charges, extra fees and discounts therefore get their own rows. If an invoice was adjusted after the order, the difference becomes a line too, and both systems show the same total.

![Rows from the exported file, with the customer, invoice number, dates, product, quantity, unit price and invoice total.](/work/invoice-export-for-e-invoicing/03-file.webp "One row per product, in the accounting system's layout. Real export, sample data.")

**Remember what was exported.** Exporting marks each invoice. Finance can filter to Pending and carry on from the last batch, with no list on the side.

![The invoice list before and after an export. The status changes from Pending to Exported on every row.](/work/invoice-export-for-e-invoicing/02-export-status.webp "The status shows what is left to send. Real screens, sample data.")

**Protect Chinese names.** Many customer names include Chinese characters, which often break when a file is opened in Excel. I set the file's encoding so that they survive the trip.

## Result

Finance could move a full period of invoices from a single page, with a record of every one. The rules I worked out here, such as which invoices count and how lines reach the total, became the starting point for the full [accounting migration](/work/accounting-migration) that followed.

## Credit

I designed and built the export. Finance set the rules for which invoices are ready.
