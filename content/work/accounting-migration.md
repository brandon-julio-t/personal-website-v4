---
title: "Moving years of accounting records to Xero, and renumbering 90K+ invoices"
period: "Apr 2026 to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "PostgreSQL", "Drizzle", "Xero", "Metabase", "PDF generation"]
summary: "Two one-time projects that gave finance an unbroken invoice sequence and a reconciled set of books in Xero."
results:
  - "135K+ invoices and credit notes and 58K+ payments posted to Xero and reconciled, after Finance approval"
  - "90K+ historical invoices renumbered into an audit-ready sequence: SGD 100K+ in modeled one-time finance work, at 2 minutes an invoice"
  - "SGD 35K+ in modeled one-time work avoided: 1,100+ hours of matching 58K+ payments by hand"
order: 5
cover: /work/accounting-migration/close-up-90k.webp
coverAlt: "A close-up of the portal's invoice list, with numbers running in order from 01181 to 01184."
---

## The problem

Farmio's own system is where orders, invoices and payments happen. Accountants and auditors need those records in a form they can check, and two things stood in the way.

First, invoice numbers ended in random characters. Each number was unique, but nobody could look at a list and prove that none were missing. Finance needed an unbroken sequence for a tax filing.

Second, years of invoices, credit notes and payments had to be loaded into Xero, the accounting software, and the totals had to agree. Entering that many records by hand wasn't realistic.

## What I built

**The renumbering, April 2026.** I added a yearly invoice sequence for new invoices, gave every historical invoice a number in order, regenerated the PDFs, and kept a lookup from each old number to its new one.

![Silent 18-second screen recording. Someone scrolls an invoice list where every number follows the one before it, searches for one number and opens that invoice.](/work/accounting-migration/01-invoice-sequence.mp4#demo "Every invoice in one unbroken sequence, and any number findable in seconds.")

**The Xero migration, June to November 2026.** I built a repeatable process. It exports the records, checks tax and dates, loads invoices and credit notes as drafts, waits for Finance, then posts and applies the payments. At the end it reads everything back from Xero and compares it with our system.

![Process diagram: export, check, load as drafts, Finance approval, post, apply payments, read back. Finance approval is highlighted, with a path back to the check step when errors are found.](/work/accounting-migration/02-process.webp "No batch was posted until Finance approved it.")

## Key decisions and trade-offs

**Renumber everything at once.** A gradual change would have been gentler on the systems, but a sequence only proves something when it's complete. I made the script safe to run again, so an interruption wouldn't leave gaps or duplicates.

**Keep the old numbers findable.** Customers still hold invoices with the old numbers, and a dispute can come up years later. An outside partner also knew existing invoices by their old numbers, so our messages to it kept using them. Either number leads to the right invoice.

**Load as drafts first.** In Xero, a draft can be fixed freely, while an approved record is harder to undo. It gave every batch a review step: Finance compared the totals, I corrected the process where needed, and everything was reconciled before anything was approved.

**Let Finance be the judge.** My checks could show that two systems agreed. Whether the accounting treatment was right was Finance's call, so no batch was posted without their approval.

![A list of customer payments, each with its amount, bank account and reference, marked as received.](/work/accounting-migration/03-payments.webp#demo "Payments in Farmio's portal. Records like these were matched with Xero.")

**Make it safe to stop and resume.** Loading this many records into another company's system means slow connections and usage limits. The process keeps track of what has already been accepted and continues from there.

## Results

- 135K+ invoices and credit notes and 58K+ payments posted to Xero and reconciled with Farmio's records.
- 90K+ historical invoices renumbered, with billing running normally across 5 revenue-facing systems. Doing it by hand equals a modeled SGD 100K+ of one-time finance work, at 2 minutes to renumber, reissue and refile each invoice.
- A modeled 1,100+ hours (SGD 35K+) of one-time manual payment matching avoided.

## What I'd do next

I'd replace the large one-time loads with a small daily sync and a daily comparison. A difference found the next morning takes minutes to explain. The same difference found at year end can take days.

## Credit

The Finance lead defined the accounting treatment, checked the totals, reviewed the drafts and approved every batch. Another engineer worked with me on the renumbering change so that the outside partner's system kept recognizing existing invoices.
