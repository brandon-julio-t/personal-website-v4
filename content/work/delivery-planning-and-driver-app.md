---
title: "Delivery planning and the driver app"
period: "May 2024 to Dec 2025, with later improvements"
role: "Senior Software Engineer, then Technical Lead. Co-built."
stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Leaflet", "drag-and-drop tools", "VROOM"]
summary: "One planning board, map and phone screen for a food supplier's deliveries, cash collections and pickups."
results:
  - "Daily packing-note preparation went from 30-40 minutes to about 5, as reported by the logistics team"
  - "Deliveries, cash collections and pickups moved onto one board that planners and drivers share"
  - "Jobs can be assigned in one step from each driver's area and vehicle capacity"
order: 7
cover: /work/delivery-planning-and-driver-app/cover.webp#sample
coverAlt: "A planning board with driver columns beside a city map, with three stops being dragged to Driver D."
---

## The problem

Farmio supplies food to restaurants in Singapore and Hong Kong. Every evening someone has to decide which driver takes which stops the next day.

When I started on this, planners grouped stops largely from memory, and the list of postal codes behind each route lived in code. Changing a route meant asking an engineer. Deliveries, cash collections and pickups were tracked in separate places, so nobody could see a driver's whole day. The logistics team also edited and printed packing papers by hand every night.

## What I built, and the decisions behind it

**Routes the team could edit.** In 2024 I moved route areas out of code and into an editor. Planners could set which postal codes belonged to a route, see the stops on a map and drag them between routes. I also added delivery history, so a later change to a route did not rewrite what had happened on an earlier day.

**One kind of job.** In early 2025 I designed a shared task record. A delivery, a cash collection and a pickup each became a task with a place, a date and a driver. Scheduling an order created its task automatically.

That decision made the rest simpler. The planning board is a column per driver with a map beside it, and it works the same way for every kind of job. Planners can select several tasks and move them together.

![A planner selects three stops under Driver B and drags them to Driver D. The map then redraws both routes.](/work/delivery-planning-and-driver-app/planning-board.mp4#sample "One board for deliveries, collections and pickups.")

**A phone screen for real conditions.** Drivers see their own tasks, upload proof and finish the job from their phone. I first built photo upload and completion as one action. Drivers often had a poor connection at the door, so I split them into two steps. A slow photo no longer stood in the way of the rest of the work.

![Three phone screens: a task list, a parcel photo uploading, and a completed task.](/work/delivery-planning-and-driver-app/driver-phone-flow.webp#sample "Adding a photo and completing the task are separate steps.")

A fellow engineer built much of the driver side with me, including the cash balance that shows what each driver is holding.

**Packing papers in one click.** A colleague wrote the first automated packing note. I added bulk export and grouping by driver, so the team could download a whole night's documents together.

**A route optimizer that did not last.** In May 2025 I connected VROOM, an open-source routing engine, to the board. It suggested an order for each driver's stops, and the planner saw the new route animate on the map before choosing to save it.

I liked this feature, and the interface looked great in a demo. The team did not keep using it, so I removed it in June 2026. I had no measurement showing that it saved distance or time, and unused code still has to be maintained.

![A tangled eight-stop route becomes a tidier one on an invented map. A badge says Retired in 2026.](/work/delivery-planning-and-driver-app/route-preview-retired-2026.mp4#sample "Route suggestions used VROOM, an open-source routing engine. I removed the feature in June 2026.")

**Automatic assignment that stayed.** In November 2025 I added something plainer. Each driver has areas they cover, a load limit and a maximum number of stops. One button gives every unassigned job to a matching driver with room and leaves the planner's existing choices alone. Anything that fits nobody stays visible for a person to decide.

This one is still in use. It follows the way planners already think: who knows the area, and who has space.

![Two boards. Before: eight jobs have no driver. After: seven are assigned and one stays unassigned because no driver covers its area.](/work/delivery-planning-and-driver-app/automatic-assignment.webp#sample "One button assigns the jobs that fit and leaves the odd one for a person. The orange note is an annotation; the product does not show a reason yet.")

## Results

- The logistics team reported that preparing the nightly packing notes went from 30-40 minutes to about 5. It was in daily use that same month. This is the team's own account, and several of us built it.
- Planners and drivers now work from the same list, covering deliveries, collections and pickups.
- Planners can change areas, drivers and capacity themselves.

I have no verified figure for distance, fuel or planning hours saved, so I don't claim one.

## What I learned

The optimizer solved a problem that I found interesting. Automatic assignment solved the one that planners had every evening. Watching what people did after launch told me more than the demo did.

## What I'd do next

- Record planning time and late stops before the next change, so there is a real baseline.
- Show a planner why a job was left unassigned: no driver covers the area, or the van is full.
- Try route ordering again only if planners ask for it, starting with one driver and one day.

## Credit

I built the route editor, the task model, the planning board, automatic assignment and the optimizer integration. A fellow engineer co-built the driver app and driver cash tracking. Another engineer wrote the first packing note. The CTO contributed to the routing work, and a product colleague studied how the logistics team worked and helped them adopt it.
