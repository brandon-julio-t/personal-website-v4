---
title: "Login and access control"
period: "May 2024 to Mar 2025"
role: "Senior Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "Node.js", "NextAuth.js", "PostgreSQL"]
summary: "Passwords replaced a text message at every sign-in, and a disabled account loses access on its next click."
cover: /work/login-and-access-control/cover.webp
coverAlt: "The Disable user dialog in the supplier portal, with both confirmation boxes ticked."
coverCaption: "Disabling an account takes effect at once."
---

## The problem

Farmio's portals signed people in with a code sent by SMS. Every login cost money, and people waited for a text before they could start work.

Access had a second gap. A signed-in browser stays signed in for weeks, so someone whose account had been switched off could keep working until that session ran out.

## What I built

- **Password login** across the supplier, customer and agent portals, with the SMS code kept for password resets.
- **Password rules that update as you type**, so people see which requirement is still missing before they submit.
- **Immediate removal of access.** The server looks up the account on each request and refuses a disabled one.
- **Limits on repeated requests** to the public servers.
- **Clearer errors**, shown on the same page instead of sending people back to the start.

![Silent 19-second clip. A salesperson signs in, a manager disables the account, the salesperson's next page returns no data, and a reload closes the portal to them.](/work/login-and-access-control/01-disable-an-account.mp4 "Two people, one account switched off. Real screens, sample data.")

## Key decisions

**Check the account, as well as the session.** A session proves that someone signed in at some point. It says nothing of what happened since. Reading the account record on each request closes that gap, for one small database lookup.

![Diagram: every click reads the session, looks up the account in the database, and either returns the page or refuses.](/work/login-and-access-control/03-access-check.webp "The account is checked on each request.")

**Keep the code for the moment it matters.** A code by phone is a good proof of identity and a poor daily routine. I moved it to password resets, where the extra step is worth it.

![The sign-in form with phone number and password, beside the reset form that sends a code.](/work/login-and-access-control/02-sign-in.webp "A password for every day, a code for resets. Real screens, sample data.")

**Release one portal at a time.** Each portal has different users. I shipped the agent portal, then the supplier portal, then the customer portal, and carried each lesson into the next.

## Result

People sign in without waiting for a text, and routine logins no longer use paid SMS. When someone leaves, disabling their account ends their access on the next click.

## Credit

I designed and built the login flows, the resets and the access checks. Farmio's CTO applied the request limits on the servers.
