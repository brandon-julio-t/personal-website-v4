import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  TypographyH4,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";
import Link from "next/link";

const GITHUB_USER = "brandon-julio-t";

// Merged pull requests as of 2026-11-30.
const contributions = [
  {
    name: "OpenClaw",
    scope: "repo:openclaw/openclaw",
    merged: 13,
    description: (
      <>
        Fixes found while running OpenClaw in production for WhatsApp
        assistants: dropped webhook deliveries during crash-loop recovery,
        credential exposure in MCP inspection, and lost conversation history
        during tool continuations.
      </>
    ),
  },
  {
    name: "Effect",
    scope: "repo:Effect-TS/effect",
    merged: 5,
    description: (
      <>
        Durable workflow redelivery and clock wake-ups, PostgreSQL connection
        retries, and MCP toolkit service requirements.
      </>
    ),
  },
  {
    name: "T3 Code",
    scope: "repo:pingdotgg/t3code",
    merged: 4,
    description: (
      <>
        Streaming text on reopened threads, file links that open at the right
        line, and sidebar animation fixes.
      </>
    ),
  },
  {
    name: "PostHog",
    scope: "org:PostHog",
    merged: 2,
    description: (
      <>
        AI analytics: user and session IDs from the Vercel AI SDK, and cache
        token reporting for OpenAI Agents.
      </>
    ),
  },
  {
    name: "deck.gl, pkgx, and Pitchfork",
    scope: "repo:visgl/deck.gl repo:pkgxdev/pantry repo:jdx/pitchfork",
    description: (
      <>
        Widget alignment in deck.gl&apos;s React bindings, Go build security
        updates in the pkgx pantry, and a release build fix in Pitchfork.
      </>
    ),
    merged: 4,
  },
];

function pullRequestsUrl(contribution: (typeof contributions)[number]) {
  const query = `is:pr is:merged author:${GITHUB_USER} ${contribution.scope}`;
  return `https://github.com/pulls?q=${encodeURIComponent(query)}`;
}

export default function OpenSource() {
  return (
    <section className="flex flex-col gap-4">
      <BlurFade inView>
        <TypographyH4 className="text-center" asChild>
          <h2>Open Source</h2>
        </TypographyH4>
      </BlurFade>

      <ul className="flex flex-col gap-4">
        {contributions.map((contribution, idx) => (
          <BlurFade key={contribution.name} delay={idx * 0.05} inView>
            <li className="flex flex-col gap-1">
              <header className="flex flex-row flex-wrap items-baseline justify-between gap-x-2">
                <TypographySmall className="text-base">
                  {contribution.name}
                </TypographySmall>
                <Button variant="link" className="h-fit p-0" asChild>
                  <Link href={pullRequestsUrl(contribution)} target="_blank">
                    {contribution.merged} merged pull requests
                  </Link>
                </Button>
              </header>
              <TypographyMuted className="text-sm/relaxed">
                {contribution.description}
              </TypographyMuted>
            </li>
          </BlurFade>
        ))}
      </ul>
    </section>
  );
}
