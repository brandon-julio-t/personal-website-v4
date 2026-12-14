---
title: "Customer portfolio view"
period: "May to Jun 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL",
    "Python",
    "Prophet",
    "FastAPI",
  ]
summary: "A view that shows which customers are growing and which are slowing down, with a demand forecast built alongside it."
cover: /work/customer-portfolio-view/cover.webp
coverAlt: "A table of customers sorted by change in monthly revenue, with the largest falls in red at the top."
coverCaption: "Customers sorted by change."
---

## The problem

A restaurant rarely announces that it is leaving. It orders a little less each week. With hundreds of customers, a salesperson notices the loud ones and misses the quiet decline.

The order data held the answer, but reading it meant asking an engineer for a report.

## What I built

A customer portfolio page in the supplier portal, inspired by the dashboards investors use to follow a portfolio. Each customer is a row, and the columns show how that customer is moving.

- **Revenue by week or month**, with the change in dollars and percent across five periods.
- **Context in the same row**: average order value, payment terms, credit limit, share of total revenue and last delivery date.
- **Filters and sorting on every measure**, plus an Excel export.

![Silent 13-second clip. The customer portfolio page opens by month, scrolls to the table, and is sorted so the customers with the biggest falls come first.](/work/customer-portfolio-view/01-find-who-is-slipping.mp4 "Finding the customers who need a call. Portal version of October 2025. Real screens, sample data.")

Alongside it, I researched next-day demand. A small Python service trained a forecasting model on past orders and Singapore holidays, checked it against held-back data, and showed the result on a page in the portal.

## Key decisions

**Sort by change.** The biggest customers are already well known. Sorting by the largest fall puts the next useful phone call at the top.

![The portfolio table with each customer's revenue this month, last month, and the change in dollars and percent.](/work/customer-portfolio-view/02-biggest-drops.webp "One row per customer, with five periods of history. Real screen, sample data.")

**Handle the awkward arithmetic.** A customer going from zero to 1,000 has no meaningful percentage. I treated new revenue, no change and real growth as separate cases, so a new customer never looks like an error.

**Do the work in the database.** One query calculates every period together. Changing the sort or a filter covers all customers, including those on later pages.

## Result

Managers could see every customer's direction on one page and filter it by salesperson. The idea lasted: the portal's current Customer analytics page answers the same question with customer types, payment behaviour and monthly revenue.

![Today's Customer analytics page, with filters for category, business type, scale and cuisine.](/work/customer-portfolio-view/03-today.webp "The view has since grown into Customer analytics. Real screen, sample data.")

## Credit

I designed and built the portfolio page and the forecast research.
