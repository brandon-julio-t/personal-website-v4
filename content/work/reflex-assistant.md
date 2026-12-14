---
title: "Reflex: an AI operations assistant people reach through chat"
period: "Aug 2026 to present"
role: "Technical Lead at Farmio"
stack: ["TypeScript", "OpenClaw", "MCP", "Effect", "Next.js", "React", "PostgreSQL", "AWS", "OpenTofu"]
summary: "An assistant that answers business questions, carries out approved work and follows up on schedule, inside the chat apps people already use."
results:
  - "Opened to 80+ staff and set up for 3 outside companies, each with its own separate assistant"
  - "SGD 40K+ a year in modeled staff time, from 300+ staff messages a day"
  - "Approval and recovery safeguards on 20+ high-risk actions"
order: 2
cover: /work/reflex-assistant/close-up.webp
coverAlt: "The Reflex mobile app. Someone asks which customers are overdue, and Reflex answers with three names, amounts and days."
---

## The problem

In a busy food-supply company, simple questions take too long to answer. Which customers are overdue? Did that delivery go out? What is running low? The answers exist, but they sit in different screens and reports, and often only a few people know where to look.

The same goes for follow-up. Someone promises to check something tomorrow morning, then the day gets busy.

Staff already spend their day in chat, so a new dashboard would have been one more place to check.

## What I built

Reflex is an assistant you message like a colleague. Ask it a question and it looks up the answer in the company's systems. Ask for a change, such as updating an order, and it checks your role before it acts. Ask it to "check this every morning" and it does, then reports back in the same chat.

![Silent 13-second walkthrough of the Reflex mobile app. Someone asks which customers are overdue, gets three names with amounts and days, then asks for the list every Monday at 9.](/work/reflex-assistant/01-ask-on-phone.mp4#demo "One question, a short answer and a reminder that repeats.")

There are three parts:

- **The assistant**, which runs on OpenClaw, an open-source agent engine. I built what surrounds it, and my fixes are merged into the project itself.
- **The business tools**, a set of actions for orders, stock, payments, purchasing, expenses and customers. They use MCP, an open standard, so any compatible AI assistant can use them.
- **The apps**, on phones and the web, where people sign in, chat with Reflex, connect their email and work tools, and manage shared company documents.

![The Reflex mobile app: a chat list with Reflex at the top and team groups for warehouse, deliveries and finance below, beside an open chat with Reflex.](/work/reflex-assistant/05-chats-on-phone.webp "Reflex sits in the same list as the team's own groups.")

![The Reflex sign-in page and connections page, shown side by side in light and dark themes, with no accounts connected.](/work/reflex-assistant/04-portal-themes.webp "The web portal in light and dark.")

## Key decisions and trade-offs

**Use the same rules for the AI and the portal.** The easy way to make an assistant useful is to give it direct access to the database. I had the tools go through the same business rules as the portal, with scoped access that can be revoked and a history of what was done. There is one set of rules to maintain, and every answer respects it.

**Design for actions that half-finish.** A chat assistant can lose its connection after sending a change but before hearing back. Repeating the action blindly could do it twice. Never repeating it leaves people stuck. So the assistant first checks whether the change was saved, and only tries again when it's clear that it wasn't.

![Silent 17-second walkthrough. Someone asks Reflex to change an order to 20 trays and approves it. Reflex confirms, and the portal shows the order with 20 trays and the new total.](/work/reflex-assistant/02-approve-on-phone.mp4#demo "Nothing is saved until a person approves, and then it checks the result.")

**Give each company its own assistant.** Every outside company gets its own server, conversations and memory, with a shared portal in front. One company's information stays with that company by design.

![Diagram: chat apps lead to three separate company assistants, each with its own server, conversations and memory. All pass a permission check before reaching the business tools. A shared web portal supplies the permissions.](/work/reflex-assistant/03-architecture.webp "Each company has its own assistant behind a shared portal.")

**Check access by what was granted, never by what someone says.** In a chat, anyone can claim to be the boss. Access to company information comes from a recorded permission for a verified account. Department heads manage their own department, and personal files stay with their owner.

**Speak only when it matters.** Scheduled checks stay silent when nothing has changed. An assistant that reports "no news" every morning gets muted.

## Results

- Opened to 80+ staff across Singapore and Hong Kong, and handles 300+ staff messages a day.
- SGD 40K+ a year in modeled staff time: 1 message in 5 finishes a task and saves 4 minutes.
- Set up for 3 outside companies.
- Approval and recovery safeguards cover 20+ high-risk actions, such as payments and order changes.
- In an early staff version, a manager asked a sales question in the team chat and got the answer there.

## What I'd do next

I'd make setup for a new company a single step, and let each department teach Reflex its own routines.

## Credit

Product direction came from Farmio's management and product colleagues. Operations, finance and customer service staff tested it with real work and shaped how it behaves. OpenClaw is built by its open-source community.
