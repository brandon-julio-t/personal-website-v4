import Footer from "@/components/common/footer";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import { ThemeProvider } from "@/components/theme-provider";
import { JOB_TITLE } from "@/config";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = localFont({
  src: [
    {
      path: "./CommitMonoV143/CommitMono-400-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./CommitMonoV143/CommitMono-400-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./CommitMonoV143/CommitMono-700-Regular.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./CommitMonoV143/CommitMono-700-Italic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-mono",
});

const SITE_URL = "https://www.brandonjuliothenaro.my.id";
const DESCRIPTION =
  "Staff Software Engineer at Farmio, owning engineering end to end from product and AI to AWS infrastructure and production. AI ordering creates 85% of customer orders in Singapore and Hong Kong. 100+ open-source contributions to OpenClaw, Effect and T3 Code. Open to remote roles.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Brandon Julio Thenaro | ${JOB_TITLE}`,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Brandon Julio Thenaro",
    title: `Brandon Julio Thenaro | ${JOB_TITLE}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@brandon_julio_t",
    title: `Brandon Julio Thenaro | ${JOB_TITLE}`,
    description: DESCRIPTION,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Brandon Julio Thenaro",
  jobTitle: JOB_TITLE,
  url: SITE_URL,
  email: "mailto:brandon.julio.t@icloud.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Medan",
    addressCountry: "ID",
  },
  worksFor: {
    "@type": "Organization",
    name: "Farmio",
    url: "https://farmio.io",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "BINUS University" },
  sameAs: [
    "https://www.linkedin.com/in/brandonjuliothenaro/",
    "https://github.com/brandon-julio-t",
    "https://x.com/brandon_julio_t",
  ],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Effect",
    "PostgreSQL",
    "AWS",
    "AI agents",
    "MCP",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ConvexClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}

            <Footer />
          </ThemeProvider>

          <SpeedInsights />
          <Analytics />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
