---
title: "One problem, one case: AI complaint handling"
period: "Aug to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "AI SDK", "Effect", "Drizzle", "PostgreSQL"]
summary: "The AI looks for an open case before it creates a new one, so one problem stays in one place."
results:
  - "Repeat complaint records fell by 51%"
  - "SGD 10K+ a year in modeled support time, from 2,300+ fewer repeat records"
cover: /work/ai-complaint-handling/cover.webp
coverAlt: "A customer asks for news on broken eggs, and the AI answers with the case that is already open."
---

## The problem

Customers report problems the way they talk. A message at 7:40 says two trays of eggs arrived broken. At 9:25 the same person asks for news. Half an hour later they describe the damage again.

Our AI already turned messages like these into complaint records. It treated each one as new, so one broken delivery could become two or three records, and the team worked through all of them.

## What I built

I gave the AI a way to look before it acts. When a customer reports a problem, it searches the open complaints on that customer's latest delivery. If the same problem is there, it points to that case. If the problem is different, it opens a new one.

![Silent clip: a customer reports broken eggs and the AI opens a case. The customer asks again, the AI finds the open case, and the portal lists one record.](/work/ai-complaint-handling/01-walkthrough.mp4 "Two messages, one case. Real screens, sample data.")

Staff see the customer's message, the AI's answer and the case itself in the same portal, linked to the order it came from.

![The message inbox. The customer asks for news on the broken eggs, and the AI replies that case CP-301 is already open.](/work/ai-complaint-handling/02-open-case-found.webp "The second message leads to the first case. Real screen, sample data.")

## Key decisions

**Let the model judge what "the same problem" means.** "Broken", "cracked" and "smashed" can describe one tray. A missing bag on the same order is a separate issue. A strict database rule of one complaint per order would have blocked the real second complaint. The search brings back the facts, and the model compares them.

**Keep the search small and scoped.** It covers open cases on one customer's latest delivery. The model gets a short, relevant list, and one customer's cases never appear in another's chat.

**Hand over when the check fails.** If the search is unavailable, the AI passes the conversation to a person. That protects the customer and keeps the records clean.

![The complaint list, with one row per problem, its reason, its order and its status.](/work/ai-complaint-handling/03-complaint-records.webp "One row per problem. Real screen, sample data.")

## Result

Repeat records fell by 51% after the change. That is SGD 10K+ a year in modeled support time, at 10 minutes a record. I kept improving the flow through November.

## Credit

A colleague shared the early work on complaints. I built the open-case check and the improvements that followed. Colleagues who handle complaints spotted the duplicates and showed me real examples.
