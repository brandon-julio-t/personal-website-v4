---
title: "Customer statements that send themselves"
period: "Oct 2024 to Jun 2026"
role: "Senior Software Engineer, then Staff Software Engineer at Farmio"
stack: ["TypeScript", "Node.js", "Effect", "PostgreSQL", "WhatsApp", "Email"]
summary: "Prepares and sends each customer's statement on schedule, based on their payment terms and time zone."
cover: /work/automatic-customer-statements/cover.webp
coverAlt: "A statement of account document with three invoices and the total outstanding."
---

## The problem

A statement tells a customer what they owe and when to pay it. It only helps if it arrives on time.

Finance prepared statements by hand: pick the customers due that day, create each document, check it and send it. Customers pay on different cycles, so there was always another batch coming. The work grew with every new customer.

## What I built

I built it in stages, each one taking more of the work off finance.

1. **October 2024.** A scheduled job that creates the statements and their PDFs.
2. **March 2025.** A page where finance picks customers, edits the message and sends the statements.
3. **October 2025.** A full schedule. Statements go out on their own, following each customer's payment term.
4. **June 2026.** A rebuild where each customer's statement is its own job, with its own result.

![Silent clip: a customer's payment term, the contact who receives payment messages, the customer's statements by month, and the statement document.](/work/automatic-customer-statements/01-term-to-inbox.mp4 "The records behind one automatic statement. Real screens, sample data.")

## Key decisions

**Let the payment term set the date.** A customer on weekly terms gets a weekly statement. Month-end customers get theirs when the month closes. Finance sets the term once, and the schedule follows.

**Send it in the customer's own day.** Farmio works in more than one market. Each schedule runs in the supplier's time zone, so a statement lands during working hours.

**Send only what is owed.** Paid invoices are left out, and a customer with nothing to pay gets no message.

**Send it to the right person.** Each contact chooses the topics they receive. Statements go to the people who asked for payment messages.

![Notification settings with a guide to each topic. Payment messages include automatic statements.](/work/automatic-customer-statements/02-who-receives-it.webp "Contacts choose whether they receive payment messages. Real screen, sample data.")

**Treat every customer as a separate job.** If one message fails, the others still go out, and the failure is reported to the team with the customer's name.

![Statement document: the customer, three invoices, how late each amount is and the total outstanding.](/work/automatic-customer-statements/03-statement.webp "The statement a customer receives. Real document layout, sample data.")

## Result

Statements now go out on schedule across payment terms and markets, with no batch for finance to prepare.

## Credit

I built each stage, working closely with a colleague on the 2025 schedule.
