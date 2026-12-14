---
title: "Customer ordering app for iOS and Android"
period: "Oct 2023 to Mar 2024"
role: "Software Engineer at Farmio"
stack: ["React Native", "Expo", "TypeScript", "React Query", "Zustand", "Zod"]
summary: "A mobile app where restaurants browse products, place an order and repeat an old one."
cover: /work/customer-ordering-app/cover.webp
coverAlt: "Two phone screens from the app: an order sheet with quantities and a checkout with the full total."
---

## The problem

A chef orders the same things most weeks, usually standing up, with a phone in one hand. Farmio had a web portal, but a kitchen rarely has a computer.

The app had to make a long order quick to enter, show the exact total, and work on both iPhone and Android.

## What I built

I was the largest contributor in a team of four engineers. My parts were the ones closest to the order itself:

- The **order sheet**, product list and search.
- The **basket and checkout**, including tax and service charges.
- **Order editing**, and confirming or cancelling a draft.
- **Repeat order**, the order history and the home dashboard.
- **Account deletion**, which the app stores require.

![Silent 19-second clip: opening a supplier, typing three quantities into the order sheet, checking out and finding the Repeat Order button.](/work/customer-ordering-app/01-place-an-order.mp4 "Placing an order. The original app, sample data.")

## Key decisions

**One sheet instead of twenty pages.** A restaurant that knows what it wants shouldn't open each product. I rebuilt the ordering screen as a single list with a quantity box beside every item and a running subtotal at the bottom.

![Three phone screens: the home dashboard, the order sheet with quantities filled in, and the checkout with store, delivery day and products.](/work/customer-ordering-app/02-from-home-to-checkout.webp "Home, order sheet, checkout. The original app, sample data.")

**Ask the server for the total.** Prices, tax and charges are calculated in one place and sent to the phone. The app never does its own money math, so the amount at checkout matches the invoice.

**Make the second order the easy one.** Every delivered order has a Repeat Order button. One tap starts a new order with the same products.

![Order history on a phone, with a Repeat Order button under each delivered order.](/work/customer-ordering-app/03-repeat-an-order.webp "Past orders, ready to repeat. The original app, sample data.")

**Check every answer from the server.** The app validates the data it receives before showing it. A mismatch shows up in testing as a clear error instead of a broken screen.

## Result

The first production release went out in January 2024, three months after the project started. Repeat orders, tax support and account deletion followed by March.

## Credit

I was the largest contributor. Two colleagues built the sign-in, notifications, profile and early order screens, another engineer refreshed the design later in 2024, and the CTO handled much of the iOS release work.
