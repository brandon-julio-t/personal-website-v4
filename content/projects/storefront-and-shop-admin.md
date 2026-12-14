---
title: "Storefront and shop admin"
period: "Aug 2025"
role: "Senior Software Engineer at Farmio"
stack:
  [
    "Next.js",
    "Convex",
    "Convex Auth",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
  ]
summary: "An online shop for a small seller, with guest checkout, live orders and an admin side, built in two weeks."
cover: /work/storefront-and-shop-admin/cover.webp
coverAlt: "A pottery shop's storefront on a computer, with the same shop on a phone showing three items in the cart."
coverCaption: "One shop on desktop and phone."
---

## The problem

A small seller who takes orders by chat needs very little to sell online: a page with products, a way to order and a list of what came in. Most shop software starts with far more than that.

I wanted to see how quickly a complete version could exist, from sign-up to a recorded payment.

## What I built

A working shop platform in two weeks.

**For the customer**

- A shop page with pictures and search.
- A cart that works without an account.
- Discounts, a delivery date and a short checkout.

**For the seller**

- Products with pictures, categories and codes.
- Orders with items, payments and a status that updates on every open screen.
- Customers, staff access and more than one shop under the same company.

![Silent 19-second clip. A shopper adds mugs and a bowl, checks out as a guest and sees a confirmation. The seller then opens the same order and the product list.](/work/storefront-and-shop-admin/01-shop-to-order.mp4 "From the first tap to the seller's screen. Real screens, sample data.")

## Key decisions

**Let people buy first.** Creating an account is where many shoppers stop. Each visitor gets a private, temporary identity in the background, so the cart is safe and nobody has to sign up.

![The storefront with a search box and products shown as large picture cards.](/work/storefront-and-shop-admin/02-storefront.webp "The customer's side of the shop. Real screen, sample data.")

**Never trust a price from the browser.** The shop page sends only products and quantities. The server looks up each price when the order is created, so a changed page can't change the bill.

**Start every seller with a practice shop.** A new company gets a second shop filled with sample products, customers and orders. Sellers can click everything before adding their own.

![The admin product list with pictures, categories, descriptions and prices.](/work/storefront-and-shop-admin/03-products.webp "The seller's side of the same shop. Real screen, sample data.")

**Make room for growth early.** In the second week I moved from one shop per person to companies with many shops and many staff. Every admin action checks that the person belongs to that company.

## Result

A seller could sign up, add products, share a link and receive an order, all in one product. It set the pattern for the [real-time apps](/work/real-time-apps-and-team-coaching) that followed.

## Credit

I designed and built it.
