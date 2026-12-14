---
title: "Credit limits that speak up before the order ships"
period: "Jan to Jun 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Slack"]
summary: "Every new order is checked against the customer's credit limit, and staff are warned before a customer goes over."
cover: /work/credit-limits/cover.webp
coverAlt: "An order in the portal, cancelled automatically with the reason Credit limit exceeded."
---

## The problem

Selling on credit means trusting customers to pay later. A credit limit sets how far that trust goes.

A limit only protects the business if someone checks it at the right moment. Orders arrive at night, through chat, through the portal and from staff. By the time a person noticed that a customer was over the limit, the food was already delivered.

## What I built

- **A check on every order.** The system adds the new order to what the customer already owes and compares the total with the limit. An order that goes over is cancelled with the reason on record.
- **Early warnings.** Staff get a message as a customer gets close to the limit, while there is still time to collect a payment or agree a higher one.
- **Daily checks.** Every account is reviewed once a day, so a problem shows up even when no order comes in.
- **Temporary suspension.** Staff can pause a customer and lift the pause later. Open orders are handled at the same time.

![Silent clip: a customer's limit and its history, a change from SGD 4,000 to SGD 5,000 with a written reason, the updated history, and an order cancelled because the limit was exceeded.](/work/credit-limits/01-limit-in-action.mp4 "Changing a limit, and an order stopped by one. Real screens, sample data.")

## Key decisions

**Check at the moment of ordering.** Every channel creates orders through the same code, so I put the check there. An AI order at midnight follows the same rule as one typed by staff.

![Order HF-10483, cancelled, with the reason "Credit limit exceeded" above the products and total.](/work/credit-limits/02-order-stopped.webp "The order is kept, with the reason it was stopped. Real screen, sample data.")

**Keep the stopped order.** A cancelled order stays in the system with its products and reason. If finance agrees to raise the limit, staff can bring it back instead of asking the customer to order again.

**Give every change a reason.** Raising a limit is a decision about money. The portal records the old limit, the new one, who changed it and why.

![A customer's credit limit of SGD 5,000 with a history of increases, each with a date, a person and a written reason.](/work/credit-limits/03-limit-history.webp "Each change keeps its reason. Real screen, sample data.")

## Result

A limit became a rule that applies to every order. This was the groundwork for the automatic order pauses described in [finance automation](/work/finance-automation).

## Credit

I built the checks, the alerts and the suspensions.
