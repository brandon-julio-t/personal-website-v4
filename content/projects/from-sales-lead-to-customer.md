---
title: "From a won lead to a customer account, typed once"
period: "Aug to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "Effect", "PostgreSQL", "Convex", "OpenClaw"]
summary: "When sales marks a lead as won, its details become a customer account, and a repeated event never creates a second one."
cover: /work/from-sales-lead-to-customer/cover.webp
coverAlt: "A lead being marked as won in the lead portal, in front of the matching customer account in the supplier portal."
---

## The problem

Farmio's salespeople work in a lead portal. The company runs on a separate supplier portal, where customers have addresses, payment terms and orders.

Winning a customer meant typing the same details again in the second system. That is slow on a busy day, and it is how one restaurant ends up with two accounts: two sets of invoices, two balances and a confused customer.

## What I built

A colleague built the lead portal. I built the handover between the two systems.

- **A secure event.** Marking a lead as won sends an authenticated message to the supplier portal at that moment.
- **A check before creating.** An AI assistant looks for an existing account and researches missing details, then creates or links the right one.
- **A link in both directions.** The lead remembers its customer account, and the account records who opened it.
- **A place for doubtful cases.** A lead with unclear details is held for a person, with the reason written down.

![Silent clip: a salesperson opens a lead and marks it as won, the customer account appears in the supplier portal, and a repeated event leaves one account.](/work/from-sales-lead-to-customer/01-won-lead-to-account.mp4 "Two real systems, one set of details. Real screens, sample data.")

## Key decisions

**Expect every message twice.** Networks retry, and a message can arrive again after it has already worked. Each lead can be claimed once, and the first claim locks it. In the demo behind these screens, I sent the same event twice: the first was accepted and the second was refused.

**When unsure, look before creating.** If the connection drops halfway, the system can't know whether the account was created. It looks up the recorded attempt first, and never answers doubt by making another account.

![A lead's stage menu in the lead portal, with Won highlighted under Outcomes.](/work/from-sales-lead-to-customer/02-mark-as-won.webp "Sales changes one field. The handover does the rest. Real screen, sample data.")

**Let sales stay in their tool.** The person who won the deal changes the stage and carries on. The result, or the question that needs an answer, comes back to the sales team.

![A customer account with category, payment terms, credit limit, salesperson and company details.](/work/from-sales-lead-to-customer/03-customer-account.webp "The account on the other side. Real screen, sample data.")

## Result

Won leads from Singapore and Hong Kong now follow one handover into the supplier portal. One lead maps to one customer, however many times the event arrives.

## Credit

A colleague designed and built the lead portal. I built the handover, its protection against repeats and the onboarding instructions for the assistant.
