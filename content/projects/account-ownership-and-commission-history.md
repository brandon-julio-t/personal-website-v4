---
title: "Who looks after each customer, and how that changed"
period: "Feb to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Every customer keeps a history of salespeople, with the date, the reason and the person who made each change."
cover: /work/account-ownership-and-commission-history/cover.webp
coverAlt: "A customer's assignment history, with each change of salesperson, its date and its reason."
---

## The problem

Salespeople go on leave, change areas and leave the company. Their customers move to someone else.

When a system stores only the current name, each move erases the one before it. Months later, people ask who opened this account, why it moved and who was responsible in March. The answer depends on memory, and pay can depend on the answer.

## What I built

I extended an earlier module from a colleague in two parts.

- **Ownership with a memory.** Each move records the old salesperson, the new one, the reason, the date and who made the change. The person who first opened the account is stored separately.
- **Moves in bulk.** When someone changes role, a manager can select their customers and transfer them together, or find customers with no salesperson at all.
- **Flexible commission.** I built default rates by product, different rates for a particular customer, and a breakdown of commission for every line of an order.

![Silent clip: a customer's ownership history, choosing a new salesperson, typing the reason, saving, and the move appearing at the top of the history.](/work/account-ownership-and-commission-history/01-reassign-with-a-reason.mp4 "A move takes a name and a reason. Real screens, sample data.")

## Key decisions

**Ask for the reason at the moment of the change.** Two weeks later, nobody remembers. One sentence while the dialog is open saves a long conversation later.

![A dialog to change a customer's salesperson, with a name field and a required reason.](/work/account-ownership-and-commission-history/03-reason-for-change.webp "Two fields, both worth having later. Real screen, sample data.")

**Separate the opener from the owner.** Finding a customer and looking after one are different jobs. With one field for both, every transfer would take credit away from the person who won the account.

**Save the rate with the order.** Rates change. Each order line kept the commission rate that applied when it was placed, so an update changed future orders and left past ones as they were.

![Four ownership changes for one customer, newest first, each with both names, a date and a written reason.](/work/account-ownership-and-commission-history/02-assignment-history.webp "The full story of one account. Real screen, sample data.")

## Result

Anyone with access can open a customer and read its ownership from the first day. Super admins and customer service can move customers one by one or in groups, and each move explains itself.

## Credit

A colleague built the first salesperson module in 2024. I built the ownership history, the bulk transfers and the product commission rates on top of it.
