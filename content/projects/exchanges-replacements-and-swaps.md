---
title: "Change the stock, keep the customer's order"
period: "Nov 2025 to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Effect", "PostgreSQL"]
summary: "Staff can supply a different product, replace a damaged one or exchange it on the next delivery, and the customer's order and price stay intact."
cover: /work/exchanges-replacements-and-swaps/cover.webp
coverAlt: "An order where fresh eggs are supplied as brown eggs at the same price."
---

## The problem

Food moves. The yellow-yolk eggs run out on Thursday and there is plenty of the other kind. A tin arrives dented. A tray needs to go back.

The quick fix is to edit the order. That also changes what the customer agreed to buy, and sometimes what they pay. A week later the invoice says one thing and the customer remembers another.

## What I built

I separated what the customer ordered from what we supply, and gave each situation its own path.

- **Swap:** the warehouse supplies another product. The order line, quantity and price stay as they were.
- **Replacement:** we send the right product on a delivery of its own.
- **Exchange:** the new product travels with the customer's next order, and the driver confirms it at the door.

![Silent clip: staff choose fresh eggs and brown eggs, pick an order, confirm the swap, then open the order with its price unchanged.](/work/exchanges-replacements-and-swaps/01-walkthrough.mp4 "Swap the stock for one order or many. Real screens, sample data.")

## Key decisions

**Show both products on one line.** Customer service used to open each product to find a substitution. Now the ordered product and the supplied one sit side by side, with an arrow between them.

![An order line showing fresh eggs supplied as brown eggs, 15 trays, at the original price.](/work/exchanges-replacements-and-swaps/02-ordered-and-supplied.webp "What was ordered, what is supplied and the original price. Real screen, sample data.")

**Remember the choice, and let staff clear it.** A repeat order can follow the customer's last swap. When the usual stock returns, one button restores the original product and forgets the preference.

**Count stock exactly.** Products are sold by the tray and counted by the egg. A swap between two pack sizes must land on a whole number, so I proved the conversion rule formally and the system rejects a swap that would leave a fraction.

![An exchange that starts from one order and is added to the customer's next order.](/work/exchanges-replacements-and-swaps/03-exchange-carried-to-next-order.webp "The exchange links the two orders. Real screen, sample data.")

![A replacement delivery with its date, its original order and the product to send.](/work/exchanges-replacements-and-swaps/04-replacement-delivery.webp "A replacement gets its own delivery. Real screen, sample data.")

## Result

Staff can swap one order, or upload a spreadsheet and swap many at once. The warehouse can work with the stock it has, drivers see exactly what to hand over, and the invoice matches what the customer agreed.

## Credit

I built all three paths. Operations, warehouse and customer service colleagues brought the cases that shaped them.
