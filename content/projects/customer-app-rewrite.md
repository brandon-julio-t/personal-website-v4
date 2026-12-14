---
title: "Customer app rewrite"
period: "Nov 2024 to May 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "React Native",
    "Expo Router",
    "TypeScript",
    "NativeWind",
    "TanStack Query",
    "Zustand",
    "Sentry",
    "PostHog",
  ]
summary: "The restaurant ordering app, rebuilt with a simpler structure, smoother screens, notifications and crash reporting."
cover: /work/customer-app-rewrite/cover.webp
coverAlt: "Two phones running the ordering app. One shows the balance and upcoming orders, the other a product list with eggs added to the cart."
coverCaption: "The rebuilt ordering app."
---

## The problem

Farmio's first customer app let restaurants order from their phones. It also grew quickly, and by late 2024 it was hard to maintain. Adding a screen or changing a shared part took more care than it should.

The team also wanted better ways to reach customers and to learn of crashes: push notifications and crash reports.

## What I built

A colleague and I rebuilt the app from an empty project.

- **Structure that matches the app.** With Expo Router, each screen is a file, so the folder reads like a map of the product.
- **One set of components** for buttons, cards, inputs and sheets, styled the same way as the web portals.
- **The full ordering journey**: home, products, cart, checkout, order history, invoices, complaints and delivery addresses.
- **Push notifications** when an order is scheduled, changed or delivered.
- **Crash reporting and usage tracking**, so problems reach the team directly.

![Silent 14-second clip. A restaurant checks its balance and upcoming orders, adds eggs and rice, opens the cart and reads an order notification.](/work/customer-app-rewrite/01-reorder.mp4 "From the home screen to a full cart. Real screens, sample data.")

## Key decisions

**Rewrite, with a clear boundary.** The server already worked, so the rewrite stayed inside the app. Prices, orders and invoices kept coming from the same place as the web portals, with the same rules.

**Open on what a kitchen needs today.** The home screen leads with the outstanding balance and the next deliveries. Ordering more is one tap from there.

![Four phone screens: home, product list, shopping cart and notifications.](/work/customer-app-rewrite/02-screens.webp "Four screens from the rebuilt app. Real screens, sample data.")

**Let the server own the data.** Screens ask for what they need and keep a short-lived copy. After an order, the cart and order list refresh themselves from the server.

**Use familiar styling.** We used the same Tailwind-based approach on mobile and web, so what an engineer knows on one carries over to the other.

## Result

The new app shipped for iOS and Android. It covered the whole ordering journey in a codebase both of us could change with confidence.

## Credit

A colleague and I built the app as equal partners. Farmio's CTO also contributed.
