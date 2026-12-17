---
title: "Finance automation: importing bank payments and pausing overdue customers"
period: "Aug 2024 to Oct 2026"
role: "Senior Software Engineer, then Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Next.js", "Effect", "PostgreSQL", "Drizzle", "Prisma"]
summary: "Two tools that help finance record the money that arrives and stop late balances from growing."
results:
  - "The bank-payment import reached 90%+ of customer bank transfers within its first year: SGD 13K+ in modeled finance time, from 14K+ transfers"
  - "After automatic order pauses went live, the share of Singapore invoices 2+ weeks late fell by 46%: SGD 35K+ in modeled annual value, from bad debt avoided and credit checks automated"
  - "Each bank transfer is now saved on its own, so an interrupted import keeps its progress"
order: 4
cover: /work/finance-automation/close-up.webp
coverAlt: "Bank transfers in the payment import, each ticked and matched to a customer and invoice."
---

## The problem

Farmio's customers buy on credit and pay later, often by bank transfer. That creates two daily jobs for finance.

The first is recording what arrived. One transfer can cover many invoices, and someone had to match each one by hand.

The second is dealing with what didn't arrive. A customer could be weeks late and still place new orders, so the debt kept growing while the team chased it.

## What I built

**A bulk payment import (2024, rebuilt in 2026).** Finance uploads the bank's file. The system matches each transfer to a customer, shows which invoices it would pay and what is left over, and waits for a person to approve before recording anything.

![Silent 26-second screen recording. A bank file is uploaded, seven transfers match on their own, a person picks the customer for the eighth, the invoices are previewed, and all eight are posted.](/work/finance-automation/01-payment-import.mp4#demo "Eight bank transfers, matched, checked by a person and posted.")

**Automatic order pauses (2026).** Every day, the system looks for customers who owe too much past the due date, or who have been late for longer than a grace period, and pauses their new orders. Paused customers can still pay, and they can order again once the overdue invoices are cleared. Every pause and resume is recorded with its reason.

![A customer page marked Paused, with the reason: an invoice is overdue beyond the grace period. A Resume button sits beside it.](/work/finance-automation/02-paused-customer.webp#demo "A paused customer, the reason, and one button to resume.")

## Key decisions and trade-offs

**Preview first, then post.** Matching bank transfers is mostly predictable, and the exceptions are expensive. So the import suggests and a person decides. If an invoice changes between preview and approval, the system refuses the old preview and asks for a fresh one.

**Accept partly finished imports.** Saving a whole batch in one go is tidy, until a large one runs too long and a late failure undoes everything before it. In the rebuild, each transfer is saved on its own. The screen shows exactly what was posted and what needs a look, and retrying never records the same transfer twice.

![An import with 7 of 8 transfers posted. One is held because its invoice changed after the preview, with a message asking for a fresh check.](/work/finance-automation/03-one-held-for-review.webp#demo "Seven transfers are saved. The eighth waits because its invoice changed after the preview.")

**Fix the small annoyances.** After the rebuild, the colleague who uses it told me that skipping a transfer took extra clicks and that the submit button was buried at the bottom of a long list. I simplified the review screen the same day. For a tool used this often, that mattered as much as the matching.

**Ship the pause switched off.** Stopping a customer's orders is a business decision. I built the check, released it turned off, and switched it on two weeks later when Finance and Operations approved it. Operations asked to leave Hong Kong out of the first rollout, so I did.

**Check again at the last moment.** Just before pausing a customer, the system rechecks their balance. Someone who paid a minute ago shouldn't be blocked by an old list.

## Results

- The import went from no bank transfers to 90%+ of them within its first year. That is SGD 13K+ in modeled finance time, at 2 minutes on each of 14K+ transfers.
- After the pauses went live, the share of Singapore invoices more than 2 weeks late fell by 46%, compared with the months before. SGD 35K+ in modeled annual value, from bad debt avoided and credit checks automated.

![Two bars. The bar after automatic pauses is 46% lower than the bar before.](/work/finance-automation/04-late-invoices.webp "The share of Singapore invoices more than 2 weeks late fell by 46%.")

## What I'd do next

I'd warn customers a few days before a pause, with the exact amount and a simple way to pay. The best result is a pause that never has to happen.

## Credit

Finance and Operations set the credit policy and approved every step of the rollout. Farmio's CTO worked with me on the earlier payment records rebuild that made the import possible. Finance colleagues tested both versions on real work.
