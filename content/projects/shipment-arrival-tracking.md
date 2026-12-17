---
title: "Knowing when a shipment will land"
period: "Apr to Jun 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "React", "Convex"]
summary: "Sea and air shipments in one list, with the first promised arrival date kept beside the latest one."
cover: /work/shipment-arrival-tracking/cover.webp
coverAlt: "A list of sea and air shipments, each with its carrier, its arrival date and how far the date has moved."
---

## The problem

A wholesaler buys goods that cross the ocean in containers or arrive by air. Every carrier has its own website and its own words for the same event. Staff opened those sites one at a time to answer one question: when will it land?

The date also moves. A carrier website shows the newest date and drops the old one, so a container that slipped by five days looks like one that was always due on Friday.

## What I built

I added shipment tracking to Invoisus, the workspace I had already built for this client. Staff enter a container, booking or air waybill number, and the system follows it from there.

- **One list for sea and air**, with the carrier, the status, the arrival date and the time of the last update.
- **Early or late at a glance.** Each shipment shows how many days its date has moved.
- **A full timeline** of every loading, departure and arrival, for anyone who needs the detail.
- **Filters and an Excel export**, plus a secure way for other systems to submit shipments.

![Silent clip: the shipment list, a filter for sea freight, then one container's route, arrival date and timeline.](/work/shipment-arrival-tracking/01-walkthrough.mp4 "From the whole list to one container. Real screens, sample data.")

## Key decisions

**Keep the first date forever.** The first arrival date is saved once and protected from later updates. The delay is then simple arithmetic between two dates, and the team can see which carriers keep their promises.

![Six shipments. One is delayed by 5 days, one is 2 days early and others are on time.](/work/shipment-arrival-tracking/02-shipment-list.webp "The delay sits under the date it changed. Real screen, sample data.")

**Give every carrier one vocabulary.** I mapped each carrier's wording onto a short set of statuses, from planned to delivered. The original wording stays available on the detail page.

**Plan for data that fails.** Shipment data comes from an outside service. A scheduled job refreshes shipments that are still moving and retries the ones that returned an error, and each row shows when it was last updated.

![One container's details, with its route, its revised arrival date and a timeline of events from newest to oldest.](/work/shipment-arrival-tracking/03-shipment-timeline.webp "Each event, where it happened and whether it is confirmed. Real screen, sample data.")

## Result

Staff have one page to check in place of a set of carrier websites, and a record of how every arrival date changed.

## Credit

I built the feature. A product colleague wrote the proposal with me and looked after the client relationship.
