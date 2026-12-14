---
title: "Web page to price table"
period: "Jul 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "TypeScript",
    "Effect",
    "Firecrawl",
    "AI extraction",
    "Next.js",
    "tRPC",
    "Prisma",
    "PostgreSQL",
  ]
summary: "Paste a public product page and get a searchable table of products, brands and prices."
cover: /work/web-page-to-price-table/cover.webp
coverAlt: "A page with two web addresses and, below it, a table of products with category, brand and price."
coverCaption: "Two page addresses in, one price table out."
---

## The problem

Buying teams compare prices across public shop websites. By hand, that means opening each page, reading the product names and typing numbers into a spreadsheet.

Traditional scrapers do this with rules written for each website. Every shop needs its own rules, and a redesign breaks them.

## What I built

A working tool, finished in four days. You paste one or more page addresses and press a button. It reads the pages and returns one row per product.

- **Name, category, sub-categories, brand and price** for each product.
- **The product's own code** when the page shows one, such as a barcode number.
- **A link back** to the source page for checking.
- **Search** across every column.

![Silent 13-second clip. Two product page addresses are submitted, a table of products appears, and a search narrows it to dairy.](/work/web-page-to-price-table/01-page-to-table.mp4 "From page addresses to a searchable table. Real app, an invented shop and prepared results.")

## Key decisions

**Describe the result, not the page.** I gave the AI a description of the table I wanted, with a plain sentence explaining each column. The same description works on any shop, because nothing in it depends on a page's layout.

![The results table shown twice: filtered to dairy on the left, with all products on the right.](/work/web-page-to-price-table/02-table.webp "Every product becomes a searchable row. Real screens, sample data.")

**Fix the shape of the answer.** The extraction returns a defined structure: a price is a number and sub-categories are a list. The results go straight into a database table, ready to search.

**Expect the web to fail.** Pages time out and services have bad moments. I used Effect, a TypeScript library for reliable programs, to retry each step and give every failure a name. One request ID follows the work through the logs, so any problem can be traced.

**Keep the source with the row.** A price without its page is hard to trust. Each row links to where it came from.

## Result

One description replaced a separate scraper for each shop, and the idea went from start to working tool in four days. Effect, the library I used here for retries and errors, now runs across Farmio's main platform, and I contribute to it as an open-source project.

## Credit

I designed and built it.
