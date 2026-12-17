---
title: "Eve: an agent for a supplier's daily work"
period: "Jul to Sep 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "AI agents", "Effect", "PostgreSQL"]
summary: "Staff asked in one sentence, and the agent found the records, made the change and checked the result."
cover: /work/supplier-operations-agent/cover.webp
coverAlt: "A chat where a user orders eggs and rice for a restaurant, with the agent's steps and the finished order."
---

## The problem

Creating one order in our portal touches several screens: find the customer, choose the store, look up each product, check the delivery day, save. Purchasing has its own version of the same walk.

Each screen is quick on its own. Repeated all day, the walking between them becomes the job.

## What I built

Eve was a chat inside the supplier portal that could do the work itself. It handled customer orders, purchase orders, vendor invoices and customer prices. Staff could drop in a file, such as a vendor's invoice, and ask Eve to enter it.

![Silent clip: a user asks for 12 trays of eggs and 2 bags of rice. Eve finds the store and products, creates the order, reads it back and shows each step.](/work/supplier-operations-agent/01-walkthrough.mp4 "One sentence to a scheduled order. Original interface restored from the code history, replaying a sample conversation.")

## Key decisions

**Put the rules in the tools.** Every action Eve could take checked the user's role and their company on its own. The model decided what to do. Ordinary code decided whether it was allowed.

**Earn fewer questions.** Eve first asked for confirmation before each change. Once the tools enforced the rules themselves, a clear request was enough. It searched, acted and read the saved record back before it said "done".

**Load only what the task needs.** Eve had a long list of tools. It started with a search over that list and picked up the few that fit the request, which kept its attention on the job.

**Survive a dropped connection.** Conversations were saved on the server. If the browser lost its connection halfway through an order, the work continued and the chat caught up when the user returned.

![Eve's answer with its steps open: one store found, two products found, the order created, and the order loaded again to check it.](/work/supplier-operations-agent/02-steps-and-result.webp "Every step stays open to inspection. Original interface, sample data.")

## Result

Eve covered sales orders, purchasing and pricing in one conversation within two weeks of its first version.

In September 2026 I moved its abilities into [shared business tools and Reflex](/work/reflex-assistant). The same actions now work from WhatsApp and other assistants as well as the portal, so staff get the help where they already chat.

## Credit

I designed and built Eve. Operations and sales colleagues described the routine work it should take on.
