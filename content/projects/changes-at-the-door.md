---
title: "When the order changes at the customer's door"
period: "Sep to Oct 2024"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"]
summary: "Drivers request a quantity change during delivery, and the office approves it before the order and invoice are updated."
cover: /work/changes-at-the-door/cover.webp
coverAlt: "A driver's phone lowering a quantity from 15 to 12, beside the office window that approves the change."
---

## The problem

A driver arrives with 15 trays of eggs. The kitchen only has room for 12. The driver takes 3 back, which is the right thing to do, and then the trouble starts.

The invoice still says 15. The customer pays for what they received, finance sees a shortfall, and someone has to call the driver to find out what happened.

## What I built

I built a request that travels from the driver's phone to the office.

1. The driver taps **Confirm delivery** and chooses "Customer wants more or fewer products".
2. They set the new quantities with plus and minus buttons.
3. The office sees the request, with the old and new quantity side by side.
4. On approval, the order, the invoice and any cash received are updated together.

![Silent clip: on a phone, the driver lowers eggs from 15 to 12 trays. In the office, the request shows 15 to 12, it is approved, and the order total drops from SGD 251.00 to SGD 228.20.](/work/changes-at-the-door/01-door-to-invoice.mp4 "From the customer's door to a corrected order. Real screens, sample data.")

## Key decisions

**The driver reports, and the office decides.** The driver knows what was dropped off. The office knows the customer and the money. Splitting the work keeps the driver moving and keeps prices under control.

![The office view of a request: fresh eggs 15 to 12 trays, the other products unchanged, with an Approve changes button.](/work/changes-at-the-door/02-approve-change.webp "Old and new quantities, side by side. Real screen, sample data.")

**One change at a time.** While a request is waiting, the order page pauses product edits and points to the request. Two people can't overwrite each other's numbers.

![An order with a notice that a driver requested a quantity update, and product edits paused until it is reviewed.](/work/changes-at-the-door/03-edits-paused.webp "The order waits for the decision. Real screen, sample data.")

**Only real changes create work.** If the quantities match the order, no request is sent. The office queue holds only what needs a decision.

**Big buttons, few words.** Drivers use this standing at a door with a trolley. The steps are short, the buttons are large, and the driver never has to type a product name or a price.

## Result

The quantity delivered, the order and the invoice now agree. In today's version, stock that comes back on the truck returns to the count as part of the same approval.

## Credit

I built both sides, from the driver's phone screen to the approval that updates the order and the invoice.
