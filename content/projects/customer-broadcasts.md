---
title: "Customer broadcasts: one notice, every customer, every result"
period: "Feb to Aug 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "TypeScript",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "BullMQ",
    "WhatsApp",
    "SMS",
  ]
summary: "Staff write a service notice once, choose who should get it, and see which messages arrived."
cover: /work/customer-broadcasts/cover.webp
coverAlt: "The broadcast form in the supplier portal, with a holiday delivery notice written and the City centre customer group selected."
coverCaption: "One notice, sent to a chosen group."
---

## The problem

A public holiday changes the delivery schedule for every restaurant Farmio serves. Staff used to send that news one chat at a time, and nobody could see who had been told.

## What I built

A broadcast tool inside the supplier portal:

- **One message, written once**, with images or documents attached.
- **A recipient list staff can shape.** They filter by customer group or by customer, then tick or untick each person.
- **A status for every recipient**: pending, sending, sent or failed, with the time of the last attempt.
- **Resending**, for one person, for everyone, or only for the messages that failed.
- **SMS as a second channel**, added in August 2025 for customers who are easier to reach by text.

![Silent 18-second clip. A holiday notice is written, a customer group is picked, six names are checked, each message moves from Pending to Sent, and the one that failed is sent again.](/work/customer-broadcasts/01-send-a-notice.mp4 "From one notice to six delivered messages. Portal version of October 2025. Real screens, sample data.")

## Key decisions

**Treat a broadcast as many small jobs.** Each recipient gets their own job in a queue. One wrong number can't hold up the rest, and the page shows progress while messages are still going out.

![Six recipients with their delivery status. Five are Sent, one is Failed, and a menu offers Resend all or Resend failed only.](/work/customer-broadcasts/03-delivery-status.webp "Each recipient has their own status. Real screen, sample data.")

**Show the names before sending.** Choosing a group is fast, but a group can contain someone who shouldn't get this notice. The list opens with every contact visible, so the last check happens before the message leaves.

![The recipient list filtered to the City centre group, with six customers ticked.](/work/customer-broadcasts/02-recipients.webp "The group fills the list, and staff check every name. Real screen, sample data.")

**Make recovery one click.** Sending everything again would annoy the customers who already got the message. "Resend failed only" reaches the people who are still missing it.

**Reuse the contact records.** Recipients come from the same customer contacts used for orders and invoices. A phone number corrected in one place is correct here too.

## Result

Staff could reach a whole customer group from one page and account for every message. The feature ran for a year. I removed it in March 2026 when the business's needs changed, which kept the portal smaller and easier to look after.

## Credit

I designed and built the feature end to end, from the database to the screens. Farmio's CTO set up the servers behind the sending queue, and two engineers made smaller changes later.
