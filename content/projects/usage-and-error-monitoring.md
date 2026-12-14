---
title: "Usage and error monitoring"
period: "Nov 2024 to Apr 2025"
role: "Senior Software Engineer at Farmio"
stack: ["PostHog", "TypeScript", "Next.js", "Node.js", "React Native", "AI SDK"]
summary: "Page views, errors and AI calls in one place, linked to the person who was affected."
cover: /work/usage-and-error-monitoring/cover.webp
coverAlt: "A list of events from one visit, with a server exception highlighted in red."
coverCaption: "One visit, with the error in context."
---

## The problem

When something broke, the first report came from a customer or a colleague. By then the details were gone: which page, which account, what they had clicked.

AI features made this harder. A strange answer leaves no error behind, so the only evidence was a screenshot.

## What I built

I introduced PostHog and connected every part of the product to it.

- **Web portals**: each page view, linked to the signed-in person and their supplier.
- **Server**: every unhandled error, recorded with the account that triggered it.
- **Customer app**: screens and signed-in users.
- **AI features**: each model call, with its input, output, cost and speed, tagged by the feature that made it.
- **Feature switches**, so a new screen can be opened to a few people before everyone.

![The invoice page beside the events it sends: the user is recognised, pages open and close, and a failed invoice lookup is recorded as an exception.](/work/usage-and-error-monitoring/02-event-stream.webp "Events sent by the portal and its server during one visit. Real events, sample data.")

## Key decisions

**Put the person at the centre.** A log line says that something failed. A timeline says that this person opened invoices, searched for one and hit an error. I attached the same identity to browser events, server errors and AI calls so that they line up.

![Diagram: web portals, the customer app, the API server and AI features all report to PostHog, where the team finds the failure and who it affected.](/work/usage-and-error-monitoring/03-sources.webp "Four sources, one timeline per person.")

**Report errors where they are already caught.** The server has one place that handles unexpected errors. Reporting from there covered every endpoint at once, with no extra code in each feature.

**Label AI calls by feature from the start.** Ordering, customer service and data questions all call similar models. A label on each call shows which feature is slow, expensive or giving poor answers.

**Remove the noise.** After launch, a harmless browser warning filled the error list. I fixed its cause the same day, so that a new entry means something.

## Result

Engineers could open an error and see who met it and what led up to it, without waiting for a complaint. The AI records gave later work on quality, speed and cost real calls to learn from.

## Credit

I led the setup across web, server and AI. A colleague worked with me on the customer app, and Farmio's CTO managed the production keys.
