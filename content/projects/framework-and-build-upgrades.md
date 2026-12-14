---
title: "Framework and build upgrades"
period: "Jul 2024 to May 2025"
role: "Senior Software Engineer at Farmio"
stack:
  ["Bun", "Nx", "Prisma", "Next.js", "Express", "Tailwind CSS", "TypeScript"]
summary: "Six upgrades across five apps, released one at a time alongside normal product work."
cover: /work/framework-and-build-upgrades/cover.webp
coverAlt: "Six upgrades listed with old and new versions: Prisma 5.7 to 6.7, Next.js 13 to 14, Nx 16 to 21, npm to Bun in CI, Express 4 to 5, and Tailwind CSS 3 to 4."
coverCaption: "Versions before and after, July 2024 to May 2025."
---

## The problem

Farmio's product lives in one repository: four web portals, the server and the shared libraries. By mid-2024, several of its main tools were major versions behind.

Old versions cost a little every day. Installs were slow, fixes had already been made in releases we couldn't use, and each month of waiting made the next upgrade bigger.

## What I did

I led six upgrades between July 2024 and May 2025, while the team kept shipping features.

- **Prisma** 5.7 to 6.7, with the large schema split into readable files.
- **Next.js** 13 to 14.
- **Nx** 16 to 21, the tool that builds and tests the repository.
- **Bun** for installing packages in the build pipeline.
- **Express** 4 to 5, the server framework.
- **Tailwind CSS** 3 to 4, across the shared component library.

![Timeline of upgrades: Prisma 5.16 and Next.js 14.2 in July 2024, Nx 20 and Bun in November, Express 5 and Prisma 6 in December, Nx 20.3 in January, Tailwind CSS 4 in February, Nx 21 and Prisma 6.7 in May.](/work/framework-and-build-upgrades/02-timeline.webp "Upgrades by month, July 2024 to May 2025.")

## Key decisions

**One tool per release.** Upgrading everything together looks efficient until something breaks. With one change in each release, there is one suspect. Larger jumps, such as Nx, went out in three steps.

![Diagram: upgrade one tool, fix what it breaks, build and test every app, release it alone, then start the next one.](/work/framework-and-build-upgrades/03-order.webp "The routine each upgrade followed.")

**Follow the migration guide, then read the differences.** Automated migration scripts did the repetitive edits. The important part was what changed underneath. In Express 5, an empty request body arrives as "undefined" where it used to be an empty object, so I reviewed each place that relied on the old behaviour.

**Remove workarounds on the way.** Express 5 handles errors in asynchronous code by itself. That let us delete an extra package that existed only to patch the old version.

**Keep going.** An upgrade is easier when the last one is recent. Prisma moved three times in eleven months, and each step was smaller than one large jump would have been.

## Result

All five apps moved to newer major versions within eleven months, with product releases running throughout. The shared component library now runs on Tailwind CSS 4, and the team installs and builds with Bun.

## Credit

I led and carried out the upgrades. Farmio's CTO reviewed and merged them.
