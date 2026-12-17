---
title: "A credit grade anyone can explain"
period: "Sep to Dec 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Each customer gets a grade from their own payment history, the facts behind it and a suggested limit for a person to review."
cover: /work/credit-score-and-limits/cover.webp
coverAlt: "A list of customers with a payment grade, the balance they owe and their credit limit."
---

## The problem

Selling on credit means lending money every day. Someone has to decide how much each restaurant may owe.

Those decisions leaned on memory. An experienced colleague knew who always paid and who needed a reminder. A newer colleague had a list of invoices and a feeling.

## What I built

I built a credit page in the supplier portal. It grades every customer A, B or C from their recent invoices and puts the whole list in one table, with the balance, the overdue amount and the limit.

Opening a customer shows the reasons: how long they take to pay, how many invoices were late and by how much, and how far into their limit they are. Beside that is a suggested limit, worked out from what they buy and how they pay.

![Silent clip: a list of graded customers, then one customer opened to show the payment facts behind the grade.](/work/credit-score-and-limits/01-walkthrough.mp4 "From the whole list to one customer's reasons. Real screens, sample data.")

## Key decisions

**Choose the score people can repeat.** My first version combined several weighted factors. It was clever, and it took a meeting to explain. I replaced it with one plain measure of how late a customer pays. Anyone in the company can now say why a customer has a B.

![One customer's details: average days to pay, share paid on time, amount paid late and the resulting grade.](/work/credit-score-and-limits/02-facts-behind-the-grade.webp "The facts sit above the grade they produce. Real screen, sample data.")

**Say when there is too little history.** A new customer with two invoices has no pattern yet. The page labels them "Limited history", so a person looks at them properly.

**Suggest, and let a person decide.** The system proposes a limit. A manager approves it, and the change is saved with its reason.

![Customers sorted by grade, with balance, overdue amount and how much of their limit is used.](/work/credit-score-and-limits/03-customer-grades.webp "Grades, balances and limits in one view. Real screen, sample data.")

## Result

Credit reviews start from the same facts for every customer. The list exports to Excel for meetings, and the same score is available to our AI assistants, so staff with access can look up a customer in chat.

## Credit

I built the score, the page and the limit suggestions. Our management team set the grading policy and pushed for the simpler version.
