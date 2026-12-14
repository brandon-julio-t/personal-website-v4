---
title: "Reflex: an AI operations assistant people reach through chat"
period: "Aug 2026 to present"
role: "Technical Lead at Farmio"
stack: ["TypeScript", "OpenClaw", "MCP", "Effect", "Next.js", "React", "PostgreSQL", "AWS", "OpenTofu"]
summary: "An assistant that answers business questions, carries out approved work and follows up on schedule, inside the chat apps people already use."
results:
  - "Opened to 80+ staff"
  - "Set up for 3 outside companies, one of them a pilot, each with its own separate assistant"
  - "Approval and recovery safeguards on 20+ high-risk actions"
order: 2
cover: /work/reflex-assistant/cover.webp#sample
coverAlt: "A phone chat with Reflex listing three overdue customers and setting a Monday reminder."
---

## The problem

In a busy food-supply company, simple questions take too long to answer. Which customers are overdue? Did that delivery go out? What is running low? The answers exist, but they sit in different screens and reports, and often only a few people know where to look.

The same goes for follow-up. Someone promises to check something tomorrow morning, then the day gets busy.

Staff already spend their day in chat, so a new dashboard would have been one more place to check.

## What I built

Reflex is an assistant you message like a colleague. Ask it a question and it looks up the answer in the company's systems. Ask for a change, such as updating an order, and it checks your role before it acts. Ask it to "check this every morning" and it does, then reports back in the same chat.

![A manager asks which customers are overdue, gets three names with amounts and days, then asks for a reminder every Monday.](/work/reflex-assistant/01-mock-chat.webp#sample "One question, a short answer and a reminder that repeats.")

There are three parts:

- **The assistant**, which runs on OpenClaw, an open-source agent engine. I didn't write the engine. I built what surrounds it, and I've had fixes merged into the project itself.
- **The business tools**, a set of actions for orders, stock, payments, purchasing, expenses and customers. They use MCP, an open standard, so any compatible AI assistant can use them.
- **The web portal**, where people sign in, connect their email and work tools, and manage shared company documents.

![The Reflex sign-in page and connections page, shown side by side in light and dark themes, with no accounts connected.](/work/reflex-assistant/04-portal-themes.webp "The web portal in light and dark. Real screens from an empty test account.")

## Key decisions and trade-offs

**Use the same rules for the AI and the portal.** The easy way to make an assistant useful is to give it direct access to the database. I had the tools go through the same business rules as the portal, with scoped access that can be revoked and a history of what was done. That is more work than one database connection, and there is one set of rules to maintain.

**Design for actions that half-finish.** A chat assistant can lose its connection after sending a change but before hearing back. Repeating the action blindly could do it twice. Never repeating it leaves people stuck. So the assistant first checks whether the change was saved, and only tries again when it's clear that it wasn't.

![Silent 21-second split-screen clip. On the left, someone asks to change an order to 20 trays and approves it. On the right, the quantity and total change in the portal.](/work/reflex-assistant/02-approve-a-change.mp4#sample "Nothing is saved until a person approves, and then it checks the result.")

**Give each company its own assistant.** Every outside company gets its own server, conversations and memory, with a shared portal in front. Pooling everyone on one server would be cheaper and easier to update. Separating them makes it much harder for one company's information to reach another, and I decided that was worth the extra operations work.

![Diagram: chat apps lead to three separate company assistants, each with its own server, conversations and memory. All pass a permission check before reaching the business tools. A shared web portal supplies the permissions.](/work/reflex-assistant/03-architecture.webp "Each company has its own assistant behind a shared portal.")

**Check access by what was granted, never by what someone says.** In a chat, anyone can claim to be the boss. Access to company information comes from a recorded permission for a verified account. Department heads manage their own department, and personal files stay with their owner.

**Speak only when it matters.** Scheduled checks stay silent when nothing has changed. An assistant that reports "no news" every morning gets muted.

## Results

- Opened to 80+ staff across Singapore and Hong Kong. This counts people with access. I don't have a reliable usage figure yet, so I don't quote one.
- Set up for 3 outside companies, one of them a pilot.
- Approval and recovery safeguards cover 20+ high-risk actions, such as payments and order changes.
- In an early staff version, a manager asked a sales question in the team chat and got the answer there.

These safeguards are engineering controls. They aren't a security certification.

## What I'd do next

I'd measure use properly: how many people come back each week, which questions get a complete answer, and which still end up with a colleague. I'd also make setup for a new company faster, since separate servers mean more to prepare each time.

## Credit

Product direction came from Farmio's management and product colleagues. Operations, finance and customer service staff tested it with real work and told me plainly when it was wrong. OpenClaw is built by its open-source community.
