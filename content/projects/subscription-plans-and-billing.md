---
title: "Subscription plans and billing"
period: "Oct 2023 to Jan 2024"
role: "Software Engineer at Farmio"
stack: ["Next.js", "React", "Node.js", "Prisma", "PostgreSQL", "Stripe"]
summary: "Plans, customer limits and monthly invoices that let Farmio offer its portal to suppliers as a paid product."
cover: /work/subscription-plans-and-billing/cover.webp
coverAlt: "The subscription page in the supplier portal, with the monthly charge and a list of paid and unpaid invoices."
---

## The problem

Farmio's supplier portal started as a tool for its own business. The next step was to offer it to other suppliers and charge for it by the number of customers they manage.

That takes more than a price. The system has to know each supplier's limit, stop them at the right point, bill them every month and show them what they paid.

## What I built

I built the subscription feature from the database to the screens.

- **For suppliers:** a page that shows how many customer slots they have, how many are used and every past bill.
- **For Farmio's team:** an admin screen to set the rate and plan for each supplier.
- **In the background:** a monthly job that creates each bill, paid by card or PayNow.

![Silent 17-second clip: a supplier with 36 of 40 customer slots used raises the limit to 50, reviews the new monthly charge and opens the list of invoices.](/work/subscription-plans-and-billing/01-raise-the-limit.mp4 "Raising the customer limit. The original portal, sample data.")

## Key decisions

**Warn before the wall.** The page turns to a warning at 90% of the limit, so a supplier can upgrade before a new customer is turned away.

**Show the price at every step.** Changing the limit updates the monthly total right away. The supplier then reviews the new charge before choosing how to pay.

![A dialog for changing the customer limit to 50, showing the price per customer and a new monthly total.](/work/subscription-plans-and-billing/02-change-the-limit.webp "The new total appears before anything is charged. The original portal, sample data.")

**Enforce the limit in one place.** A supplier can add customers one at a time or import a whole list. I put the check on the server, so every route counts against the same limit, and wrote a script that recounts each supplier's customers and corrects the stored number.

**Let special deals win.** When Farmio's team agrees a custom rate with a supplier, the next upgrade uses that rate automatically.

![The invoice tab with total, customer and early-withdrawal charges above a table of monthly invoices.](/work/subscription-plans-and-billing/03-charges-and-invoices.webp "Each month has its own invoice. The original portal, sample data.")

## Result

Farmio could set a plan, enforce it and bill for it from start to finish inside its own product. Suppliers managed their plan in one portal, and Farmio's team managed the rates in the other.

## Credit

I built the database, billing job, supplier pages and admin screens.
