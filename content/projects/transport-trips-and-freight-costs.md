---
title: "One truck, many loads, and a cost for each"
period: "Nov to Dec 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Trips link a shared truckload and its freight bill to the purchases, stock transfers and customer orders on board."
cover: /work/transport-trips-and-freight-costs/cover.webp
coverAlt: "A transport trip in the portal with its freight split into inbound, transfer and outbound shares."
---

## The problem

A food supplier rarely fills a truck with one thing. The same truck collects eggs from a farm, moves oil between two warehouses and drops rice at a restaurant on the way back.

The haulage company sends one bill. The portal knew about the purchase, the transfer and the order, but nothing joined them to the truck. So nobody could say what it cost to move a particular tray of eggs.

## What I built

I added trips to the supplier portal. A trip has a date, a transport company and a list of products, and each product comes from a document that already exists.

- **Three kinds of source.** Purchases, stock transfers and customer orders can share a trip.
- **Split loads.** Part of a purchase can travel today and the rest tomorrow.
- **Real outcomes.** Staff record what was carried, what was delivered and what fell short, with the reason and supporting files.
- **Freight shares.** Each product takes a share of the truck's cost, marked as estimated, quoted or actual. Actual shares link back to the approved expense.

![Silent clip: open a shared truck, see a purchase, an order and a transfer on it, view each one's freight share, then the delivery record for four broken trays.](/work/transport-trips-and-freight-costs/01-follow-a-shared-truck.mp4 "From the truck to each load's cost. Real screens, sample data.")

## Key decisions

**Link to documents instead of copying them.** A trip line points at the purchase, transfer or order it came from. When a customer changes an order, the planned trip follows.

![A trip with three product lines, each linked to its purchase order, customer order or stock transfer.](/work/transport-trips-and-freight-costs/02-trip-products.webp "Each line opens the document behind it. Real screen, sample data.")

**Keep inbound and outbound freight apart.** Bringing stock in is part of what the stock costs. Sending it out is part of serving a customer. Mixing them would blur both numbers, so every share says which one it is.

![A freight page with SGD 180 inbound, SGD 72 for an internal transfer and SGD 48 outbound, each with the basis for its share.](/work/transport-trips-and-freight-costs/03-freight-shares.webp "One SGD 300 quote, split by pallet space. Real screen, sample data.")

**Corrections add to the record.** When someone fixes a delivered quantity, the earlier confirmation stays in the history with its evidence.

![A confirmation history entry: 120 trays carried, 116 delivered, 4 short, with the note "Signed delivery note, 4 trays broken".](/work/transport-trips-and-freight-costs/04-confirmation-history.webp "Who confirmed it, when and why. Real screen, sample data.")

## Result

A freight bill can now be followed from the expense to the trip, and from the trip to each purchase, transfer and order it served. The portal shows how much of a bill still has to be assigned, so finance can see when a truck is fully accounted for.

## Credit

I built the trips, the freight shares and the screens. Operations and finance colleagues explained how shared trucks work in practice.
