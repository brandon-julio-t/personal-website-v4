---
title: "AI ordering: 99.8% of orders created without anyone typing them"
period: "Jul 2023 to present"
role: "Software Engineer, then Senior Software Engineer, now Staff Software Engineer at Farmio"
stack: ["TypeScript", "Effect", "Bun", "PostgreSQL", "OpenAI models", "Vercel AI SDK", "OpenAI Agents SDK", "Next.js", "React"]
summary: "Restaurants order by sending a normal chat message, and AI turns it into a confirmed order in the system."
results:
  - "AI creates 85% of Farmio's customer orders, and with standing orders, 99.8% are created without anyone typing them in (since Nov 2025)"
  - "SGD 25K+ a year in modeled staff time: 900+ hours of typing, from 34K+ orders customers sent straight to the AI"
  - "With a colleague's standing-order feature, orders typed by hand fell from 50% to 1.3% while monthly volume grew over 80%"
  - "Reached over half of monthly orders within 3 months of going live in 2024"
order: 1
cover: /work/ai-ordering/close-up.webp
coverAlt: "The AI confirms an order for Friday 18 December, above the same order in the portal with its products and prices."
---

## The problem

Farmio supplies food to restaurants and shops. Its customers order the way they talk: a short chat message, often late at night, in whatever language and shorthand they use in the kitchen. "Same as last time, but 2 more boxes" is a complete order to the person sending it.

Someone then had to read each message, work out the products and quantities, and type the order into the system. Orders that arrived after hours waited until staff were back.

## What I built

My first project at Farmio, in July 2023, was a prototype that read a chat message and returned a structured order. If something was missing, it asked. I rebuilt it for production, and the first real AI orders came through in February 2024.

Today the system handles text, voice notes, photos, PDFs and spreadsheets, over WhatsApp, the web portal and email. It matches the customer's words to the product catalog, checks the delivery day and the account, creates the order and replies with a confirmation. Staff see the conversation beside the order it produced, and can take over the chat.

![Silent 24-second screen recording. Someone asks for the same order as last time with 2 more trays of eggs. The AI looks up the customer, stores, recent orders and prices, creates the order, then changes the same order to 15 trays.](/work/ai-ordering/01-message-to-order.mp4#demo "One sentence becomes an order. A correction updates the same order.")

## Key decisions and trade-offs

**Keep customers in the chat they already use.** We also built a customer ordering app. Chat needed nothing new from the customer, so the difficult part moved to our side: understanding messy input.

**Let the model interpret, and let the system enforce.** Early versions were chains of prompts that tried to plan every step. We later moved to an agent that looks up what it needs, such as the customer's recent orders, and then decides. Hard rules such as prices, permissions and valid delivery days stay in ordinary code behind the tools it calls. The model can misread a message, but the price comes from the system.

![Diagram: a message enters one queue per chat, an AI agent reads it and uses tools with business rules, then the order is created and a reply goes out. The agent and the reply are marked as decided by the model, the rest as enforced by code.](/work/ai-ordering/03-architecture.webp "The model interprets the message. Ordinary code keeps the rules.")

**Review likely duplicates instead of blocking them.** Customers often send an order, then a correction a few seconds later. Both messages belong to one order. I handled it in two places. Each chat is now processed one message at a time, so the second message always sees the first order. When a store already has an open order for the same day, the system asks the model to look again before creating another. A strict block would have been simpler, but some customers really do want a second order. 

![An order page showing 15 trays of eggs, 2 bags of rice and 1 tin of oil, total SGD 251.00, created from WhatsApp.](/work/ai-ordering/02-order-from-chat.webp#demo "The order that came out of two chat messages, with the corrected quantity.")

**Test with real mistakes.** When the AI gets an order wrong in a new way, I turn the case into a repeatable test and run it against the live model. Changes to its instructions, and upgrades to the model, go through these tests before release.

## Results

- In the first months after launch, AI went from no orders to over half of monthly customer orders, handling 2,700+ orders from 260+ customer accounts by May 2024. That pace equals SGD 8K+ a year in modeled order-entry time.
- Between mid-2024 and late 2025, AI's share grew from 50% to 77% while monthly order volume grew over 80%. SGD 20K+ in modeled annual staff time.
- Since November 2025, AI has created 85% of customer orders across two markets. Standing orders, which repeat automatically, make up 14%, so 99.8% of orders are created without anyone typing them in.
- That saves a modeled 900+ staff hours, or SGD 25K+, a year. It counts 2 minutes of typing on 34K+ orders where the customer reached the AI directly.
- The AI answers 24/7. Equivalent human cover would need 3.8 full-time schedules, a modeled SGD 150K+ in annual pay.

![Bar chart of the share of customer orders created by AI: 50% in mid-2024, 77% in late 2025 and 85% since November 2025.](/work/ai-ordering/04-order-share.webp "AI created half of orders in mid-2024 and 85% since November 2025.")

## What I'd do next

I'd let the AI suggest the order before the customer asks, based on what they usually buy and when they usually run out.

## Credit

This was a team effort over three years. Farmio's CTO contributed to the early production version and later releases. One engineer built standing orders, and another led the first move away from our original AI framework. A product colleague noticed that Hong Kong customers were ordering by voice, which led to voice support. Customer service staff reported the mistakes that became our tests.
