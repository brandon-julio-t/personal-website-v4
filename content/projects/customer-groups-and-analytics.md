---
title: "Knowing who you sell to"
period: "Oct 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Customers sorted by type, size and cuisine, so teams can compare them and see which groups buy what."
cover: /work/customer-groups-and-analytics/cover.webp
coverAlt: "A table of customers grouped by business type, size and cuisine, with counts for each group."
---

## The problem

"How are our cafes doing?" sounds like a simple question. To answer it, the system has to know which customers are cafes.

Our customer list had names and addresses. The knowledge of who was a noodle stall, a hotel kitchen or a small chain lived with the salespeople who visited them. Each team sorted customers its own way, so two reports on the same question disagreed.

## What I built

I gave every customer a shared description with a few levels: the kind of business, how many stores it has and what it cooks. On top of that I built an analytics page in the supplier portal.

It shows how many customers are in each group, how many are active, what they spend each month and how they pay. From a group, staff can open the customers inside it.

![Silent clip: customers grouped by type, then activity and revenue for each group, then the list of customers behind the numbers.](/work/customer-groups-and-analytics/01-walkthrough.mp4 "From groups to the customers inside them. Real screens, sample data.")

## Key decisions

**Put the people who know in charge.** The sales teams classified their own customers through a bulk import. Unclear cases carry a note and a review flag, and a person settles them.

**Count each customer once.** A restaurant can appear under its type, its size and its cuisine. The page separates those views, so a reader never adds the same customer twice, and each column has a plain definition one click away.

![Customer counts by business type, size and cuisine.](/work/customer-groups-and-analytics/02-customers-by-type.webp "Each level has its own rows. Real screen, sample data.")

**Use only costs we know.** Profit by group draws on orders with complete costs. That keeps a missing price from looking like a high margin, and shows teams which costs to fill in next.

**Leave room for working groups.** Some groups exist for a job, such as everyone who gets a Friday delivery. Staff can create those in seconds, separate from the shared classification.

![Three groups made by staff: new this quarter, Friday deliveries and city cafes.](/work/customer-groups-and-analytics/03-customer-groups.webp "Groups for everyday work. Real screen, sample data.")

## Result

Teams in both markets now describe customers with one vocabulary and compare them on one page. Staff can also ask Kokopilot, our data assistant, for more detail straight from that page.

## Credit

I built the classification, the import and the analytics. The sales teams in Singapore and Hong Kong classified the customers.
