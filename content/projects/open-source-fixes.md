---
title: "Fixing problems where they start"
period: "Apr 2026 to present"
role: "Open-source contributor"
stack: ["TypeScript", "Effect", "OpenClaw", "T3 Code", "Go", "Open source"]
summary: "When a tool I rely on breaks, I find the cause and fix it in the project itself, so everyone who uses it benefits."
results:
  - "{{contributions}} contributions across {{projects}} projects, including fixes, reports and tests"
  - "Work merged in OpenClaw, Effect, T3 Code, Dependabot, Baileys and others"
  - "SGD 9K+ a year in modeled patch upkeep saved for Farmio by 8 OpenClaw fixes, and SGD 4K+ by 4 Effect fixes"
cover: /work/open-source-fixes/cover.webp
coverAlt: "Merged pull requests by Brandon in Effect, T3 Code and Dependabot on GitHub."
---

## The problem

Modern software stands on other people's work. When something underneath breaks, the quick answer is a workaround in your own code. It stays there for years, and everyone else who meets the same fault writes their own.

## How I work

I treat a fault in a tool as a fault I can help fix.

- **Find the cause.** I reduce the problem to the smallest example that still fails.
- **Report it clearly.** Maintainers get the steps, the evidence and the cause in one place.
- **Offer the fix.** Where I can, I send the change with a test that fails before it and passes after.
- **Test the final version.** If the maintainers choose another route, I check that it solves the original problem.

![Silent clip of public GitHub pages: merged changes in Effect, OpenClaw, T3 Code and Dependabot, then a list of contributions.](/work/open-source-fixes/01-merged-fixes.mp4 "Merged work in four projects. Public pages on GitHub.")

## A few examples

**Effect: tools that return nothing.** Effect's AI tool server promised a result even for tools that have none, so strict clients rejected calls that had succeeded. [My fix](https://github.com/Effect-TS/effect/pull/11161) corrected the promise.

![A merged pull request in Effect titled "Stop listing an outputSchema for McpServer tools without a result".](/work/open-source-fixes/02-merged-fix.webp "Merged into Effect. Public page on GitHub.")

**OpenClaw: messages sent while it was busy.** On some setups, a message that arrived during other work failed with a sign-in error. [My fix](https://github.com/openclaw/openclaw/pull/208294) makes waiting messages use the same account as the rest.

**T3 Code: work that stopped early.** A delegated task could be shut down while part of it was still running, and return an empty result. [My fix](https://github.com/pingdotgg/t3code/pull/52368) keeps it running until the work is finished.

**Dependabot: security checks for Bun.** Dependabot blocked the security scanner that Bun projects use, so their updates failed. [My fix](https://github.com/dependabot/proxy/pull/386) allows that one address and keeps the check in place.

**Baileys: messages lost on disconnect.** WhatsApp apps could lose messages they had already accepted. [My change](https://github.com/WhiskeySockets/Baileys/pull/3058) gives them a supported way to finish first.

**Metabase: filters that missed values.** Some filters searched only the first 1,000 values. I [reported it with a fix](https://github.com/metabase/metabase/issues/76143), and Metabase shipped the approach.

## Result

The list now has {{contributions}} contributions across {{projects}} projects. Many began as a problem at Farmio and ended as an improvement for everyone who uses the tool.

They pay back at home too. A fix merged upstream is a patch Farmio no longer carries through every upgrade: a modeled SGD 9K+ a year for 8 OpenClaw fixes and SGD 4K+ for 4 Effect fixes.

![The open-source section of Brandon's GitHub profile, with a table of projects, contributions and their status.](/work/open-source-fixes/03-public-list.webp "Every entry links to its public record. Public page on GitHub.")

The full list, with links, is on [my GitHub profile](https://github.com/brandon-julio-t).

## Credit

These projects belong to their maintainers, who reviewed, improved and sometimes rewrote what I sent. Several fixes were shared work, and my profile says which.
