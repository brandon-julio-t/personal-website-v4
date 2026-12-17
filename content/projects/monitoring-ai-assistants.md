---
title: "Knowing when an AI assistant has stopped working"
period: "Nov 2026 to present"
role: "Staff Software Engineer at Farmio"
stack: ["OpenClaw", "AWS", "OpenTofu", "TypeScript"]
summary: "Checks that ask whether each assistant's work reached someone, because one can look online while its jobs fail."
results:
  - "Covered four assistant environments within the first week"
cover: /work/monitoring-ai-assistants/cover.webp
coverAlt: "An OpenClaw dashboard where one scheduled job needs attention while the others are healthy."
---

## The problem

Farmio's assistants do a lot of work that nobody asks for in the moment: a morning summary, a stock reminder, a check on late deliveries.

Ordinary monitoring asks whether the server is up. An assistant can pass that test all day while its morning report sits unsent, because the model hit a usage limit or a chat connection dropped. The first sign is a person asking, "Did we get the report today?"

## What I built

Several assistants run on separate servers, for our own staff and for outside companies. I built one way to watch all of them.

- **Jobs.** Did it run on time, did it finish, and did the message arrive?
- **Conversations.** Did every message that came in get an answer?
- **Data.** Are the sources behind a report as fresh as they should be?
- **Recovery.** Are backups complete, and do they restore?
- **Upgrades.** A new version goes to a test system first. If it fails its checks, the previous one returns.

![Silent clip of an OpenClaw dashboard: a list of job runs with one error, the failed job's details, then a healthy backup check.](/work/monitoring-ai-assistants/01-online-but-failing.mp4 "One assistant, six jobs, one problem. Real OpenClaw screens, sample jobs.")

## Key decisions

**Ask for proof of the result.** "The job ran" is a weak claim. A check passes when there is evidence of the outcome, such as a delivered message or a restored backup with matching row counts.

![A failed job called Stock count reminder, with the message "Report was written, but nobody received it: delivery not confirmed."](/work/monitoring-ai-assistants/02-needs-attention.webp "The work was done and the message was lost. Real screen, sample job.")

**Say what is wrong in plain words.** An alert names the job, what people missed and the next step. Someone can act on it from a phone.

**Stay quiet when things are fine.** People learn to ignore a channel that talks all day. A healthy check leaves a record, and only a real problem sends a message.

![A list of six job runs. Five completed with a short result each, and one shows an error.](/work/monitoring-ai-assistants/03-all-runs.webp "Each run leaves its own evidence. Real screen, sample jobs.")

## Result

Four environments were covered by 7 November 2026, five days after I started. The same checks now come with every new assistant we set up, so a new company starts with monitoring on day one.

Several problems I found this way were in OpenClaw itself. I reported them there, and [many are now fixed for everyone](/work/open-source-fixes).

## Credit

I led the design, the checks and the recovery process. OpenClaw is an open-source project maintained by its own community.
