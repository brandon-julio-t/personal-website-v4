---
title: "Undoing a payment mistake, and telling customers when money arrives"
period: "Aug to Sep 2024"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "WhatsApp"]
summary: "Finance can reverse a payment with every balance restored, and customers get a message when their payment is recorded."
cover: /work/payment-reversals/cover.webp
coverAlt: "A cancelled payment in the portal, showing who cancelled it, when and the reason."
---

## The problem

Anyone recording payments all day will sometimes pick the wrong customer or type the wrong amount. One payment can cover several invoices, so fixing a mistake means more than deleting a row. Each invoice has to go back to unpaid, and each balance has to match again.

Customers had their own question: "did you get my payment?"

## What I built

**Reversal.** Finance opens a payment, chooses Cancel payment, picks a reason and confirms. The portal marks the payment as cancelled, returns each invoice to what it was and corrects the customer's balance in the same step.

**Bank accounts.** Suppliers add the bank accounts they receive money into. Each bank payment records which account it went to.

**Customer notices.** When a payment is recorded, the customer gets a message in their own language. Each contact chooses which topics they receive.

![Silent clip: a payment covering two invoices is cancelled as added by accident. The payment shows a cancelled banner, and one of its invoices is unpaid again with the full amount due.](/work/payment-reversals/01-cancel-a-payment.mp4 "Cancelling a payment restores both invoices. Real screens, sample data.")

## Key decisions

**Reverse everything together.** A payment can cover several invoices. Cancelling it updates all of them in one step, so a customer's balance and their invoices always tell the same story.

**Keep the cancelled payment visible.** A payment that disappears raises questions later. The record stays, with a banner showing who cancelled it, when and why.

![A cancelled payment with a banner naming the person, the reason and the date, above the original payment details.](/work/payment-reversals/02-cancelled-payment.webp "The record stays, with the reason on top. Real screen, sample data.")

**Fix the totals at their source.** Customer ledgers and invoice totals read from shared database views. I changed those views to leave out cancelled payments, so every screen that uses them agrees.

**Make it possible from where people are.** Finance notices mistakes on the payment page and on the invoice. I added the same action to both, so the fix starts wherever the mistake is found.

![An invoice after the reversal: unpaid, SGD 1,029.00 remaining, with "Payment cancelled" and "Invoice marked unpaid" in its activity list.](/work/payment-reversals/03-invoice-restored.webp "The invoice returns to unpaid and records what happened. Real screen, sample data.")

## Result

Finance can now correct a payment mistake themselves, in a few clicks, with the history kept. Reversal works on the same payment records that carried bulk bank-payment import a month later.

## Credit

I built the reversal, bank account and notification work.
