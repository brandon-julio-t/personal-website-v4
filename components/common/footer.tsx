"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { SparklesCore } from "../ui.aceternity/sparkles";
import { TypographyMuted } from "../ui/typography";

const Footer = () => {
  const { resolvedTheme } = useTheme();

  return (
    <footer className="container flex max-w-2xl flex-col items-center gap-3 text-center">
      <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
        Built with
      </p>

      <ul className="flex flex-row flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm">
        {credits.map((credit) => (
          <li key={credit.name}>
            <Link
              href={credit.href}
              target="_blank"
              className="text-muted-foreground hover:text-foreground focus-visible:text-foreground underline-offset-4 transition-colors hover:underline"
            >
              {credit.name}
            </Link>
          </li>
        ))}
      </ul>

      <TypographyMuted className="text-xs">
        &copy; {new Date().getFullYear()} Brandon Julio Thenaro
      </TypographyMuted>

      <div className="relative mt-3 h-24 w-full">
        {/* Gradients */}
        <div className="absolute inset-x-[12.5%] top-0 h-[2px] bg-linear-to-r from-transparent via-indigo-500 to-transparent blur-xs" />
        <div className="absolute inset-x-[12.5%] top-0 h-px bg-linear-to-r from-transparent via-indigo-500 to-transparent" />
        <div className="absolute inset-x-[37.5%] top-0 h-[5px] bg-linear-to-r from-transparent via-sky-500 to-transparent blur-xs" />
        <div className="absolute inset-x-[37.5%] top-0 h-px bg-linear-to-r from-transparent via-sky-500 to-transparent" />

        {/* Core component */}
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="h-full w-full"
          particleColor={resolvedTheme === "dark" ? "#FFFFFF" : "#000000"}
        />

        {/* Radial Gradient to prevent sharp edges */}
        <div className="bg-background absolute inset-0 h-full w-full [mask-image:radial-gradient(320px_120px_at_top,transparent_20%,white)]"></div>
      </div>
    </footer>
  );
};

const credits = [
  {
    href: "https://react.dev?uwu=true",
    name: "React",
  },
  {
    href: "https://nextjs.org?uwu=true",
    name: "Next.js",
  },
  {
    href: "https://tailwindcss.com",
    name: "Tailwind CSS",
  },
  {
    href: "https://ui.shadcn.com",
    name: "shadcn/ui",
  },
  {
    href: "https://ui.aceternity.com",
    name: "Aceternity UI",
  },
  {
    href: "https://magicui.design",
    name: "Magic UI",
  },
  {
    href: "https://devicon.dev",
    name: "Devicon",
  },
  {
    href: "https://fortawesome.com",
    name: "Fortawesome",
  },
  {
    href: "https://www.tradingview.com",
    name: "TradingView",
  },
  {
    href: "https://trends.google.com/trends",
    name: "Google Trends",
  },
  {
    href: "https://serpapi.com",
    name: "SerpApi",
  },
  {
    href: "https://banterbubbles.com",
    name: "Banter Bubbles",
  },
];

export default Footer;
