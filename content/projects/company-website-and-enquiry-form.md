---
title: "Company website and enquiry form"
period: "Aug 2023 to present"
role: "Software Engineer at Farmio when it launched, now Staff Software Engineer"
stack: ["Next.js", "React", "Tailwind CSS", "AWS Lambda", "TypeScript"]
summary: "Farmio's public website in three languages, with a protected form that sends each enquiry to the right people."
results:
  - "Live at farmio.io in English, Simplified Chinese and Malay"
cover: /work/company-website-and-enquiry-form/cover.webp
coverAlt: "Farmio's website on a desktop screen, with the same page on a phone in front of it."
---

## The problem

Farmio sells to restaurants, works with food suppliers and talks to investors. In August 2023 it needed one public place that explained the company to all of them, and a way to catch every person who wanted to talk.

A contact form on a public website also attracts bots. Every junk message costs someone time, and hides a real customer.

## What I built

I built the site in my second month at Farmio, rebuilt it for the January 2024 redesign, and have looked after it since.

- **Three languages.** Visitors can read it in English, Simplified Chinese or Malay.
- **Separate pages for suppliers and restaurants.** Each explains the part of Farmio that matters to them.
- **One enquiry form.** It asks whether the person is a supplier, a restaurant or an investor, then delivers the message.

![Silent 15-second tour of farmio.io: the home page, the Chinese version, the supplier page and the enquiry form.](/work/company-website-and-enquiry-form/01-site-tour.mp4 "The live site, from home page to enquiry form.")

## Key decisions

**Build the pages ahead of time.** The site is static, so every page is ready before anyone asks for it. It loads fast, costs little to host and has no server to keep running.

**Check for bots on the server.** The browser asks for a score, but my server code decides. An enquiry with a low score stops there, before it reaches a single inbox.

![Farmio's contact form with fields for name, email, phone, company, type of visitor and message.](/work/company-website-and-enquiry-form/02-enquiry-form.webp "One form for suppliers, restaurants and investors.")

**Never lose a lead.** Each enquiry goes to a spreadsheet, an email and the team chat at the same time. If one of them is slow or down, the others still receive it and the team gets an alert. The same enquiry is never emailed twice.

![Diagram: the form passes a bot check, then goes to a spreadsheet, email and team chat. A low score is rejected.](/work/company-website-and-enquiry-form/04-enquiry-path.webp "Each enquiry reaches three places at once.")

![The Farmio home page in Simplified Chinese.](/work/company-website-and-enquiry-form/03-chinese-site.webp "The same page in Simplified Chinese.")

## Result

The site has been Farmio's front door since 2023, and it's live at [farmio.io](https://farmio.io).

## Credit

I built the website and the enquiry service. The CEO wrote the copy, the design team drew the pages, and the CTO and other engineers contributed to the site.
