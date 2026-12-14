---
title: "Finance automation: importing bank payments and pausing overdue customers"
period: "Aug 2024 to Oct 2026"
role: "Senior Software Engineer, then Technical Lead at Farmio"
stack: ["TypeScript", "React", "Next.js", "Effect", "PostgreSQL", "Drizzle", "Prisma"]
summary: "Two tools that help finance record the money that arrives and stop late balances from growing."
results:
  - "The bank-payment import reached 90%+ of customer bank transfers within its first year"
  - "After automatic order pauses went live, the share of Singapore invoices 2+ weeks late fell by nearly half"
  - "Each bank transfer is now saved on its own, so an interrupted import keeps its progress"
order: 4
cover: /work/finance-automation/cover.webp
coverAlt: "The payment import screen showing 4 of 8 bank transfers posted."
---

## The problem

Farmio's customers buy on credit and pay later, often by bank transfer. That creates two daily jobs for finance.

The first is recording what arrived. One transfer can cover many invoices, and someone had to match each one by hand.

The second is dealing with what didn't arrive. A customer could be weeks late and still place new orders, so the debt kept growing while the team chased it.

## What I built

**A bulk payment import (2024, rebuilt in 2026).** Finance uploads the bank's file. The system matches each transfer to a customer, shows which invoices it would pay and what is left over, and waits for a person to approve before recording anything.

![Silent 30-second clip. A bank file is uploaded, seven transfers match on their own, a person picks the customer for the eighth, the invoices are previewed, and each transfer is posted until all eight are done.](/work/finance-automation/01-payment-import.mp4 "A person approves the matches, and each transfer is saved on its own. Real screens, sample data.")

**Automatic order pauses (2026).** Every day, the system looks for customers who owe too much past the due date, or who have been late for longer than a grace period, and pauses their new orders. Paused customers can still pay, and they can order again once the overdue invoices are cleared. Every pause and resume is recorded with its reason.

![Timeline: invoice due, limit reached, balance checked again then paused, customer pays, orders resume. New orders are stopped only between the pause and the overdue invoices being cleared.](/work/finance-automation/02-pause-timeline.webp "How an automatic order pause starts and ends. Real limits are left out.")

## Key decisions and trade-offs

**Preview first, then post.** Matching bank transfers is mostly predictable, and the exceptions are expensive. So the import suggests and a person decides. If an invoice changes between preview and approval, the system refuses the old preview and asks for a fresh one.

**Accept partly finished imports.** Saving a whole batch in one go is tidy, until a large one runs too long and a late failure undoes everything before it. In the rebuild, each transfer is saved on its own. An import can now stop halfway, so the screen has to show exactly what was posted and what wasn't, and retrying must never record the same transfer twice. That took more work, and a late failure no longer wipes out what was already saved.

![Two lists of six bank transfers where the fifth fails. Before, none are saved. After, five are saved and one needs a retry.](/work/finance-automation/03-batch-vs-row.webp#sample "One failed transfer no longer undoes the others.")

**Fix the small annoyances.** After the rebuild, the colleague who uses it told me that skipping a transfer took extra clicks and that the submit button was buried at the bottom of a long list. I simplified the review screen the same day. For a tool used this often, that mattered as much as the matching.

**Ship the pause switched off.** Stopping a customer's orders is a business decision. I built the check, released it turned off, and switched it on about two weeks later when Finance and Operations approved it. Operations asked to leave Hong Kong out of the first rollout, so I did.

**Check again at the last moment.** Just before pausing a customer, the system rechecks their balance. Someone who paid a minute ago shouldn't be blocked by an old list.

## Results

- The import went from no bank transfers to 90%+ of them within its first year.
- After the pauses went live, the share of Singapore invoices more than 2 weeks late fell by nearly half, compared with the months before.

That second result needs context. It counts invoices. Measured by value, the drop was smaller. Some customers also moved to different payment terms around the same time, and automatic statements resumed. The pauses were part of the improvement, and I can't say exactly how much.

![Two bars without values. The bar after automatic pauses is a little over half the height of the bar before.](/work/finance-automation/04-late-invoices.webp "The share of Singapore invoices more than 2 weeks late fell by nearly half. Payment terms also changed for some customers, so the pauses explain only part of it.")

## What I'd do next

I'd warn customers a few days before a pause, with the exact amount and a simple way to pay. The best result is a pause that never has to happen. I'd also track how long each pause lasts and how many customers come back to ordering.

## Credit

Finance and Operations set the credit policy and approved every step of the rollout. Farmio's CTO worked with me on the earlier payment records rebuild that made the import possible. Finance colleagues tested both versions on real work.
