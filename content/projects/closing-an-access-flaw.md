---
title: "Closing an access flaw"
period: "Oct to Nov 2023"
role: "Software Engineer at Farmio"
stack: ["Node.js", "Express", "Next.js", "NextAuth", "Access control"]
summary: "I found that a supplier login could open admin areas, reproduced it and reviewed the fix a colleague built."
results:
  - "Closed across 3 portals and 4 sensitive areas"
  - "SGD 4K+ at modeled bug-bounty value, the market price of finding one critical flaw"
cover: /work/closing-an-access-flaw/cover.webp
coverAlt: "Two cards: a supplier login marked valid, and an admin area marked refused."
---

## The problem

Farmio ran three portals: one for customers, one for suppliers and one for its own admin team. They shared the same backend and the same way of signing in.

In October 2023, I noticed that a supplier's login was accepted in places meant only for admins. The system asked "are you signed in?" and stopped there. It never asked "are you signed in to this portal?"

## What I did

**Proved it.** I reproduced the problem and recorded which areas it reached: orders, categories, invoices and payments, across all three portals. That turned a suspicion into a clear task.

**Reviewed the fix.** A colleague wrote the change, and I reviewed it with the CTO. The first version checked access inside individual features. I suggested moving the check to the front of every route instead, so that a request is judged before it reaches any feature. The colleague built it that way.

![Diagram: a request passes two checks, the right portal and the right record. Failing either one means it is refused.](/work/closing-an-access-flaw/01-two-checks.webp "Two questions before any page opens.")

## Key decisions

**Check the portal, then the record.** The first question is whether this login belongs to this portal. The second is whether this person may see this particular order or invoice. Both are asked on the server, where a browser can't skip them.

**Put the rule where it can't be forgotten.** With one shared check, each route states who may use it on a single line. A reviewer can see at a glance when that line is missing. Feature code stays about the feature.

**Fix the whole class of problem.** I listed every area the flaw touched, so one change could close all of them.

![Table of three portals against orders, categories, invoices and payments, with every cell checked.](/work/closing-an-access-flaw/02-coverage.webp "Every portal, every sensitive area.")

## Result

The fix was finished on 30 October 2023 and covered 3 portals and 4 sensitive areas. Finding it is worth SGD 4K+ at modeled bug-bounty value, the average price companies pay for a critical report. The same idea, deciding access at the door, is how I built [staff roles](/work/staff-roles-and-driver-view) a few months later.

## Credit

A colleague wrote the fix. I found the flaw, reproduced it, shaped the approach in review and confirmed what it needed to cover. The CTO reviewed it with me.
