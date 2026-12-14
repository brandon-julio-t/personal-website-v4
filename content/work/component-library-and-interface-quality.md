---
title: "A shared component library, and the quality checks that followed"
period: "Aug 2024 to now"
role: "Creator and main maintainer"
stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion", "Chromium"]
summary: "60+ shared React components that replaced an aging interface kit, followed by automated checks for layout, motion and difficult data."
results:
  - "60+ components built on shadcn/ui and Tailwind"
  - "Used in about two-thirds of supplier portal screens within 14 months"
  - "The old interface kit was fully removed in January 2026"
order: 8
cover: /work/component-library-and-interface-quality/cover.webp#sample
coverAlt: "Phone input and searchable picker in a light theme beside a date range calendar in a dark theme."
---

## The problem

Farmio's supplier portal is a working tool. People use it all day to manage orders, invoices, stock and deliveries, so most screens are tables, forms and dialogs.

By mid-2024 the old interface kit was holding us back. The same date picker or table looked and behaved differently from screen to screen. Adjusting one meant working around the kit's own styling. I had already helped standardize orders and invoices across three portals, and I could see that patching the old shared folder would not get us much further.

## What I built, and the decisions behind it

**A clean start beside the old one.** In August 2024 I opened a second component library next to the first and left the old one alone. New screens used the new parts. Old screens kept working until someone had a reason to touch them.

This meant living with two systems for over a year. In return, the migration could happen alongside product work.

**Built on shadcn/ui.** I chose shadcn/ui with Tailwind because you own the component's source. When finance needed a date range with presets, or logistics needed a kanban board, I could change the component itself.

I didn't write everything from scratch. Many of the 60+ components wrap shadcn and its accessible building blocks. My work was choosing, adapting and joining them into parts that fit our screens: tables, date ranges, phone inputs, searchable pickers, boards and motion.

![A date range, phone input, searchable picker, table and task board, shown in light and dark themes.](/work/component-library-and-interface-quality/component-gallery.webp#sample "Five of the 60+ component types, redrawn for this page.")

**Finishing the migration.** A half-finished migration is easy to leave behind. In January 2026 I removed the last pieces of the old kit, including its tables, icons and date pickers.

![Two bars: 0% of portal screens used the library in August 2024, and about two-thirds in November 2025.](/work/component-library-and-interface-quality/library-adoption.webp "About two-thirds of supplier portal screens used the library within 14 months.")

**Letting each app own its look.** By late 2026 we had three quite different products sharing one library. Then a dialog in one app appeared with another app's theme, because a styled component had been imported across products.

I split the library so that each app now owns its components and theme. Behavior such as translation and screen-size detection is still shared. One library was right for one portal. It became the wrong boundary once there were three products.

**Checks for what people kept noticing.** The same visual problems kept returning: a button that stopped short of the one above it, a row indented slightly too far, a sidebar that stuttered. Code review missed them because they only exist once the page is drawn.

So I directed the building of tools that open the real page in a browser:

- The layout check measures the edges of what is drawn, on desktop and phone widths, and outlines anything misaligned.
- The motion check presses a button several times and records every frame. It fails when the animation stutters or the page freezes.
- The difficult-data mode fills the portal with very long names, one-letter names, several writing systems and huge numbers. Another switch lengthens all interface text by about a third.

![Two sign-in forms. In the first, the button ends 48 pixels before the fields and is outlined in red. In the second, the edges line up.](/work/component-library-and-interface-quality/layout-check.webp#sample "The check measures what is drawn and marks what is out of line.")

![A customer table switches from ordinary names to very long, one-letter and non-Latin names, then its labels grow longer. The rows stay aligned.](/work/component-library-and-interface-quality/difficult-data.mp4#sample "Testing a screen with the names it will meet one day.")

Much of this later work was written with AI coding agents that I directed and reviewed. The checks matter even more for that reason: an agent can now find a crooked button before a person has to.

## Results

- The library grew to 60+ components.
- Within 14 months, about two-thirds of the supplier portal's screens used it.
- The old interface kit is gone from the codebase.
- In testing, the motion check failed a version of a sidebar with a known stutter on every run and passed the fixed one.

I never timed how long screens took to build before and after, so I have no speed claim to make.

## What I'd do next

- Keep a small public gallery of the components with invented data, so their behavior is easy to try.
- Test with people who rely on a keyboard or screen reader. Automated checks only catch part of that.
- Time a few typical screens, so that the next library decision has evidence behind it.

## Credit

I started the library, wrote most of its first components and have maintained it since. Fellow engineers contributed components and moved many screens over. Farmio's design team created the earlier visual language I had implemented in code. shadcn/ui, Radix, Base UI and Tailwind are open-source projects by other people.
