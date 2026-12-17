---
title: "Rebuilding the backend while the business kept running"
period: "Nov 2025 to present"
role: "Staff Software Engineer at Farmio"
stack: ["Effect", "TypeScript", "Drizzle", "PostgreSQL", "Bun"]
summary: "Older services were replaced step by step with typed interfaces and background jobs that continue after a restart."
results:
  - "Retired two queue servers and three older portals"
cover: /work/backend-rebuild/cover.webp
coverAlt: "Terminal output of a five-step job that is stopped during step 3, restarts and continues at step 3."
---

## The problem

Two years of fast growth left Farmio with four web portals, several ways to reach the same data and business rules written in more than one place. Changing how an order was cancelled meant finding every copy.

Background work had a weakness too. Jobs such as sending statements went through separate queue servers. If a process stopped halfway, working out which steps had finished was a job for a person.

## What I built

I led the rebuild and wrote much of it, alongside normal product work.

- **Typed interfaces.** The screen and the server share one definition of each request, so a mismatch is caught before release.
- **One home for each rule.** The portal, the AI tools and scheduled jobs run the same code for the same action.
- **Jobs that remember.** Each step of a long job is saved in PostgreSQL. After a restart, the job continues from the step it was on.
- **Less to run.** The old customer, admin and agent portals are gone, and so are the queue servers.

![Silent clip of terminal output. A five-step job is stopped during step 3, starts again and finishes from step 3. Steps 1 and 2 ran once.](/work/backend-rebuild/01-restart.mp4 "I stopped this job by force, then started it again. Output of a real run on the same stack, sample job.")

![Before: four web portals, repeated rules, two queue servers and a main database. Now: one supplier portal, shared rules, jobs saved in PostgreSQL and the main database.](/work/backend-rebuild/03-before-after.webp "Fewer moving parts.")

## Key decisions

**Replace a piece at a time.** A full rewrite would have frozen the product for months. I moved one area, checked it in production, deleted the old version and went on to the next. Old and new ran side by side for as long as a switch needed.

**Put the queue in the database.** The main database already had backups, monitoring and people who know it. Saving jobs there removed two servers and left one system to back up and watch.

**Finish by deleting.** A migration that leaves the old code behind adds a system. Each move ended with the removal of what it replaced.

![An order page in today's portal with products, totals, delivery date and stock status.](/work/backend-rebuild/04-portal-today.webp "Today's portal, on the rebuilt backend. Real screen, sample data.")

## Result

Two queue servers and three portals have been retired. People, AI assistants and scheduled jobs now share the same rules, which is what made later work such as [Reflex](/work/reflex-assistant) possible.

The stack also led to fixes in Effect itself, including one for [a workflow that could wait forever](https://github.com/Effect-TS/effect/pull/10791) after a failed save.

## Credit

I led the design and the migration and wrote much of the code, working with AI coding agents from 2026. Colleagues built many of the features that had to survive the move.
