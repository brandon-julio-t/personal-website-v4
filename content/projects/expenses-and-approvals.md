---
title: "Every expense, one trail"
period: "Aug to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Claims, bills, petty cash and recurring costs share one path from receipt to payment."
cover: /work/expenses-and-approvals/cover.webp
coverAlt: "A list of company expenses with the person, the payee, the status and the amount."
---

## The problem

A growing company spends money in small pieces. A driver pays for parking. The warehouse buys tape. The rent is due on the fifth, and a truck is hired for one delivery.

Each piece arrived a different way: a photo in a chat, a paper receipt, an email. Finance had to collect the pieces, find out who had agreed to them and work out what each was for.

## What I built

I built one place in the supplier portal for all of it. Anyone with access can record an expense, attach the receipt and send it for approval. Finance sees what is waiting, what is approved and what has been paid.

![Silent clip: the expense list, one expense opened, approved and then marked as paid.](/work/expenses-and-approvals/01-walkthrough.mp4 "From waiting to paid. Real screens, sample data.")

- **Company bills, staff claims and petty cash**, each with the fields it needs.
- **Recurring costs**, such as rent, with their own payment terms.
- **Approval rules by category**, so routine costs pass on their own and the rest wait for a person.
- **Access by category**, so sensitive costs stay with the people who handle them.

![Expenses from several people, with type, payee, payment method, due date, status and amount.](/work/expenses-and-approvals/02-expense-list.webp "Different kinds of spending, one list. Real screen, sample data.")

## Key decisions

**Link a cost to what it paid for.** Truck hire belongs to the goods on the truck. An expense can be assigned to a purchase, a sales invoice or a stock transfer, in full or in part. The system keeps the shares within the total.

![An expense of SGD 360 linked to one purchase order.](/work/expenses-and-approvals/03-linked-to-a-purchase.webp "The delivery charge belongs to the purchase it carried. Real screen, sample data.")

**Make mistakes easy to undo.** People click "paid" too early. Staff with the right access can reverse it with a reason, and the expense returns to approved with its history intact.

**Keep the story.** Each expense records who created, approved, rejected, edited and paid it, in order. A question months later has an answer on the page.

## Result

Claims, receipts, approvals and payments follow one path, and costs reach the purchase or sale they belong to. The same records are available to our AI assistants, so a colleague can ask in chat what is waiting for approval.

## Credit

I built the feature. Finance and operations colleagues shaped the categories and the approval rules.
