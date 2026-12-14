---
title: "From a customer complaint to a credit, in one record"
period: "Jul to Aug 2024, extended through 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "AWS S3"]
summary: "A customer complaint, its photos, the order and the resulting credit stay together in a single record."
cover: /work/complaints-linked-to-credits/cover.webp
coverAlt: "A resolved complaint about cracked eggs, with the credit that settled it beside the details."
---

## The problem

A restaurant opens a delivery and finds four trays of cracked eggs. They send a photo. Someone in customer service agrees to refund them. A few days later, finance asks what the refund was for.

The complaint sat in a chat and the money sat in finance. Connecting the two took memory and a lot of messages.

## What I built

I built complaints as a record that carries a problem from the first message to the money.

- **The complaint.** A reason, a description, the order and the products affected.
- **The evidence.** Photos attached to the record, added or removed as the case develops.
- **The resolution.** Staff resolve it with a credit, and the portal issues the credit note and links both ways.
- **The history.** Every complaint is listed with its customer, order, status and credit.

![Silent clip: a complaint about four cracked trays is opened, resolved with a credit of SGD 38.40, marked as resolved, and the linked credit note is opened.](/work/complaints-linked-to-credits/01-complaint-to-credit.mp4 "Four cracked trays become a credit. Real screens, sample data.")

## Key decisions

**Solve it where you read it.** The person reading the complaint can issue the credit from the same page. They already have the order and the photos in front of them, so there is nothing to look up elsewhere.

![The dialog for resolving a complaint: a reason, a note saying four cracked trays at 9.60 each, and a credit of SGD 38.40.](/work/complaints-linked-to-credits/02-resolve-with-credit.webp "The credit is issued from the complaint itself. Real screen, sample data.")

**Link in both directions.** The complaint shows its credit note, and the credit note shows its complaint. Finance can start from the money, and customer service can start from the customer. Both reach the same answer.

**Reuse credit notes.** I had just finished [credit notes](/work/credit-notes), so a complaint creates an ordinary one. It is used on the next invoice like any other credit.

![The credit note created by the complaint, with the order, the invoice and the note about cracked trays.](/work/complaints-linked-to-credits/03-linked-credit.webp "The credit note leads back to the order and the reason. Real screen, sample data.")

## Result

Every refund from a complaint now has a reason, an order and a credit behind it. These records later became the base for AI complaint handling, where the AI checks for an open case before it creates a new one.

## Credit

I built the first version in eight steps, revised with our product team. Colleagues later extended it with me, including how complaints arrive from chat.
