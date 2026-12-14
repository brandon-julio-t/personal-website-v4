---
title: "Staff roles and the first driver view"
period: "Mar to Apr 2024"
role: "Software Engineer at Farmio"
stack: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL"]
summary: "Each person sees the part of the portal they need, and drivers land directly on the day's deliveries."
cover: /work/staff-roles-and-driver-view/cover.webp
coverAlt: "A list of staff with their roles, and a driver's phone showing a delivery stop."
---

## The problem

Everyone who signed in to Farmio's supplier portal saw the same thing: the full menu, the analytics and the customer records.

For a driver, that was the wrong screen twice over. It showed business figures they had no use for, and it hid the one thing they needed, which was the next address.

## What I built

I added roles to the portal, then used the first one to give drivers their own view.

![Silent 18-second clip: a staff list with roles, choosing a role for a new person, the sales menu, and a driver confirming a delivery on a phone.](/work/staff-roles-and-driver-view/01-one-portal-by-role.mp4 "One portal, shaped by role. Real screens, sample data.")

A driver who signs in lands on today's deliveries. Stops are grouped by area, and each one shows the address, the products and the order total. The rest of the portal stays out of the way.

## Key decisions

**Write each rule once.** A role is a short list of what it may see and do. The menu, the buttons and the server all read the same list, so a hidden button is also a blocked request.

![Adding a user in the portal, with a list of roles: customer service, driver, inventory assistant, external logistics, logistics, sales and super admin.](/work/staff-roles-and-driver-view/02-choose-a-role.webp "Choosing a role for a new person. Real screen, sample data.")

**Make it easy to assign.** Farmio's team picks a role when adding a person and can change it later. The staff list shows each role beside the name, so access is never a mystery.

**Start with drivers.** They had the clearest need and the smallest list of permissions. It proved the design on one role before any other team depended on it.

**Open on the work.** A driver shouldn't need to find a menu while standing beside a van. I removed the dashboard from their view and made the day's deliveries the first screen.

![Two phone screens: a delivery stop with address, time window, note and products, and the step to confirm the delivery.](/work/staff-roles-and-driver-view/03-driver-screens.webp "A driver's stop in today's portal. Real screens, sample data.")

## Result

The portal went from one view for everyone to a view per role. That foundation now serves customer service, drivers, inventory, logistics and sales, and the driver page grew into the [driver app](/work/delivery-planning-and-driver-app).

![The portal as a salesperson sees it, with a menu for retailers, orders, invoices and cash collection.](/work/staff-roles-and-driver-view/04-sales-menu.webp "The same portal for a salesperson. Real screen, sample data.")

## Credit

I built the role system and the first driver view.
