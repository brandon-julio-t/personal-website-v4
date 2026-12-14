---
title: "Kokopilot: ask your business a question, get an answer you can check"
period: "Mar 2025 to Sep 2026"
role: "Creator. Built the first version with contributions from colleagues, and the whole of the second."
stack: ["TypeScript", "Next.js", "React", "Convex", "AI SDK", "OpenAI models", "PostgreSQL", "Amazon Redshift", "MCP"]
summary: "Farmio's business intelligence assistant. Ask in plain language, and it queries company data, draws the chart and explains the answer."
results:
  - "In front of colleagues two weeks after the first prototype"
  - "Grew from a page in the portal into its own product with saved conversations, charts and controlled access"
  - "Led to Reflex, the assistant now opened to 80+ staff"
order: 10
cover: /work/data-assistant/cover.webp#demo
coverAlt: "Kokopilot answering which customers grew fastest last month, with a bar chart of October and November by customer."
---

## The problem

At Farmio, a simple question such as "how did sales change this month?" often needed someone who could write a database query. Managers waited, and engineers were interrupted.

In March 2025 I wanted to see whether an AI model could close that gap. You would ask in plain language, and the assistant would write the query, run it and explain the answer. I called it Kokopilot.

## What I built, and the decisions behind it

**Version one: put it in front of people quickly.** The first version was a chat page inside our existing portal. Colleagues were trying it in April 2025, two weeks after the first prototype. Charts followed a week later. It reads only the signed-in company's own figures.

![Silent 21-second screen recording. Someone asks for the revenue trend, then the top five customers. Each answer arrives as a chart with a short explanation.](/work/data-assistant/kokopilot-in-the-portal.mp4#demo "Two questions answered inside the supplier portal, each with its figures and dates.")

**The feedback that mattered.** One colleague told us that once an answer appeared, they wanted a way to check it.

That became a design rule. Kokopilot states the period and the currency, and puts the figures behind a chart next to it.

![A Kokopilot answer with a bar chart, a one-line summary, a table of October and November revenue by customer, and a note on what was counted.](/work/data-assistant/answer-with-table.webp#demo "The chart, the figures behind it and what was counted, in one answer.")

**Version two: its own product.** In April 2026 I rebuilt Kokopilot as a separate application. The main changes were:

- **Clear scope.** The assistant always knew which business and time zone a question was about. Every date in an answer follows the person's own time zone.
- **Safe access.** It could only read data, worked from a separate reporting database, and was limited to approved people.
- **Visible work.** You could watch each step as it ran and stop it.
- **Saved conversations.** People could return to an analysis, search for it and continue.
- **Connected reports.** It could also read and create saved dashboard reports, and copied a ten-query dashboard in one go.

![Silent 23-second screen recording. Someone asks which customers grew fastest last month. Kokopilot runs a query, draws a bar chart and answers with a table.](/work/data-assistant/kokopilot-standalone.mp4#demo "The standalone Kokopilot writing a query, drawing the chart and explaining the result.")

**Taking it to where people talk.** By September 2026 the most valuable part was clear: the safe connection between an AI and the business. I put that lesson into a set of business tools that any capable assistant can use, under the same rules as our portal. Then I brought them into the chat apps where colleagues already work, built on an open-source engine.

In its first week, a manager asked a sales question and got the answer in Slack. Scheduled reports were arriving by the next day. That assistant grew into [Reflex](/work/reflex-assistant), which is now opened to 80+ staff.

## Results

- A working first version in two weeks, tried by colleagues outside the product team.
- A second version with controlled, read-only access and saved work.
- Its successor answers questions and sends scheduled reports in chat.

## What I learned

- People trust an answer they can check. Show the source beside the number.
- The safe connection to the business is the lasting part. Build that well and it can serve any interface.
- Meet people in the tool they already have open.

## What I'd do next

- Put a link to the underlying record or report beside every important figure.
- Let people save a question and get the answer every Monday.

## Credit

I created Kokopilot, built the first version and the whole of the second. Fellow engineers added web search with sources and extra protection against unsafe queries to the first version, and the CTO merged several of its releases. A product colleague gathered early user feedback. The shared assistant runs on OpenClaw, an open-source project I contribute to.
