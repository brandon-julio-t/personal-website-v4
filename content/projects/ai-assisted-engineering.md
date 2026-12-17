---
title: "Teaching coding agents to learn from their mistakes"
period: "Jan 2026 to present"
role: "Staff Software Engineer at Farmio"
stack: ["Claude Code", "Codex", "GitHub", "Lean", "TypeScript"]
summary: "Shared instructions, specialist guides, independent reviews and proof checks help AI coding agents avoid repeating mistakes."
cover: /work/ai-assisted-engineering/cover.webp
coverAlt: "Five steps: a mistake happens, find the cause, fix the instruction, add a check, every agent gets it."
---

## The problem

AI coding agents write good code quickly. They also start each task with no memory of the last one. An agent can repeat Monday's mistake on Tuesday, and report that something works when it has only been written.

With several agents working on the same product, a person correcting each one by hand becomes the bottleneck.

## What I built

I built a working system around the agents, stored with the code so that every agent and every colleague uses the same version.

- **Shared rules.** A short set of instructions that applies to every task, written in plain language.
- **Specialist guides.** Separate guides for jobs such as database changes, design, releases and incident reviews. An agent loads the one it needs.
- **Independent review.** A second agent reads the change without the first one's explanation, and looks for what it missed.
- **Proof before "done".** Agents run the tests, open the real screen and check again after release.

![Silent clip: five steps appear in order, from a mistake to a rule, a check and a lesson every agent receives.](/work/ai-assisted-engineering/01-mistake-to-check.mp4 "A mistake should only be expensive once.")

![Diagram of the five steps, with an arrow from the last back to the first.](/work/ai-assisted-engineering/02-learning-loop.webp "Every mistake becomes a rule and a check.")

## Key decisions

**Fix the instruction, then the code.** When an agent gets something wrong, the repair has two parts: the code, and the guidance that allowed it. The second part is what stops the next ten.

**Prefer a check to a reminder.** A written rule can be overlooked. Where a computer can test for the mistake, I add that test, and the rule can be shorter.

**Use stronger proof where money moves.** The rules that split a payment across invoices, and stock across orders, have mathematical proofs checked by a computer. They cover every possible input, where tests cover the examples someone thought of.

![Five rows describing what done needs: rules, behavior, review, the real screen and a check after release.](/work/ai-assisted-engineering/03-proof-before-done.webp "What an agent shows before it can say done.")

**Keep the rules short.** Each one costs attention on every task. I remove rules that a check now covers, or that newer models follow on their own.

## Result

The system has been in daily use since January 2026. It carries Farmio's work across the portal, the assistants and the infrastructure, including the [backend rebuild](/work/backend-rebuild) and the [release platform](/work/release-platform). Colleagues and agents read the same guides.

## Credit

I designed and lead the system. Colleagues' corrections and questions became many of its rules.
