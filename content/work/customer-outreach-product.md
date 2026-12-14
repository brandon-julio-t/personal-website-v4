---
title: "A customer outreach product, from one client to many"
period: "Sep 2025 to Feb 2026"
role: "Senior Software Engineer, then Technical Lead. Co-built the client product, and built the multi-company version."
stack: ["TypeScript", "Next.js", "React", "Convex", "Twilio", "AI SDK", "PostHog"]
summary: "A WhatsApp outreach tool with AI replies and a clear handover to people, followed by a rebuild that could serve several companies."
results:
  - "A paid product, used by a client outside Farmio"
  - "Combined contacts, broadcasts, AI conversations and human handover in one live workspace"
  - "Rebuilt as a second product with separate workspaces for several companies"
order: 11
cover: /work/customer-outreach-product/cover.webp#demo
coverAlt: "A customer chat where the AI answers, then a colleague takes over. The side panel shows AI Disabled and the reason."
---

## The problem

A company outside the food business needed to contact a large list of potential customers on WhatsApp. Sending the first message was the easy part. The difficulty started when people replied.

Some asked about products. Some weren't interested. Some needed a person straight away. With thousands of contacts in one list, a small team couldn't easily see who was waiting for them.

Farmio took this on as a product for an outside client. I built it with a fellow engineer, and a product colleague led the client relationship.

## What I built, and the decisions behind it

**One shared list.** The team could import contacts from a file, group them, choose an approved message template and schedule a broadcast. I made imports work in small batches, so lists of thousands load reliably.

**Conversations that move forward.** Each contact had a status, such as interested, not interested or gone quiet. The AI answered common questions and updated the status as the conversation developed. The team could see the whole pipeline at a glance, without reading every chat.

![The contact list with statuses: in progress, goals achieved, and AI assistant disabled with the reason beside it.](/work/customer-outreach-product/contacts.webp#demo "Who is interested, who bought and who needs a person, without reading every chat.")

**A clear handover to people.** This was the decision I care about most. The AI had a specific way to ask for human help. When it did, it stopped replying to that contact, and the conversation appeared in a list for the team.

I treated "needs a person" and "the AI is off" as one state. That way, the AI and a colleague never answer the same customer at the same time.

![Silent 18-second screen recording. The AI answers one question, then passes a request for a logo and a price to the team. Its switch turns off, the reason appears, and a colleague replies.](/work/customer-outreach-product/ai-to-person-handover.mp4#demo "Asking for a person and switching off the AI happen together.")

**Live by default.** We built it on Convex, a database that updates every open screen when something changes. A new reply appeared without a refresh, and two people looking at the same conversation saw the same thing.

Delivery receipts and replies can arrive at the same moment, so I put those updates in a queue that handles them in order.

**A summary for management.** Managers didn't want to read hundreds of chats either. A small assistant on the dashboard answered questions about how the campaign was going, next to the delivery figures.

My fellow engineer also built large parts of the product, including scheduling, message templates and images, and later much of the product catalog and stock features.

## Building it again for more than one company

The first version was made for one client. In November 2025 I started a second version from a clean base. Each company had its own workspace, members, contacts, message templates, assistant settings and connection to WhatsApp. Every search and list was limited to the current company from the beginning, because that is much harder to add safely later.

![A dialog asking which organization to open, listing three demo companies.](/work/customer-outreach-product/choose-company.webp#demo "Each company opens its own workspace, with its own members, contacts and settings.")

I also spent more time on the chat itself: messages that appear as soon as you send them, clear delivery status, and quick switching between contacts without the screen jumping.

We used it for pitches and research.

## Results

- The first product was used and paid for by a client outside Farmio.
- It handled thousands of contacts.
- The second version kept each company's members, contacts and messages separate in one product.

## What I learned

- Design the handover before the AI. People forgive a bot that steps aside.
- Outreach depends on consent and message quality. A few good messages beat many average ones.
- Build for one customer first, then look for what is truly common. The second version was much clearer because the first one existed.

## What I'd do next

- Suggest the best time to message each contact, based on when they reply.
- Pause a campaign automatically when replies turn negative.

## Credit

I co-built the client product with a fellow engineer, who started the project, wrote a large share of it and continued to maintain it. A product colleague led the client work. I built the multi-company version. Messaging ran on Twilio, and the live database is Convex.
