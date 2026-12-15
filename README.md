This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Add a case study or project page

This repository is public, so commit only content that is ready for anyone to read.

Case studies and projects share one format and one address, `/work/<slug>`, so a slug must be unique across both folders.

| Page       | File                         | Shown on `/work` as          |
| ---------- | ---------------------------- | ---------------------------- |
| Case study | `content/work/<slug>.md`     | A large card                 |
| Project    | `content/projects/<slug>.md` | A card under "More Projects" |

1. Copy an existing file in the same folder and fill in the front matter. `results` is required for case studies and optional for projects. `coverCaption` and `draft` are always optional, and `order` sets the position of a case study.
2. For a project, add an entry with the same `slug` to `content/more-projects.ts`, which also sets the order. An entry without a `slug` has no page or link. When no screens exist, give it a `cover` and `coverAlt` for an illustration that says it is one. The card picture is the page's `cover`.
3. Put images and videos in `public/work/<slug>/` and reference them as `/work/<slug>/<file>`.
   - Image or video: `![Alt text](/work/<slug>/orders.webp "Optional caption")`, on its own line.
   - Each `name.mp4` needs a poster beside it called `name.webp`, with the same proportions.
   - Add `#demo` to the end of a file's URL to show "Real product, demo data", or `#sample` for "Illustration with sample data".
4. `draft: true` shows the page in development and Vercel previews only. Remove it to publish.
5. Write `{{contributions}}` and `{{projects}}` for the open-source totals on the GitHub profile. They refresh daily.
6. A modeled value must match the [CV](https://github.com/brandon-julio-t/curriculum-vitae) exactly: same figure, the word "modeled", and what it is made of. The formulas are in the comments of `src/cv.latest.tex`. Change the CV first.

## Open source on the home page

The list and its counts come from GitHub once a day, so a newly merged pull request shows by itself. To give a new project its own words, add it to `DETAILS` in `lib/open-source.ts`. To give it a sharper logo than its GitHub picture, add `public/open-source/<owner>.webp` and the owner to `LOGOS`. `content/open-source.json` is what shows if GitHub can't be reached during a first build.
