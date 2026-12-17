---
title: "One platform, two markets: building for Hong Kong"
period: "Nov 2025 to present"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "Next.js", "React", "Effect", "PostgreSQL"]
summary: "The portal that ran Singapore learned a second currency, language, address system and way to pay."
results:
  - "Live in Hong Kong since December 2025"
cover: /work/hong-kong-market-build/cover.webp
coverAlt: "Two invoices for the same order, one in English for Singapore and one in Chinese for Hong Kong."
---

## The problem

Farmio's platform grew up in Singapore. It assumed one currency, one tax, one time zone and a postal code on every address.

Hong Kong breaks each of those. There is no sales tax and there are no postal codes. Customers pay through a different bank network, and read their documents in Traditional Chinese.

## What I built

I led the work to make both markets run on the same platform, and built much of it. Each business now carries its own settings, and the screens follow.

- **Money:** Hong Kong dollars, local bank details and a payment QR code for the city's own transfer system.
- **Documents:** invoices and statements in Traditional Chinese, with fonts that cover every character.
- **Places:** addresses by district, local delivery days and courier handling.
- **Messages:** a separate WhatsApp connection and AI setup for each market.

![Silent clip: the order list in Singapore dollars, a switch to the Hong Kong business, then a Hong Kong order in Hong Kong dollars.](/work/hong-kong-market-build/01-walkthrough.mp4 "Switch the business, and the currency and addresses follow. Real screens, sample data.")

## Key decisions

**One codebase.** A separate copy for Hong Kong would have been quicker in the first week and slower in every week after. With one platform, an improvement made for one city is ready for the other.

![The same order as a Singapore invoice in English and a Hong Kong invoice in Traditional Chinese.](/work/hong-kong-market-build/02-same-order-two-invoices.webp "The same order, as each market expects to see it. Real documents, sample data.")

**Group deliveries by distance.** Our Singapore planning grouped stores by postal code. For Hong Kong I grouped them by how close they are on the map. That works in any city, so it became the way forward for both.

**Let the business own its currency.** The currency belongs to the supplier and flows to every order, invoice and report. Staff never choose it, and it stays fixed once sales begin, so old invoices always mean what they said.

![A Hong Kong order with three products, prices in Hong Kong dollars and a total.](/work/hong-kong-market-build/03-hong-kong-order.webp "The Hong Kong team uses the same order screen. Real screen, sample data.")

## Result

Hong Kong took its first orders in December 2025, and both markets have run on one platform since.

## Credit

Our Hong Kong colleagues defined the local requirements and tested with real customers. I led the technical work and built much of it.
