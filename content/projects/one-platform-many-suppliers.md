---
title: "One platform for many suppliers"
period: "Nov 2024 to Mar 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "BullMQ", "WhatsApp"]
summary: "Settings, message routing, queues and time zones moved out of shared assumptions, so each supplier runs on its own."
cover: /work/one-platform-many-suppliers/cover.webp
coverAlt: "The supplier portal with a menu open for switching between two suppliers, Harbourline and Peakline."
coverCaption: "Two suppliers on one platform."
---

## The problem

Farmio's platform grew up around one supplier in Singapore. That assumption sat in many small places: a spreadsheet of people allowed to message the ordering assistant, one shared queue for outgoing messages, one fixed company ID, and dates that assumed Singapore time.

Adding a second supplier would have mixed their messages, alerts and delivery dates.

## What I built

I worked through the assumptions one at a time, in nine releases.

- **Settings in the database.** Staff access and known customers moved from spreadsheets to records that belong to a supplier.
- **Routing by the number that received the message.** The system works out the supplier from the signed-in WhatsApp number and looks up the customer from there.
- **Alerts per supplier.** Each supplier has its own list of places to notify, such as chat channels, email and webhooks.
- **One queue per supplier.** A slow job for one no longer delays another.
- **A time zone per supplier**, used in date pickers, delivery dates and every date the server writes.

![Silent 14-second clip. A manager switches from a Singapore supplier to a Hong Kong supplier, and the orders, customers and currency change.](/work/one-platform-many-suppliers/01-switch-supplier.mp4 "The same portal, opened as two different suppliers. Real screens, sample data.")

## Key decisions

**Let the message say who it belongs to.** Asking each feature to pass a supplier ID invites someone to forget. The receiving number is always known, so I made it the starting point for everything that follows.

![Diagram: a customer message arrives, the system looks up which supplier owns the number, and the work goes to that supplier's own queue and team.](/work/one-platform-many-suppliers/03-routing.webp "The receiving number decides which supplier handles a message.")

**Use the supplier's day.** "Deliver on Friday" means Friday where the supplier is. A manager travelling abroad should see the same date as the warehouse. The profile page shows the device, supplier and UTC clocks together, so anyone can check.

![The profile page showing three clocks: the user's device in London, the supplier eight hours ahead, and UTC.](/work/one-platform-many-suppliers/02-time-zones.webp "Dates follow the supplier's clock, wherever the user is. Real screen, sample data.")

**Move in small steps.** Live orders ran through this code every day. Each release replaced one assumption and kept the rest working.

## Result

A supplier became a record in the system instead of a fact built into the code. Farmio opened its Hong Kong business on the same platform in December 2025, with its own currency, numbers and team.

## Credit

I designed and built the changes. Farmio's CTO reviewed the releases and ran the servers.
