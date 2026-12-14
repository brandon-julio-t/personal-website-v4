---
title: "Credit notes, tracked from issue to use"
period: "May to Sep 2024, automatic use added in Jul 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "React PDF"]
summary: "Refunds and goodwill credit are tracked from the moment they are issued until they are used on an invoice."
cover: /work/credit-notes/cover.webp
coverAlt: "A dialog applying SGD 108.40 of credit to an invoice, with the new total below."
---

## The problem

When a delivery goes wrong, the fastest way to make it right is a credit: money the customer can use on a later invoice. The same goes for overpayments and promotions.

Giving the credit is the easy part. The hard part comes weeks later, when someone has to know how much is left, which invoice it was used on and why it was given.

## What I built

I built credit notes into the portal in nine steps, from the first issue form to a full history.

- **Issue.** Staff choose a reason and an amount, linked to an order or given as a general top-up.
- **Use.** Credit can be applied to an invoice in full or in part. At checkout it applies on its own.
- **See.** Orders, invoices and the invoice PDF all show the credit used.
- **Undo.** Finance can cancel a use, which returns the credit, or void a credit note issued by mistake.
- **Bulk issue.** For promotions, staff upload a spreadsheet and issue credits to many customers at once.

![Silent clip: an unpaid invoice of SGD 735.00, the Apply credit note option, a preview of the new total, the invoice updated to SGD 626.60, and the customer's credit balance at zero.](/work/credit-notes/01-apply-a-credit.mp4 "Using a customer's credit on an invoice. Real screens, sample data.")

## Key decisions

**Record what was given and what was used separately.** Each credit issued is one record, and each use is another. The balance is the difference between them. It works for partial use, several credits on one invoice and cancelled uses, and the history is always complete.

![A customer's credit page: total given, total used and balance, with each credit note, who issued it, the reason and the order it belongs to.](/work/credit-notes/02-credit-history.webp "Every credit keeps its reason, its order and who issued it. Real screen, sample data.")

**Show the result before saving.** The dialog shows the credit available, how much this invoice will use and the total left to pay. Staff see the outcome before they commit.

**Let the system remember.** In 2025 I made credit apply on its own when an order is scheduled. Customers get the benefit without asking, and staff have one less thing to check.

## Result

Every credit now has a reason, an owner and a trail to the invoice where it was used. The same records power complaints, where one click turns a problem into a credit.

## Credit

I built this feature end to end.
