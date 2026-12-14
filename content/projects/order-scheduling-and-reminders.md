---
title: "Orders that schedule themselves, and a reminder before the cut-off"
period: "Jul to Aug 2024"
role: "Senior Software Engineer at Farmio"
stack:
  ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Job queues", "WhatsApp"]
summary: "Routine orders are confirmed each night, and customers get a reminder while there is still time to order."
cover: /work/order-scheduling-and-reminders/cover.webp
coverAlt: "A standing order in the portal: eggs and rice delivered every Monday, Wednesday and Friday."
---

## The problem

A food supplier's evening is a race. Orders have to be confirmed before the cut-off so the warehouse can pack and the drivers can leave early the next morning.

Staff confirmed routine orders one by one. They also messaged customers who usually order but hadn't yet, because a forgotten order means an empty kitchen the next day.

## What I built

**Nightly scheduling.** Each night the system takes the orders that came in before the supplier's cut-off time and schedules them. A supplier turns this on in its profile and sets its own cut-off.

**Reminders.** Every afternoon, before the cut-off, the system messages customers who still have time to order.

**Notification settings.** Each contact at a restaurant chooses which messages they want, such as orders, invoices or payments. The messages use the customer's preferred language.

![Silent clip: a list of standing orders with their delivery days, one order's products and schedule, and the supplier's auto-schedule setting being turned on.](/work/order-scheduling-and-reminders/01-standing-orders.mp4 "From a standing order to automatic scheduling. Real screens, sample data.")

A colleague built standing orders at the same time, which repeat a customer's usual order on chosen days. The two features meet here: standing orders create the order, and the scheduler confirms it.

![Five standing orders, each with its customer, store and the delivery days marked from Monday to Sunday.](/work/order-scheduling-and-reminders/02-standing-orders.webp "Each customer has its own delivery days. Real screen, sample data.")

## Key decisions

**Make it a switch.** Suppliers work in different ways, so scheduling is a setting they own. A supplier who wants to check every order keeps doing so.

**Let contacts choose their messages.** The owner cares about invoices, and the chef cares about orders. Sending each person only what they need keeps the messages useful.

![Notification settings for a customer's contact, with a language choice and separate switches for invoice, order and payment messages.](/work/order-scheduling-and-reminders/03-notification-settings.webp "Each contact picks their topics and language. Real screen, sample data.")

**Give each job its own queue.** Scheduling, reminders and other messages run separately. A large batch of messages never holds up the orders.

## Result

Routine orders are ready for the warehouse without anyone clicking through them, and customers hear from us in time to order. Together with standing orders, this became part of the move away from orders typed by hand.

## Credit

I built the scheduler, the reminders and the notification settings. Standing orders were built by a colleague.
