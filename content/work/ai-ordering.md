---
title: "AI ordering: from a three-week prototype to 85% of orders"
period: "Jul 2023 to present"
role: "Software Engineer, then Senior Software Engineer, now Technical Lead at Farmio"
stack: ["TypeScript", "Effect", "Bun", "PostgreSQL", "OpenAI models", "Vercel AI SDK", "OpenAI Agents SDK", "Next.js", "React"]
summary: "Restaurants order by sending a normal chat message, and AI turns it into a confirmed order in the system."
results:
  - "AI creates 85% of Farmio's customer orders, and with standing orders, 99.8% are created without anyone typing them in (since Nov 2025)"
  - "Reached over half of monthly orders within 3 months of going live in 2024"
  - "With a colleague's standing-order feature, orders typed by hand fell from 50% to 1.3% while monthly volume grew over 80%"
order: 1
cover: /work/ai-ordering/cover.webp#sample
coverAlt: "A phone chat where a restaurant orders eggs, rice and oil, with the same order open in a web portal behind it."
---

## The problem

Farmio supplies food to restaurants and shops. Its customers order the way they talk: a short chat message, often late at night, in whatever language and shorthand they use in the kitchen. "Same as last time, but 2 more boxes" is a complete order to the person sending it.

Someone then had to read each message, work out the products and quantities, and type the order into the system. Orders that arrived after hours waited until staff were back.

## What I built

My first project at Farmio, in July 2023, was a prototype that read a chat message and returned a structured order. If something was missing, it asked. I rebuilt it for production, and the first real AI orders came through in February 2024.

Today the system handles text, voice notes, photos, PDFs and spreadsheets, over WhatsApp, the web portal and email. It matches the customer's words to the product catalog, checks the delivery day and the account, creates the order and replies with a confirmation. Staff see the conversation beside the order it produced, and can take over the chat.

![Silent 25-second clip. A voice note arrives, its words are matched to the last order, a product and a delivery day, prices are added, and the finished order opens in the portal.](/work/ai-ordering/01-voice-note-to-order.mp4#sample "From a late-night voice note to a confirmed order.")

## Key decisions and trade-offs

**Keep customers in the chat they already use.** We also built a customer ordering app. Chat needed nothing new from the customer, so the difficult part moved to our side: understanding messy input.

**Let the model interpret, and let the system enforce.** Early versions were chains of prompts that tried to plan every step. We later moved to an agent that looks up what it needs, such as the customer's recent orders, and then decides. Hard rules such as prices, permissions and valid delivery days stay in ordinary code behind the tools it calls. The model can misread a message, but the price comes from the system.

![Diagram: a message enters one queue per chat, an AI agent reads it and uses tools with business rules, then the order is created and a reply goes out. The agent and the reply are marked as decided by the model, the rest as enforced by code.](/work/ai-ordering/03-architecture.webp "The model interprets the message. Ordinary code keeps the rules.")

**Review likely duplicates instead of blocking them.** Customers often send an order, then a correction a few seconds later. Handled as two separate messages, that becomes two orders. I fixed it in two places. Each chat is now processed one message at a time, so the second message always sees the first order. When a store already has an open order for the same day, the system asks the model to look again before creating another. A strict block would have been simpler, but some customers really do want a second order. The cost is an extra check on those genuine orders.

![A chat where a customer orders 12 trays of eggs, then corrects it to 15 in the same minute. One order for 15 trays is confirmed.](/work/ai-ordering/02-chat-correction.webp#sample "A correction seconds later updates the order instead of creating a second one.")

**Test with real mistakes.** When the AI gets an order wrong in a new way, I turn the case into a repeatable test and run it against the live model. Changes to its instructions, and upgrades to the model, go through these tests before release.

## Results

- In the first months after launch, AI went from no orders to over half of monthly customer orders, handling 2,700+ orders from 260+ customer accounts by May 2024.
- Between mid-2024 and late 2025, AI's share grew from 50% to 77% while monthly order volume grew over 80%.
- Since November 2025, AI has created 85% of customer orders across two markets. Standing orders, which repeat automatically, make up 14%, so 99.8% of orders are created without anyone typing them in.
- Modeled: 900+ staff hours a year of order handling, assuming 2 minutes per manual order and counting only orders where the customer reached the AI directly.

![Bar chart of the share of customer orders created by AI: 50% in mid-2024, 77% in late 2025 and 85% since November 2025.](/work/ai-ordering/04-order-share.webp "AI created half of orders in mid-2024 and 85% since November 2025, including orders where staff passed on the customer's request.")

One point on how to read the 85%: it counts orders the AI created. Some of those began with a staff member handing the AI a customer's request, so it doesn't mean 85% of orders had no human involved.

## What I'd do next

I'd measure quality as closely as volume: how often an AI order is corrected before delivery, by input type and language. That would show where the next improvement matters most, and which orders still deserve a human look.

## Credit

This was a team effort over three years. Farmio's CTO contributed to the early production version and later releases. One engineer built standing orders, and another led the first move away from our original AI framework. A product colleague noticed that Hong Kong customers were ordering by voice, which led to voice support. Customer service staff reported the mistakes that became our tests.
