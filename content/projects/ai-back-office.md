---
title: "AI back office"
period: "Apr to May 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "T3 Stack",
    "Next.js",
    "TypeScript",
    "AI SDK",
    "Prisma",
    "tRPC",
    "n8n",
    "Python",
    "Leaflet",
  ]
summary: "One chat window where a supplier updates stock, checks payments, sends invoices and plans deliveries."
cover: /work/ai-back-office/cover.webp
coverAlt: "A chat where the assistant lists two unpaid invoices and then offers the stock table as an Excel download."
coverCaption: "The back office in one chat."
---

## The problem

Small food suppliers run on chat, paper and spreadsheets. Full business software asks them to change all of that on day one.

I wanted to test a different starting point: what if a supplier could run the back office by typing what happened?

## What I built

A working product in one month, separate from Farmio's main platform.

- **A chat assistant with real tools.** It creates orders, sends invoices, checks payments, logs complaints and edits tables.
- **Flexible tables** that people own. The assistant can fill them, and anyone can edit a cell or export to Excel.
- **Rows from a photo.** Take a picture of a delivery note, and AI turns it into table rows. Several photos can be queued one after another.
- **Route planning** that orders delivery stops and draws each vehicle's route on a map.
- **Demand forecasts** from past sales.
- **Connections** to QuickBooks and Odoo, so it works with the software a supplier already has.

![Silent 20-second clip. A user reports a delivery and the assistant updates the stock table, lists unpaid invoices and exports an Excel file. The same table then opens for editing.](/work/ai-back-office/01-back-office-chat.mp4 "Stock, invoices and an export in one conversation. Real app, scripted replies, sample data.")

## Key decisions

**Show the work.** Every tool the assistant uses appears above its answer. A person can see that it read the table before it changed the table.

![A message says 40 trays of eggs and 12 bags of rice arrived. The assistant shows the tools it used and a table of the quantities before, added and now.](/work/ai-back-office/02-chat.webp "Each tool the assistant uses is listed above its answer. Real app, scripted reply, sample data.")

**Keep a table behind the chat.** Chat is quick for a single update and poor for checking fifty rows. Everything the assistant writes lands in a table that people can open, correct and export.

![An editable stock table with product, unit, quantity and reorder level, plus buttons to add rows from a picture and export to Excel.](/work/ai-back-office/03-table.webp "The same table, open to edit by hand. Real screen, sample data.")

**Suggest the next step.** After each reply, a small, fast model offers a few short follow-ups, such as "Show unpaid invoices". New users learn what is possible by clicking.

**Connect before rebuilding.** Suppliers trust their accounting records. I linked the assistant to those systems through their own interfaces and a visual workflow tool, so nobody had to move their data first.

## Result

In one month the idea went from an empty project to a deployed product covering orders, invoices, stock, delivery routes and forecasts. Its lessons carried into Farmio's later assistants: show each action, keep a record people can edit, and work with existing systems.

## Credit

I designed and built the product. Farmio's CTO contributed to the landing page design.
