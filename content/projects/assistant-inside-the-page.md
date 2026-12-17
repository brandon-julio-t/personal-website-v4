---
title: "An assistant that works on the page you have open"
period: "Mar to Jul 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "AI SDK"]
summary: "An assistant that could read and operate the screen in front of the user, inside their own browser."
cover: /work/assistant-inside-the-page/cover.webp
coverAlt: "An order page with an assistant beside it that has searched for the order, opened it and described it."
---

## The problem

Most AI assistants live in a separate window. The user describes the screen, the assistant explains which button to press, and the user presses it.

Our portal has many screens, and new staff had to learn where things were. I wanted to know what would happen if the assistant could see the same page and use it.

## What I built

Ko-Copilot was a sidebar inside the supplier portal. The user asked for something in plain words. The assistant read the page, typed in the filters, followed the links and answered from what it found.

It worked in the user's own browser, with the user's own access. Anything that person could open, it could open, and nothing more.

![Silent clip: a user asks for an order. The assistant reads the page, types the order number in the search box, opens the order and lists what is in it.](/work/assistant-inside-the-page/01-walkthrough.mp4 "It searches, opens and answers on the live page. Original interface restored from the code history, with scripted replies and sample data.")

## Key decisions

**Act like a person.** The assistant typed one character at a time and clicked real controls. Filters and menus then behaved exactly as they do for a user, with no special version of the portal to maintain.

**Check after every step.** Pages take time to load, and a click can land too early. After each action the assistant read the page again and confirmed the result before it continued.

**Show the work.** Each step appeared in the sidebar in a short sentence. A detailed view opened up the exact instruction and its result.

![The assistant's four steps listed beside the order it opened, with a short answer below them.](/work/assistant-inside-the-page/02-answer-beside-the-page.webp "The steps and the answer sit beside the page. Original interface, sample data.")

**Read the page as text.** I first gave it screenshots. Browser security got in the way, so I removed them and let it read the page's structure.

## Result

The experiment answered the question. An assistant can operate a real business screen. It also showed me the next step for daily work: give the assistant proper tools for orders, stock and payments.

I removed the sidebar in July 2026 and put that lesson into the [supplier operations agent](/work/supplier-operations-agent), and then into [Reflex](/work/reflex-assistant).

## Credit

I designed and built the experiment.
