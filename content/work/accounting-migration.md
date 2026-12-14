---
title: "Moving years of accounting records to Xero, and renumbering 85K+ invoices"
period: "Apr 2026 to Nov 2026"
role: "Technical Lead at Farmio"
stack: ["TypeScript", "PostgreSQL", "Drizzle", "Xero", "Metabase", "PDF generation"]
summary: "Two one-time projects that gave finance an unbroken invoice sequence and a reconciled set of books in Xero."
results:
  - "135K+ invoices and credit notes and 58K+ payments posted to Xero and reconciled, after Finance approval"
  - "85K+ historical invoices renumbered into an audit-ready sequence without interrupting billing"
  - "Modeled: 1,600+ hours of manual posting replaced, assuming 30 seconds per record"
order: 5
cover: /work/accounting-migration/cover.webp#sample
coverAlt: "A list of invoice numbers with random endings, each with an arrow to a number in an unbroken sequence."
---

## The problem

Farmio's own system is where orders, invoices and payments happen. Accountants and auditors need those records in a form they can check, and two things stood in the way.

First, invoice numbers ended in random characters. Each number was unique, but nobody could look at a list and prove that none were missing. Finance needed an unbroken sequence for a tax filing.

Second, years of invoices, credit notes and payments had to be loaded into Xero, the accounting software, and the totals had to agree. Entering that many records by hand wasn't realistic.

## What I built

**The renumbering, April 2026.** I added a yearly invoice sequence for new invoices, gave every historical invoice a number in order, regenerated the PDFs, and kept a lookup from each old number to its new one.

![Silent 15-second clip. Invoices with random endings move into date order, receive consecutive numbers, and one old number is looked up to find its new one.](/work/accounting-migration/01-renumbering.mp4#sample "Sort by date, number in order, and keep the old number findable.")

**The Xero migration, June to November 2026.** I built a repeatable process. It exports the records, checks tax and dates, loads invoices and credit notes as drafts, waits for Finance, then posts and applies the payments. At the end it reads everything back from Xero and compares it with our system.

![Process diagram: export, check, load as drafts, Finance approval, post, apply payments, read back. Finance approval is highlighted, with a path back to the check step when errors are found.](/work/accounting-migration/02-process.webp "No batch was posted until Finance approved it.")

## Key decisions and trade-offs

**Renumber everything at once.** A gradual change would have been gentler on the systems, but a sequence only proves something when it's complete. I made the script safe to run again, so an interruption wouldn't leave gaps or duplicates.

**Keep the old numbers findable.** Customers still hold invoices with the old numbers, and a dispute can come up years later. An outside partner also knew existing invoices by their old numbers, so our messages to it kept using them. This means living with two numbers on historical invoices, which is better than losing the link.

**Load as drafts first.** In Xero, a draft can be fixed freely, while an approved record is harder to undo. Loading drafts added a review step to every batch, and it proved its worth on the first big one. Finance compared the totals and found that some tax and date handling was wrong. I corrected the process, rebuilt the batch and reconciled it again, all before anything was approved.

**Let Finance be the judge.** My checks could show that two systems agreed. Whether the accounting treatment was right was Finance's call, so no batch was posted without their approval.

![Table comparing six totals in two systems. Five match and one credit note total differs by 18.00.](/work/accounting-migration/03-reconciliation.webp#sample "A difference stays open until someone explains it.")

**Make it safe to stop and resume.** Loading this many records into another company's system means slow connections and usage limits. The process keeps track of what has already been accepted and continues from there.

## Results

- 135K+ invoices and credit notes and 58K+ payments posted to Xero and reconciled with Farmio's records.
- 85K+ historical invoices renumbered, with billing running normally across 5 revenue-facing systems.
- Modeled, not measured: 1,600+ hours of manual posting replaced, assuming 30 seconds per record.

"Reconciled" here means that the records matched between the two systems and Finance approved them. It doesn't mean the accounts were audited.

## What I'd do next

I'd replace the large one-time loads with a small daily sync and a daily comparison. A difference found the next morning takes minutes to explain. The same difference found at year end can take days.

## Credit

The Finance lead defined the accounting treatment, checked the totals, caught the errors in the first drafts and approved every batch. Another engineer worked with me on the renumbering change so that the outside partner's system kept recognizing existing invoices.
