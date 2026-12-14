---
title: "Hong Kong launch planning"
period: "Oct 2025"
role: "Senior Software Engineer at Farmio"
stack: ["Architecture", "Planning", "TypeScript", "PostgreSQL"]
summary: "A map of everything that had to change before one Singapore platform could serve a second market."
results:
  - "Mapped 10+ areas before the launch"
  - "SGD 5K+ in modeled rework avoided, at 3 days for each late fix"
cover: /work/hong-kong-launch-planning/cover.webp
coverAlt: "The supplier portal's order list in Traditional Chinese, with amounts in Hong Kong dollars."
coverCaption: "The Hong Kong side of the portal today."
---

## The problem

In October 2025, Farmio was preparing to open in Hong Kong. The platform had been built for Singapore, and a second market changes more than the language. Tax works differently, customers pay in other ways, and an address has another shape.

Teams needed to know what had to be ready, who it depended on and what could wait.

## What I did

I led the technical plan. I went through the platform and the daily work of each team, and listed what assumed Singapore. The result was a readiness list that covered 13 areas, from tax and currency to payments and delivery.

![Thirteen areas in three groups. Money: currency, tax, payment methods, bank accounts, e-invoicing rules. Customers: WhatsApp number, AI language, customer chat inbox, credit insurance. Operations: delivery routing, inventory, time zones, local hiring.](/work/hong-kong-launch-planning/02-areas.webp "The areas in the readiness plan.")

## Key decisions

**Cover the whole life of an order.** The list runs from the first message to the final payment: which WhatsApp number the customer writes to, which language the AI replies in, how a driver is routed, which bank account appears on the invoice and how tax is charged. Each of these had a Singapore answer built in.

**Include what software can't solve.** Local hiring, insurance and bank accounts sit outside the code, but the launch depended on them. Having them on the same list kept business and engineering working to one plan.

**One platform, with differences as settings.** A copy of the system for Hong Kong would have been quick to start and expensive to live with. I chose to keep one platform and make each difference belong to the supplier. The earlier work on [separating suppliers](/work/one-platform-many-suppliers) made that possible.

![Silent 13-second clip. The Hong Kong supplier's orders appear in HKD, a user changes the language to Traditional Chinese, and the customer list follows.](/work/hong-kong-launch-planning/01-second-market.mp4 "One platform, in a second market. Real screens, sample data.")

## Result

The plan mapped 10+ areas before the launch and gave each team a shared starting point. Finding them early avoided a modeled SGD 5K+ of rework. Engineering began the build from it in November, with translations, separate WhatsApp numbers and local payment details. Farmio Hong Kong took its first customer order in December 2025, on the same platform as Singapore.

![The portal's language menu with five languages, beside a customer list in Traditional Chinese with credit limits in HKD.](/work/hong-kong-launch-planning/03-portal.webp "Language and currency in the portal today. Real screens, sample data.")

## Credit

I led the technical plan. Farmio's leadership set the market strategy.
