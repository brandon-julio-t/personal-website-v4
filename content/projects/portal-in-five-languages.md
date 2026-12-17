---
title: "One portal, five languages"
period: "Nov 2025 to Nov 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "React Intl", "Next.js"]
summary: "The whole supplier portal in English, Indonesian, Simplified and Traditional Chinese, and Japanese, with a check that keeps it complete."
cover: /work/portal-in-five-languages/cover.webp
coverAlt: "The supplier portal in Japanese, with its menu, filters and customer table translated."
---

## The problem

The people who use our portal work in different languages. An office manager in Singapore reads English. A warehouse team in Hong Kong reads Traditional Chinese. Many colleagues speak Indonesian.

Translating a screen once is easy. Keeping hundreds of screens translated, while the product changes every day, is the real work. One forgotten label turns a Chinese page into a mix of two languages.

## What I built

I started with Chinese in November 2025, for the Hong Kong launch. In August 2026 I extended it to the full portal and added Indonesian, and in November I added Japanese.

A user changes language from the account menu. The page switches on the spot, and their work stays where it was. Numbers and dates follow the language too.

![Silent clip: the credit score page changes from English to Traditional Chinese, Japanese, Indonesian and Simplified Chinese from the account menu.](/work/portal-in-five-languages/01-walkthrough.mp4 "The same page in five languages. Real screens, sample data.")

## Key decisions

**Make a missing translation fail the build.** I wrote a check that reads the code, collects every piece of text a user can see and compares it with each language file. New text without a translation stops the release. It also finds translations that nothing uses, so the files stay tidy.

**Use the English sentence as the key.** Many projects give text a code name such as `order.list.title`. Ours uses the real sentence. A developer, or an AI agent, can search for the words on the screen and land on the right line of code.

**Treat Chinese as two languages.** Simplified and Traditional Chinese differ in wording as well as characters. Each has its own file, and Hong Kong's follows local usage.

![The credit score page in English, Traditional Chinese, Simplified Chinese, Japanese and Indonesian.](/work/portal-in-five-languages/02-same-screen-five-languages.webp "Menus, filters, headings and numbers all follow. Real screens, sample data.")

## Result

Every screen in the portal is available in all five languages. Adding Japanese became a matter of supplying one file, because the check listed exactly what was needed.

## Credit

I built the language system, the check and the rollout. Colleagues in Singapore and Hong Kong corrected the wording their teams use.
