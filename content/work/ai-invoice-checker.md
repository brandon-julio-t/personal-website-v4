---
title: "An AI invoice checker for a wholesale distributor"
period: "Sep 2025 to Nov 2026"
role: "Sole engineer (Senior Software Engineer, then Technical Lead at Farmio)"
stack: ["TypeScript", "Next.js", "React", "Convex", "Cloudflare R2", "OpenAI and Google models", "Tailwind CSS", "Google Sheets API"]
summary: "Finance uploads a batch of scanned invoices, and AI flags the ones with a problem and shows the pages behind it."
results:
  - "300+ invoice PDFs checked in under 30 minutes"
  - "About 6,000 invoices a month, as reported by the project"
  - "A paid product, built for a company outside Farmio"
order: 3
cover: /work/ai-invoice-checker/cover.webp#sample
coverAlt: "Two paper invoices. The quantity 48 is circled in red beside a note that the delivery record says 40."
---

## The problem

A wholesale distributor receives thousands of invoices a month, many of them scans. For each one, finance has to answer the same questions. Is this the right customer? Do the quantities and prices match our records? Is the delivery receipt there?

Most invoices are fine. The work is in finding the few that aren't, and doing it by hand means reading all of them.

## What I built

Invoisus, a web app where finance uploads a batch of PDFs and watches the results come in. For each invoice, AI reads the scanned pages, looks up the customer's records, compares the two and decides whether there's a problem. The reviewer sees the finding next to the original pages, so they can check it in seconds.

Results export to Excel. Problem invoices can also go straight into the Google Sheet the team already works from, grouped by vendor.

![Silent 28-second clip. Invoices are dropped in, checked one by one, a flagged invoice is opened with its finding beside the page, and problem invoices appear in a spreadsheet grouped by vendor.](/work/ai-invoice-checker/01-check-a-batch.mp4#sample "From a batch of scans to a short list of real problems.")

## Key decisions and trade-offs

**Split reading from recording.** One AI step examines the invoice and explains what it found. A second step turns that explanation into fixed fields for the spreadsheet. Two steps take longer than one, but each can be tested and improved on its own, and the reviewer gets the reasoning as well as the verdict.

**Give every file its own job.** Each PDF is processed separately and retried automatically if something fails. One bad scan or a brief outage at the AI provider doesn't stop the other files in the batch.

![Diagram: an uploaded batch splits into one job per file. AI examines each file using customer records, a second step records the finding in fixed fields, then it goes to review, Excel and Google Sheets.](/work/ai-invoice-checker/03-architecture.webp "One job per file, so one bad scan doesn't stop the rest.")

**Send only clear problems to the sheet.** The AI labels each invoice as a certain problem or not certain, and only certain problems go to the team's sheet. Everything else stays visible in the app. This keeps the sheet to the invoices someone needs to act on.

![Review screen with the original invoice in the middle and the finding on the right: billed 48 trays of brown eggs, delivered 40, a difference of 48.80.](/work/ai-invoice-checker/02-review-screen.webp#sample "The reviewer sees the finding next to the page it came from.")

**Treat a match as a candidate, not an answer.** On two invoices, the AI misread a customer number, and the wrong number happened to belong to another real customer. It then checked the invoice against the wrong records and raised a false alarm. I changed the instructions so it must compare the name printed on the page with the record it found. I ran both files many times with the old and new wording, and the false alarms almost disappeared. That covers two files. It isn't an accuracy rate for the whole product.

![Two rows compare the same misread customer number. Before, the wrong customer is accepted and raises a false alarm. After, the printed name is compared first and the right customer is found.](/work/ai-invoice-checker/04-misread-number.webp#sample "Comparing the printed name stops a wrong match. Based on a fix tested on two files.")

**Test the obvious improvement before shipping it.** Giving the AI the original page images, instead of the PDF, looked promising. In a controlled comparison, images removed the customer mix-ups but made the AI name the wrong product on one invoice. Overall it was no better, so I kept the PDF.

Later I added support for several invoices inside one PDF, because that is how people scan paper.

## Results

- A batch of 300+ PDFs finishes in under 30 minutes.
- The project reported about 6,000 invoices a month. That is the project's own figure, which I haven't independently measured.
- It became a paid product for a company outside Farmio.
- When newer AI models came out, I compared them with the current one on the same set of invoices before switching.

I don't quote an overall accuracy rate. My tests used a small set of selected invoices, which is enough to compare two versions and too few to describe every invoice.

## What I'd do next

I'd record each reviewer's decision, agree or disagree, as part of their normal work. That would give a real accuracy figure by type of problem, and a growing set of test cases taken from daily use.

## Credit

I wrote the code. A product colleague prototyped the first workflow in another tool, worked with the client throughout and turned their checking rules into clear requirements. The client's finance team showed us where the AI was wrong.
