---
title: "Testing AI like any other part of the product"
period: "Sep 2025 to present"
role: "Staff Software Engineer at Farmio"
stack:
  ["TypeScript", "AI evaluation", "Prompt caching", "OpenClaw", "Vercel AI SDK"]
summary: "Saved tasks run against each model several times, so we compare answers, reliability and cost before changing anything."
results:
  - "200+ saved checks for the Reflex assistant, many written from real mistakes"
  - "Found a caching fault in OpenClaw. The upstream fix raised reuse of repeated input from 70% to 97%"
cover: /work/ai-quality-and-cost-testing/cover.webp
coverAlt: "A table of five saved tasks and three models, with the number of runs each model passed."
---

## The problem

A new AI model arrives every few weeks and promises to be better. It can be better on average and still stop understanding one customer's way of ordering eggs.

Cost is just as quiet. A small change to how a request is built can double what it costs while every answer still looks right.

## What I built

- **A library of saved tasks.** When an assistant gets something wrong in a new way, I turn it into a repeatable test with invented names and numbers.
- **Repeated runs.** AI answers vary, so each task runs several times. A model has to pass consistently.
- **Side-by-side comparison.** The current model and the candidate get the same tasks, the same tools and the same settings as production.
- **Cost and speed beside quality.** Each run records what was sent, what was reused from the provider's cache and how long it took.

![Silent clip: a table fills in as three models run the same five tasks three times each. One candidate passes everything.](/work/ai-quality-and-cost-testing/01-same-tasks-each-model.mp4 "The same tasks for every model. Illustration with sample data.")

## Key decisions

**Test the outcome.** Two good answers can use different words. The checks look at what happened: the right product, the right quantity, no order created when there was a doubt.

**Use real mistakes.** Tests invented at a desk check what we already thought of. The ones that came from a real conversation catch what we didn't.

![Five saved tasks, such as "Photo of a damaged tray", with runs passed by three models.](/work/ai-quality-and-cost-testing/02-test-matrix.webp "One failing task is enough to keep looking. Illustration with sample data.")

**Follow the cost to its cause.** AI providers charge less for input they have seen before. My measurements showed warm requests in OpenClaw reusing only 70% of theirs. I traced the cause and [reported it publicly](https://github.com/openclaw/openclaw/issues/206421) with the numbers, and the maintainers' fix raised it to 97%.

![Bar chart: 70% of repeated input reused before the fix, 97% after.](/work/ai-quality-and-cost-testing/03-cache-reuse.webp "Warm requests in OpenClaw's Codex runtime, from the public report.")

![The public GitHub issue that reports the caching fault in OpenClaw, marked as done.](/work/ai-quality-and-cost-testing/04-public-report.webp "The report that led to the fix. Public page on GitHub.")

## Result

The Reflex assistant has 200+ saved checks. Changes to its model, instructions or tools run against the cases they could affect before they reach people, and a mistake we have fixed once has a test waiting for it.

## Credit

I designed the approach and led the work. Staff who use the assistants every day reported many of the mistakes that became tests.
