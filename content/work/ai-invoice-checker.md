---
title: "An AI invoice checker for a wholesale distributor"
period: "Sep 2025 to Nov 2026"
role: "Sole engineer (Senior Software Engineer, then Staff Software Engineer at Farmio)"
stack: ["TypeScript", "Next.js", "React", "Convex", "Cloudflare R2", "OpenAI and Google models", "Tailwind CSS", "Google Sheets API"]
summary: "Finance uploads a batch of scanned invoices, and AI flags the ones with a problem and shows the pages behind it."
results:
  - "6,000 invoices checked a month, saving the customer 8 staff-hours a day"
  - "SGD 25K+ in modeled annual value to the customer, from 2,100+ staff-hours a year"
  - "A paid product for a company outside Farmio: 300+ invoice PDFs checked in under 30 minutes"
order: 3
cover: /work/ai-invoice-checker/close-up.webp
coverAlt: "Invoisus after checking a batch. Two invoices are marked Has Problem, and the finding for one says the billed quantity is higher than delivered."
---

## The problem

A wholesale distributor receives thousands of invoices a month, many of them scans. For each one, finance has to answer the same questions. Is this the right customer? Do the quantities and prices match our records? Is the delivery receipt there?

Most invoices are fine. The work is in finding the few that aren't, and doing it by hand means reading all of them.

## What I built

Invoisus, a web app where finance uploads a batch of PDFs and watches the results come in. For each invoice, AI reads the scanned pages, looks up the customer's records, compares the two and decides whether there's a problem. The reviewer sees the finding next to the original pages, so they can check it in seconds.

Results export to Excel. Problem invoices can also go straight into the Google Sheet the team already works from, grouped by vendor.

![Silent 29-second screen recording. Six invoice PDFs are uploaded and checked one by one. Two are flagged, and one is opened to show 48 trays billed against 40 delivered.](/work/ai-invoice-checker/01-check-a-batch.mp4#demo "From a batch of PDFs to the two that need a person.")

## Key decisions and trade-offs

**Split reading from recording.** One AI step examines the invoice and explains what it found. A second step turns that explanation into fixed fields for the spreadsheet. Two steps take longer than one, but each can be tested and improved on its own, and the reviewer gets the reasoning as well as the verdict.

**Give every file its own job.** Each PDF is processed separately and retried automatically if something fails. One bad scan or a brief outage at the AI provider doesn't stop the other files in the batch.

![Diagram: an uploaded batch splits into one job per file. AI examines each file using customer records, a second step records the finding in fixed fields, then it goes to review, Excel and Google Sheets.](/work/ai-invoice-checker/03-architecture.webp "One job per file, so one bad scan doesn't stop the rest.")

**Send only clear problems to the sheet.** The AI labels each invoice as a certain problem or not certain, and only certain problems go to the team's sheet. Everything else stays visible in the app. This keeps the sheet to the invoices someone needs to act on.

![The original invoice open in Invoisus, showing 48 trays of brown eggs and the customer number.](/work/ai-invoice-checker/02-original-page.webp#demo "The original page is one click away from the finding.")

**Treat a match as a candidate, not an answer.** A misread digit in a customer number can point to another real customer. So the AI must compare the name printed on the page with the record it found before it trusts the match. I ran two affected files 20 times each with the old and new wording, and false alarms fell from 16 to 1.

![An analysis result. It confirms the printed customer name matches the record, then reports 48 trays on the page against 40 in the record, a difference of 48.80.](/work/ai-invoice-checker/04-finding.webp#demo "Each finding confirms the customer first, then states what is wrong and by how much.")

**Test the obvious improvement before shipping it.** Giving the AI the original page images, instead of the PDF, looked promising. In a controlled comparison, images removed the customer mix-ups but made the AI name the wrong product on one invoice. The images added nothing overall, so I kept the PDF.

Later I added support for several invoices inside one PDF, because that is how people scan paper.

## Results

- A batch of 300+ PDFs finishes in under 30 minutes.
- It checks 6,000 invoices a month and saves the customer 8 staff-hours a day. Over a year that is SGD 25K+ in modeled value, at clerical pay in their market.
- It became a paid product for a company outside Farmio.
- When newer AI models came out, I compared them with the current one on the same set of invoices before switching.

## What I'd do next

I'd record each reviewer's decision, agree or disagree, as part of their normal work, so daily use keeps adding test cases and the checks keep getting sharper.

## Credit

I wrote the code. A product colleague prototyped the first workflow in another tool, worked with the client throughout and turned their checking rules into clear requirements. The client's finance team showed us where the AI was wrong.
