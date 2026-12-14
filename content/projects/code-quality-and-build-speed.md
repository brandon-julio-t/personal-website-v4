---
title: "Code quality and build speed"
period: "Sep 2023 to Feb 2024"
role: "Software Engineer at Farmio"
stack: ["TypeScript", "ESLint", "Nx", "Jest", "GitHub Actions", "Next.js"]
summary: "Stricter types, automatic checks and build caching, introduced in small steps while the team kept shipping."
results:
  - "First load of the customer dashboard fell from 11.9 to 4.7 seconds"
  - "Code sent to the browser for that page fell from 6.8 to 4.3 MB"
cover: /work/code-quality-and-build-speed/cover.webp
coverAlt: "A terminal showing checks for six projects finished from cache in 0.7 seconds."
---

## The problem

By late 2023, one codebase held three portals, the backend and two shared libraries. Every change waited for all of it to build. Pages were heavy. And loose types let mistakes through that a computer could have caught.

None of that is visible to a customer until it is. A slow page is a slow order.

## What I did

I led the cleanup alongside my feature work: stricter types, lint and formatting rules, tests for shared logic, build caching and lighter pages.

![Silent 13-second clip of a terminal. The first run checks six projects in 11.9 seconds. The second run reuses the results in 0.7 seconds.](/work/code-quality-and-build-speed/01-cached-run.mp4 "A replay of a real run on the original code.")

## Key decisions

**Find the reason the cache never worked.** Our build tool could skip unchanged projects, but every release started from zero. The cache was stored inside a folder that each release deletes. I moved it. From then on, a change to one portal rebuilt only that portal.

**Import only what the page uses.** Asking for one button was loading the whole interface library. I changed the imports across every portal, and the customer dashboard's first load fell from 11.9 to 4.7 seconds.

![Bar chart. First load: 11.9 seconds before, 4.7 after. Page code: 6.8 MB before, 4.3 after.](/work/code-quality-and-build-speed/02-page-weight.webp "The customer dashboard before and after the change.")

**Turn advice into a check.** A cleanup lasts until the next busy week. I added a lint rule that catches the heavy import, says what to write instead and fixes it automatically. No reviewer has to remember it, and no new colleague has to be told.

![A terminal showing the lint rule reject an import, suggest the right one and offer an automatic fix.](/work/code-quality-and-build-speed/03-a-rule-that-explains-itself.webp "The rule explains itself. Real output, shortened.")

**Choose small steps.** My first attempt at stricter types was one large change. I replaced it with small ones that landed file by file, so nobody's work had to stop for mine.

## Result

Pages loaded faster, releases skipped work that hadn't changed, and new code met the same standard without anyone policing it. The habit stayed with me: when I correct something twice, I make it a check.

## Credit

I led this work. The whole team wrote code under the new rules and adopted them as they went.
