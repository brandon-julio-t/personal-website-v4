---
title: "A shared component library, and the quality checks that followed"
period: "Aug 2024 to now"
role: "Creator and main maintainer"
stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion", "Chromium"]
summary: "60+ shared React components that replaced an aging interface kit, followed by automated checks for layout, motion and difficult data."
results:
  - "60+ components built on shadcn/ui and Tailwind"
  - "Used in two-thirds of supplier portal screens within 14 months"
  - "SGD 25K+ in modeled engineering time, from an hour saved on each of 600+ screen files"
  - "The old interface kit was fully removed in January 2026"
order: 8
cover: /work/component-library-and-interface-quality/close-up.webp
coverAlt: "The same date range calendar in the light theme and the dark theme."
---

## The problem

Farmio's supplier portal is a working tool. People use it all day to manage orders, invoices, stock and deliveries, so most screens are tables, forms and dialogs.

By mid-2024 the old interface kit was holding us back. The same date picker or table looked and behaved differently from screen to screen. Adjusting one meant working around the kit's own styling. I had already helped standardize orders and invoices across three portals, and I could see that patching the old shared folder would not get us much further.

## What I built, and the decisions behind it

**A clean start beside the old one.** In August 2024 I opened a second component library next to the first and left the old one alone. New screens used the new parts. Old screens kept working until someone had a reason to touch them.

The migration happened alongside product work.

**Built on shadcn/ui.** I chose shadcn/ui with Tailwind because you own the component's source. When finance needed a date range with presets, or logistics needed a kanban board, I could change the component itself.

Many of the 60+ components build on shadcn and its accessible building blocks. My work was choosing, adapting and joining them into parts that fit our screens: tables, date ranges, phone inputs, searchable pickers, boards and motion.

![The Add user dialog in the dark theme, with a phone input, dropdowns, filters, status badges and a table behind it.](/work/component-library-and-interface-quality/component-gallery.webp#demo "A dialog, phone input, dropdowns, badges and a table from the library, in the supplier portal.")

**Finishing the migration.** In January 2026 I removed the last pieces of the old kit, including its tables, icons and date pickers.

![Two bars: 0% of portal screens used the library in August 2024, and two-thirds in November 2025.](/work/component-library-and-interface-quality/library-adoption.webp "Two-thirds of supplier portal screens used the library within 14 months.")

**Letting each app own its look.** By late 2026 we had three quite different products sharing one library. I split the library so that each app now owns its components and theme. Behavior such as translation and screen-size detection is still shared. One library suited one portal. Three products need three looks and one set of behavior.

**Checks for what people kept noticing.** Some visual problems only exist once the page is drawn: a button that stops short of the field above it, a row indented slightly too far, a sidebar that stutters. Code review can't see them.

So I directed the building of tools that open the real page in a browser:

- The layout check measures the edges of what is drawn, on desktop and phone widths, and outlines anything misaligned.
- The motion check presses a button several times and records every frame. It fails when the animation stutters or the page freezes.
- The difficult-data mode fills the portal with very long names, one-letter names, several writing systems and huge numbers. Another switch lengthens all interface text by a third.

![Two sign-in forms. In the first, the button ends 5 pixels before the password field and the tool outlines both in red. In the second, the edges line up.](/work/component-library-and-interface-quality/layout-check.webp#demo "The layout check on the portal's sign-in page. It catches a button that is 5 pixels short.")

![Silent 19-second screen recording of the customer list with very long names, one-word names, several writing systems and a name that contains code. Then every label becomes longer and accented.](/work/component-library-and-interface-quality/difficult-data.mp4#demo "The portal's customer list under difficult names, then with every label lengthened.")

Much of this later work was written with AI coding agents that I directed and reviewed. The checks matter even more for that reason: an agent can now find a crooked button before a person has to.

## Results

- The library grew to 60+ components.
- Within 14 months, two-thirds of the supplier portal's screens used it. SGD 25K+ in modeled engineering time, at an hour saved on each of 600+ screen files.
- The old interface kit is gone from the codebase.
- In testing, the motion check failed a version of a sidebar with a known stutter on every run and passed the fixed one.

## What I'd do next

- Keep a small public gallery of the components with invented data, so their behavior is easy to try.
- Extend the automated checks to keyboard and screen reader use.

## Credit

I started the library, wrote most of its first components and have maintained it since. Fellow engineers contributed components and moved many screens over. Farmio's design team created the earlier visual language I had implemented in code. shadcn/ui, Radix, Base UI and Tailwind are open-source projects by other people.
