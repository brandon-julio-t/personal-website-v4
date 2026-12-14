---
title: "Supplier API prototype"
period: "Aug 2023"
role: "Software Engineer at Farmio"
stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Swagger"]
summary: "A complete first draft of the supplier API in three days, covering companies, products, orders and invoices."
results:
  - "35 operations across 7 areas, designed and documented in 3 days"
cover: /work/supplier-api-prototype/cover.webp
coverAlt: "Interactive documentation of the Farmio Supplier Platform API, listing operations for companies and suppliers."
---

## The problem

In August 2023, Farmio was planning a portal where food suppliers could run their own business: products, customers, orders and invoices.

Everyone had a picture of it. The pictures were different. Is a supplier the same thing as a company? Can a price change after an order is placed? Those questions are cheap to answer in a draft and expensive to answer in a finished product.

## What I built

Between 21 and 23 August I designed the whole API, with live documentation that anyone on the team could open and explore.

It covered companies and their suppliers, products, retailers, orders with editable lines, invoices and file uploads. Each operation had a defined input, a defined answer and its own page of documentation.

![Silent 15-second tour of the API documentation: the full list, creating an order, uploading a product list and paging through invoices.](/work/supplier-api-prototype/01-api-tour.mp4 "The original 2023 API, running locally.")

## Key decisions

**Agree on the shape first.** I defined what goes in and what comes out before writing the logic behind it. The documentation is generated from the code, so the two always match, and a frontend engineer can build screens against it from the first day.

![Bar chart of operations per area: companies 5, suppliers 5, products 6, retailers 6, orders 7, invoices 5 and files 1.](/work/supplier-api-prototype/03-what-it-covered.webp "35 operations, counted from the API's own documentation.")

**Design for how suppliers really work.** Suppliers keep their catalog in a spreadsheet, so one operation takes the whole file. Pausing a customer needs a reason, and so does lifting the pause.

**Keep the customer's own words.** An order carries the original chat message next to its products. Farmio was already testing orders by chat, and this kept the proof of what was asked.

![Documentation for creating an order. The example input includes the retailer, supplier, status, chat message and a list of products with quantities.](/work/supplier-api-prototype/02-create-an-order.webp "An order keeps the message it came from.")

**Save the price with the order.** A later price change never rewrites an old order.

## Result

The draft answered the design questions in three days. On 24 August I started the real [supplier portal](/work/operations-portal) in Farmio's main codebase. Keeping the price with the order and keeping orders tied to their chat message both carried on into the product.

## Credit

I designed and built the prototype on my own.
