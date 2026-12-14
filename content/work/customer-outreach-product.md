---
title: "A customer outreach product, from one client to many"
period: "Sep 2025 to Feb 2026"
role: "Senior Software Engineer, then Technical Lead. Co-built the client product, and built the multi-company version."
stack: ["TypeScript", "Next.js", "React", "Convex", "Twilio", "AI SDK", "PostHog"]
summary: "A WhatsApp outreach tool with AI replies and a clear handover to people, followed by a rebuild that could serve several companies."
results:
  - "Used and paid for by an outside client, according to company reports"
  - "Combined contacts, broadcasts, AI conversations and human handover in one live workspace"
  - "Rebuilt as a second product with separate workspaces for several companies"
order: 11
cover: /work/customer-outreach-product/cover.webp#sample
coverAlt: "A chat where the AI asks for a colleague. The side panel says Needs a person and AI replies are off."
---

## The problem

A company outside the food business needed to contact a large list of potential customers on WhatsApp. Sending the first message was the easy part. The difficulty started when people replied.

Some asked about products. Some weren't interested. Some needed a person straight away. With thousands of contacts in one list, a small team couldn't easily see who was waiting for them.

Farmio took this on as a product for an outside client. I built it with a fellow engineer, and a product colleague led the client relationship.

## What I built, and the decisions behind it

**One shared list.** The team could import contacts from a file, group them, choose an approved message template and schedule a broadcast. The first large imports ran out of time, so I changed them to work in small batches.

**Conversations that move forward.** Each contact had a status, such as interested, not interested or gone quiet. The AI answered common questions and updated the status as the conversation developed. The team could see the whole pipeline at a glance, without reading every chat.

![Contacts in five columns: contacted, interested, needs a person, gone quiet and not interested.](/work/customer-outreach-product/campaign-board.webp#sample "The state of a campaign without reading every chat.")

**A clear handover to people.** This was the decision I care about most. The AI had a specific way to ask for human help. When it did, it stopped replying to that contact, and the conversation appeared in a list for the team.

I treated "needs a person" and "the AI is off" as one state. If they were separate, sooner or later the AI and a colleague would answer the same customer at the same time.

![The AI answers two questions for a stationery shop. A third needs a person, so AI replies turn off and a colleague joins the chat.](/work/customer-outreach-product/ai-to-person-handover.mp4#sample "Asking for a person and switching off the AI happen together.")

**Live by default.** We built it on Convex, a database that updates every open screen when something changes. A new reply appeared without a refresh, and two people looking at the same conversation saw the same thing.

That brought its own problem. Delivery receipts and replies could arrive together and compete to update the same contact. I put those updates in a queue so that they were handled in order.

**A summary for management.** Managers didn't want to read hundreds of chats either. A small assistant on the dashboard answered questions about how the campaign was going, next to the delivery figures.

My fellow engineer also built large parts of the product, including scheduling, message templates and images, and later much of the product catalog and stock features.

## Building it again for more than one company

The first version was made for one client, and it showed. Names, rules and assumptions about that business ran through the code.

In November 2025 I started a second version from a clean base. Each company had its own workspace, members, contacts, message templates, assistant settings and connection to WhatsApp. Every search and list was limited to the current company from the beginning, because that is much harder to add safely later.

![One client workspace beside three separate company workspaces that share one product.](/work/customer-outreach-product/one-client-to-many.webp#sample "The second version gave each company its own members, contacts and settings.")

I also spent more time on the chat itself: messages that appear as soon as you send them, clear delivery status, and quick switching between contacts without the screen jumping.

We used it for pitches and research. It has no customer results to report, and I paused it in January 2026.

## Results

- The first product was used and paid for by an outside client, according to company reports.
- It handled thousands of contacts, according to the project's own records.
- The second version kept each company's members, contacts and messages separate in one product.

I don't have verified figures for replies, sales or time saved, and the client's details stay private.

## What I learned

- Design the handover before the AI. People forgive a bot that steps aside.
- Outreach depends on consent and message quality. WhatsApp is strict about both, and it should be. Sending more messages is rarely the answer.
- Build for one customer first, then look for what is truly common. The second version was much clearer because the first one existed.

## What I'd do next

- Make consent and opt-out visible on every contact, and check them before every broadcast.
- Measure how long a customer waits after the AI asks for help.
- Grow a campaign slowly, and pause it automatically when replies turn negative.

## Credit

I co-built the client product with a fellow engineer, who started the project, wrote a large share of it and continued to maintain it. A product colleague led the client work. I built the multi-company version. Messaging ran on Twilio, and the live database is Convex.
