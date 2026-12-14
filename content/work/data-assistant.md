---
title: "A data assistant, from first idea to replacement"
period: "Mar 2025 to Sep 2026"
role: "Creator. Built the first version with contributions from colleagues, and built the second version."
stack: ["TypeScript", "Next.js", "React", "Convex", "AI SDK", "OpenAI models", "PostgreSQL", "Amazon Redshift", "MCP"]
summary: "An internal assistant that answered business questions from company data, rebuilt once as its own product and then replaced by something more useful."
results:
  - "Colleagues outside the product team were trying it within about two weeks of the first prototype"
  - "Rebuilt as a standalone product with saved conversations, charts and controlled access"
  - "Replaced by a shared assistant that answered a manager's sales question in Slack in its first week"
order: 10
cover: /work/data-assistant/cover.webp#sample
coverAlt: "A chart of units sold by product, with a written answer below it."
---

## The problem

At Farmio, a simple question such as "how did sales change this month?" often needed someone who could write a database query. Managers waited, and engineers were interrupted.

In March 2025 I wanted to see whether an AI model could close that gap. You would ask in plain language, and the assistant would write the query, run it and explain the answer.

## What I built, and the decisions behind it

**Version one: put it in front of people quickly.** The first version was a chat page inside our existing portal. Colleagues were trying it in April 2025, about two weeks after the first prototype. Charts followed a week later.

An early ten-question check on the smallest model got eight right. It handled simple questions well and struggled with complicated ones. It also did better when the person already knew how our data was organized, which was a warning sign: those were the people who needed it least.

**The feedback that mattered.** One colleague told us that once an answer appeared, they couldn't tell whether it was right. They wanted a link to the page where the real number lived.

I had been thinking about how to make answers more accurate. They were asking for a way to check them. Those are different problems, and the second is what decides whether someone uses the answer in their work.

![A paraphrased comment, I can't tell whether this is right, beside an answer card that links to its source report.](/work/data-assistant/feedback-to-source-link.webp#sample "The feedback that mattered, paraphrased, and the design idea it led to.")

**Version two: its own product.** In April 2026 I rebuilt it as a separate application. The main changes were:

- **Clear scope.** The assistant always knew which business and time zone a question was about. If the assistant gets "today" wrong, every number after it is wrong too.
- **Safe access.** It could only read data, worked from a separate reporting database, and was limited to approved people.
- **Visible work.** You could watch each step as it ran and stop it.
- **Saved conversations.** People could return to an analysis, search for it and continue.
- **Connected reports.** For a time it could also read and create saved dashboard reports. A colleague confirmed that it copied a ten-query dashboard in one go.

![Someone asks which products grew fastest this month. The assistant shows its steps, draws a chart and answers with a link to a report.](/work/data-assistant/ask-to-answer.mp4#sample "The second version's own chat interface, playing a scripted answer for a fictional shop. Concept: source links were a planned next step.")

**Deciding to replace it.** By September 2026 I could see the limit. The assistant was good at answering questions, but people had to open a separate website to ask them. It could report on the business without being able to help run it. Every improvement in AI tools also meant more work on my own chat application.

So I stopped extending it. I put the effort into a set of business tools that any capable assistant could use, under the same business rules as our portal. Then I connected those tools to a shared assistant, built on an open-source engine, in the places where colleagues already talk.

In its first week, a manager asked a sales question and got the answer in Slack. Scheduled reports were arriving by the next day. That assistant later grew into Reflex, which has been opened to 80+ staff. That number describes access, and I don't have a reliable count of active use.

![A timeline of three drawings: a page in the portal in March 2025, a separate application in April 2026 and an assistant in chat in September 2026.](/work/data-assistant/three-versions.webp#sample "Three versions, each closer to where people work.")

## Results

- A working first version in about two weeks, with early trials outside the product team.
- A second version with controlled, read-only access and saved work.
- A replacement that meets people in chat and can also send scheduled reports.

I don't have a verified accuracy rate, usage total or time saving for the first two versions. The ten-question check is too small to stand for real use.

## What I learned

- People trust an answer they can check. Show the source beside the number.
- A separate website is a real cost, even when it is well made.
- The lasting part was the safe connection to the business. The chat window was replaceable.
- It's fine to retire your own product. The second version taught me what the third one needed.

## What I'd do next

- Put a link to the underlying record or report beside every important figure.
- Build a larger set of real questions with known answers, and run it whenever the model changes.
- Measure weekly use from day one. I should have done that with the first version.

## Credit

I built the first version and the whole of the second. Fellow engineers added web search with sources and extra protection against unsafe queries to the first version, and the CTO merged several of its releases. A product colleague gathered early user feedback. The shared assistant runs on OpenClaw, an open-source project I contribute to and didn't create.
