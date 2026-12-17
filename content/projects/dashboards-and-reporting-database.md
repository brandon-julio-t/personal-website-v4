---
title: "Reports that leave the ordering system alone"
period: "Feb to Jun 2026"
role: "Staff Software Engineer at Farmio"
stack:
  [
    "Metabase",
    "Amazon Redshift",
    "Amazon Aurora PostgreSQL",
    "AWS zero-ETL",
    "SQL",
  ]
summary: "Business reports moved to their own database, so a heavy question no longer competes with someone placing an order."
results:
  - "Reports read a separate copy that runs less than 30 seconds behind live data"
cover: /work/dashboards-and-reporting-database/cover.webp
coverAlt: "A Metabase dashboard with orders this month, units, on-time deliveries and orders by week and area."
---

## The problem

A report that reads a year of orders asks a lot of a database. An order being placed asks for very little, but it needs the answer now.

At Farmio, both questions went to the same database. A big report could slow down the people taking orders. The old analytics tool had also started to fail, so teams needed a new place to find their numbers.

## What I built

- **A second database for reports.** AWS copies changes from the main PostgreSQL database to Amazon Redshift, which is designed for reading large amounts of data.
- **Metabase for the whole company.** Teams open dashboards, filter them and ask new questions without waiting for an engineer.
- **Charts inside the portal.** Staff see the reports for their own work without another login, and each person's access is checked before a chart loads.
- **Slow portal pages moved over.** Reports built into the product now read the copy too.

![Silent clip: orders and reports queue for one database, a second database is added, each gets its own path, then a real dashboard appears.](/work/dashboards-and-reporting-database/01-reports-read-a-copy.mp4 "Two kinds of work, two databases. Diagram, then a real Metabase screen with sample data.")

## Key decisions

**Let AWS move the data.** A nightly export would have left every report a day old, with scripts for us to maintain. I chose the managed copy, which stays within 30 seconds of the live data.

![Diagram: daily work uses the main database. Its data is copied in the background to a reporting database, which dashboards read.](/work/dashboards-and-reporting-database/03-two-databases.webp "Heavy reports read a copy.")

**Decide what must be live.** Creating an order and recording a payment use the main database. Trends, rankings and month-to-month comparisons use the copy. Each page has a clear answer to which one it reads.

**Keep the queries under review.** Report queries are stored with the code, with a note on what each number means. When two teams disagree on a figure, there is one definition to read.

![A dashboard with 1,755 orders, 7,062 units and 97.4% delivered on time, above charts of orders by week and by area.](/work/dashboards-and-reporting-database/02-daily-operations.webp "A daily operations dashboard. Real Metabase screen, sample data.")

## Result

Reports have their own database, their own tool and their own capacity. The people taking orders no longer share a queue with the people studying them, and the portal's customer analytics, credit scores and sales reports all grew from this base.

## Credit

I led the work: the data copy, the Metabase setup, the embedded charts and the move of existing reports. Business teams defined the numbers they needed.
