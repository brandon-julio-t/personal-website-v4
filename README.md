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

## Add a case study

This repository is public, so commit only content that is ready for anyone to read.

1. Copy `content/work/coming-soon.md` to `content/work/<slug>.md` and fill in the front matter. Every field in the sample is required except `draft`. Add `order: 1`, `order: 2` and so on to set the position on `/work`.
2. Put images and videos in `public/work/<slug>/` and reference them as `/work/<slug>/<file>`.
   - Image or video: `![Alt text](/work/<slug>/orders.webp "Optional caption")`, on its own line.
   - Each `name.mp4` needs a poster beside it called `name.webp`, with the same proportions.
   - Add `#sample` to the end of a file's URL to show "Illustration with sample data".
3. `draft: true` shows the page in development and Vercel previews only. Remove it to publish.

Projects without a case study are listed in `content/more-projects.ts`.
