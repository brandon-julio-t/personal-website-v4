---
title: "Rebuilding the WhatsApp connection behind AI ordering"
period: "Jan to Oct 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Node.js", "Vercel AI SDK", "PostgreSQL", "WebSocket"]
summary: "Moved WhatsApp ordering from an automated browser to a direct connection, then simplified the AI layer behind it."
results:
  - "Removed 2,500+ lines of code in the AI layer rebuild"
  - "SGD 3K+ a year in modeled upkeep saved, from 80+ engineer-hours"
cover: /work/whatsapp-connection-rebuild/cover.webp
coverAlt: "The portal's message inbox: a customer asks for the same order with two more trays of eggs, and the answer confirms the order."
---

## The problem

Farmio's customers order by sending a WhatsApp message, so the connection to WhatsApp is the front door of the business.

The first version reached WhatsApp through an automated web browser. Each message passed through a full browser running in the background. Random logouts interrupted operations, and every new feature added more weight on top.

## What I built

**A direct connection.** In January 2025 I replaced the browser with a direct WebSocket connection. Messages now travel straight between WhatsApp and our service.

**Protection around it.** I added reconnection, checks that skip a message we have already handled, and support for several accounts, so each supplier can have its own number.

**A smaller AI layer.** In October 2025 I rebuilt the part that reads messages and decides what to do. I moved it to a newer version of the AI toolkit and removed the old WhatsApp logic that no longer had a purpose.

![Diagram: before, a message passed through a browser, page scripts and an AI layer. After, it passes over a direct connection to a message check and one AI agent.](/work/whatsapp-connection-rebuild/01-before-and-after.webp "The path of one message, before and after.")

## Key decisions

**Change one layer at a time.** I replaced the connection first and kept the AI behind it the same. Months later I replaced the AI layer and kept the connection the same. At each step I knew which part had changed.

**Delete as part of the job.** The rebuild added 773 lines and removed 3,318. The old paths went away in the same release, so the next person has one way to read and one way to change.

**Keep people in view.** Staff see each message beside the answer the customer received, on one screen.

![The message inbox in the portal. The customer's message is on top, and the confirmed order with its products and total is below.](/work/whatsapp-connection-rebuild/02-message-inbox.webp "A customer's message and the answer they received, in today's portal. Real screen, sample data.")

## Result

The rebuild removed 2,500+ lines of code and let each supplier connect its own WhatsApp number. Less code to maintain saves a modeled 80+ engineer-hours (SGD 3K+) a year. It carried the growth of [AI ordering](/work/ai-ordering) through 2025.

## Credit

I built the new connection and the October rebuild. Colleagues contributed to the AI move, and another engineer led the first step away from our original AI framework.
