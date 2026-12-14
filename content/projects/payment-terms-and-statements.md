---
title: "Payment terms and customer statements in one place"
period: "Apr to Jul 2024, extended through 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Node.js", "Prisma", "PostgreSQL", "React PDF"]
summary: "Moved credit terms, balances and monthly customer statements out of spreadsheets and into the supplier portal."
cover: /work/payment-terms-and-statements/cover.webp
coverAlt: "A customer statement in the supplier portal, listing each invoice, the credit used and the amount remaining."
---

## The problem

Restaurants rarely pay for food on the day it arrives. They buy on credit, and each one has its own agreement: 7 days, 30 days, or the end of the month.

At Farmio those agreements and balances lived in spreadsheets. To tell a customer what they owed, finance had to collect the invoices, subtract what had been paid and build the statement by hand.

## What I built

I made payment terms part of the customer record in the portal, and built balances and statements on top of them.

- **Terms.** Each customer has its own payment term and credit limit, and checkout follows them.
- **Balances.** The portal shows what a customer owes, what they have paid and how the balance got there.
- **Statements.** One button creates the month's statement. Finance reviews it, records the payment and exports a PDF.
- **Account history.** A second document covers any date range, for customers who want the full picture of invoices and payments.

![Silent clip of the portal: a customer's 30-day term, their list of monthly statements, one statement with its invoices, and the finished PDF.](/work/payment-terms-and-statements/01-term-to-statement.mp4 "From a customer's payment term to a finished statement. Real screens, sample data.")

![Statement SOA-401 with three invoices, showing the outstanding amount, the paid amount and the balance left on each invoice.](/work/payment-terms-and-statements/02-statement.webp "A statement adds up from its invoices. Real screen, sample data.")

## Key decisions

**Build the statement from its invoices.** A statement is a list of real invoices, and its total comes from them. When a payment or a credit note lands, the amount left on each invoice updates, and the statement follows. Finance has one set of numbers to check.

**Keep two documents for two questions.** A monthly statement answers "what should I pay now?". The account history answers "what happened between these dates?". Keeping them separate made each one short and easy to read.

**Let the customer record decide.** The payment term sits on the customer, so checkout, invoices and statements all read the same agreement. Changing it in one place changes it everywhere.

![The exported statement as a PDF, with the customer's details, three invoices, a breakdown by how late each amount is and the total outstanding.](/work/payment-terms-and-statements/03-statement-pdf.webp "The PDF a customer receives. Real document layout, sample data.")

## Result

Finance got one place for terms, balances and statements. The work became the base for later finance features: the payment ledger, bank-payment import, credit notes on invoices and statements that send themselves.

## Credit

I built this with contributions from Farmio's CTO, who also worked on the first statements.
