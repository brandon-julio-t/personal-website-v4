---
title: "Delivery planning and the driver app"
period: "May 2024 to Dec 2025, with later improvements"
role: "Senior Software Engineer, then Staff Software Engineer. Co-built."
stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Leaflet", "drag-and-drop tools", "VROOM", "Vehicle routing (VRP)"]
summary: "One planning board, map and phone screen for a food supplier's deliveries, cash collections and pickups."
results:
  - "Daily packing-note preparation went from 30-40 minutes to 5: SGD 4K+ a year in modeled time"
  - "Deliveries, cash collections and pickups moved onto one board that planners and drivers share"
  - "Jobs can be assigned in one step from each driver's area and vehicle capacity"
order: 7
cover: /work/delivery-planning-and-driver-app/close-up.webp
coverAlt: "A map of Singapore with delivery stops coloured by driver, beside the driver's phone screen with the order and a Confirm delivery button."
---

## The problem

Farmio supplies food to restaurants in Singapore and Hong Kong. Every evening someone has to decide which driver takes which stops the next day.

When I started on this, planners grouped stops largely from memory, and the list of postal codes behind each route lived in code. Changing a route meant asking an engineer. Deliveries, cash collections and pickups were tracked in separate places, so nobody could see a driver's whole day. The logistics team also edited and printed packing papers by hand every night.

## What I built, and the decisions behind it

**Routes the team could edit.** In 2024 I moved route areas out of code and into an editor. Planners could set which postal codes belonged to a route, see the stops on a map and drag them between routes. I also added delivery history, so a later change to a route did not rewrite what had happened on an earlier day.

**One kind of job.** In early 2025 I designed a shared task record. A delivery, a cash collection and a pickup each became a task with a place, a date and a driver. Scheduling an order created its task automatically.

That decision made the rest simpler. The planning board is a column per driver with a map beside it, and it works the same way for every kind of job. Planners can select several tasks and move them together.

![Silent 24-second screen recording. A planner opens Adam's list, keeps three stops selected, moves them to Bea and saves. The stops change colour on the map.](/work/delivery-planning-and-driver-app/planning-board.mp4#demo "Moving three stops from one driver to another in a single step.")

**A phone screen for real conditions.** Drivers see their own tasks, upload proof and finish the job from their phone. I first built photo upload and completion as one action. Drivers often had a poor connection at the door, so I split them into two steps. A slow photo no longer stood in the way of the rest of the work.

![Three phone screens: a stop with its products and delivery note, the delivery photo uploaded, and the final check before confirming.](/work/delivery-planning-and-driver-app/driver-phone.webp#demo "The driver adds a photo first, then confirms the delivery.")

A fellow engineer built much of the driver side with me, including the cash balance that shows what each driver is holding.

**Packing papers in one click.** A colleague wrote the first automated packing note. I added bulk export and grouping by driver, so the team could download a whole night's documents together.

**A route optimizer, and the call to remove it.** In May 2025 I connected VROOM, an open-source routing engine, to the board. It suggested an order for each driver's stops, and the planner saw the new route animate on the map before choosing to save it.

In June 2026 I removed it, so the board stays simple and easy to maintain.

![A tangled eight-stop route becomes a tidier one on an invented map. A badge says Retired in 2026.](/work/delivery-planning-and-driver-app/route-preview-retired-2026.mp4#sample "Route suggestions used VROOM, an open-source routing engine. I removed the feature in June 2026, so this one is a drawing.")

**Automatic assignment that stayed.** In November 2025 I added something plainer. Each driver has areas they cover, a load limit and a maximum number of stops. One button gives every unassigned job to a matching driver with room and leaves the planner's existing choices alone. Anything that fits nobody stays visible for a person to decide.

This one is still in use. It follows the way planners already think: who knows the area, and who has space.

![Silent 21-second screen recording. One button assigns 22 of 24 jobs and the map markers change from black to each driver's colour. Two jobs stay unassigned.](/work/delivery-planning-and-driver-app/automatic-assignment.mp4#demo "One button assigns 22 jobs by area and capacity, and leaves 2 for a person.")

## Results

- Preparing the nightly packing notes went from 30-40 minutes to 5. It was in daily use that same month, and several of us built it. SGD 4K+ a year in modeled time, at 25 minutes saved each delivery day.
- Planners and drivers now work from the same list, covering deliveries, collections and pickups.
- Planners can change areas, drivers and capacity themselves.

## What I learned

Automatic assignment stayed because it solves the job planners do every evening. Watching how people work after launch tells me what to build next.

## What I'd do next

- Show a planner why a job was left unassigned: no driver covers the area, or the van is full.
- Let drivers see their next stop on the map without leaving the task.

## Credit

I built the route editor, the task model, the planning board, automatic assignment and the optimizer integration. A fellow engineer co-built the driver app and driver cash tracking. Another engineer wrote the first packing note. The CTO contributed to the routing work, and a product colleague studied how the logistics team worked and helped them adopt it.
