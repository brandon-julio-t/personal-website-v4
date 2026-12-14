---
title: "Real-time apps and team coaching"
period: "Aug to Oct 2025"
role: "Senior Software Engineer at Farmio"
stack: ["Convex", "Next.js", "TypeScript", "React"]
summary: "I championed Convex for products that update live, and coached a teammate in building with it."
results:
  - "Became the base for 3 new products within 3 months"
  - "SGD 10K+ in modeled engineering time, from live updates the 3 products got built in"
cover: /work/real-time-apps-and-team-coaching/cover.webp
coverAlt: "A shopper's checkout on a phone in front of the seller's order list, where the new order is already at the top."
coverCaption: "Two screens, updated together."
---

## The problem

People expect a screen to be current. A seller watching orders, or a team sharing an inbox, shouldn't need to press refresh.

Building that the usual way takes several extra parts: a message channel, code that decides who needs an update, and more code that keeps each screen's copy correct. For a new product with one or two engineers, that work competes with the product itself.

## What I did

In August 2025 I made the case for Convex, a backend where live updates are the default. I shared the reasoning with the engineering team and then backed it with working software.

- **A complete example.** I built an [online shop](/work/storefront-and-shop-admin) with live orders in two weeks, so the team could read real code.
- **Shared practices** for the team's engineers to follow.
- **Coaching through real work.** A teammate joined the next product. I reviewed their changes and we built it together.

![Silent 14-second clip. A shopper places an order on a phone, the order appears in the seller's open list with no refresh, and the seller changes its status.](/work/real-time-apps-and-team-coaching/01-live-order.mp4 "The seller's list updates by itself. Real screens, sample data.")

## Key decisions

**Choose it for new products.** Farmio's main platform runs on PostgreSQL and serves that work well. I recommended Convex where live updates are central and the product starts fresh.

![Diagram: a customer's order is saved in one transaction, the database knows which open screens read that data, and each of them receives the new result.](/work/real-time-apps-and-team-coaching/02-how-it-works.webp "Screens subscribe to the data they show.")

**Teach with a product people recognise.** Everyone understands a cart and an order. That left attention free for the new ideas: a query that stays open, and a change that is saved completely or not at all.

**Learn by shipping.** My teammate went straight into product work. Within three days of starting, they had a live chat screen sending real messages.

## Result

Convex became the base for 3 new products within 3 months: the shop, a [customer outreach product](/work/customer-outreach-product) and an [invoice checker](/work/ai-invoice-checker). All three update on screen as the data changes, which each product needed from its first day. Getting that built in, with no database to run, is SGD 10K+ in modeled engineering time.

![Timeline: an online shop on 1 August 2025, a customer outreach product on 15 August and an invoice checker on 22 September.](/work/real-time-apps-and-team-coaching/03-three-products.webp "Three products, started within two months of each other.")

## Credit

I championed the approach, wrote the examples and coached. Farmio's CTO had first pointed the team to Convex. My teammate became a main contributor to the outreach product.
