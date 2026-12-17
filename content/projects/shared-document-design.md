---
title: "One design for every business document"
period: "Feb to Aug 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Tailwind CSS", "WebAssembly", "PDF generation"]
summary: "Invoices, statements, purchase orders and route sheets share one document system, with full support for Chinese text."
cover: /work/shared-document-design/cover.webp
coverAlt: "A purchase order, a route sheet and an invoice fanned out on a sand-coloured background."
---

## The problem

Customers judge a supplier partly by its paper. Farmio's documents had grown one at a time, so an invoice, a statement and a purchase order each had their own layout and their own code.

Chinese text made it worse. Restaurants in Singapore and Hong Kong have Chinese names, products and delivery notes. A missing character could leave a blank space on an invoice, or stop the file from being created.

## What I built

I rebuilt the documents on one shared system in early 2026, then moved it to a new PDF engine in August.

- **Shared parts.** Headers, addresses, tables, totals and footers are written once and used by every document.
- **The same styling as our web pages.** Documents use HTML and Tailwind styles, so a web developer can change them without learning a separate layout tool.
- **Fonts for real names.** English, Chinese, symbols and emoji are all covered.
- **Reading help for drivers.** Route sheets print pronunciation under Chinese store names.

![Silent clip: an invoice, statement, purchase order and route sheet line up, then a close view of Chinese delivery notes and pronunciation.](/work/shared-document-design/01-document-set.mp4 "Four documents from one system. Real documents, sample data.")

![Four pages side by side: invoice, statement, purchase order and driver's route sheet.](/work/shared-document-design/02-document-set.webp "The same parts, arranged for four jobs. Real documents, sample data.")

## Key decisions

**Test the page as a picture.** A PDF can be created without an error and still have a broken table or a missing logo. The tests render each document and compare it with an approved version, so a visual change has to be accepted by a person.

**Test with awkward data.** The samples include 60-line invoices, long addresses and mixed languages. Those are the pages that break: a total pushed onto its own sheet, or a row cut in half.

![A route sheet card with a Chinese store name, pronunciation under the characters, Chinese product names and a bilingual delivery note.](/work/shared-document-design/03-chinese-route-sheet.webp "Names a driver can read aloud. Real document, sample data.")

## Result

Every main document now comes from one system and looks like one company. A change to a shared part reaches all of them, and Chinese names, products and notes print as written.

While doing this I traced vanishing letters in react-pdf, a popular open-source library, to the font library underneath, and [reported it with a proposed fix](https://github.com/diegomura/react-pdf/issues/3404).

## Credit

I designed and built the document system. Finance, operations and the Hong Kong team told us what each document had to say.
