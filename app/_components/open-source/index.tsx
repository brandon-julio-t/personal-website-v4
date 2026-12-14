import { Button } from "@/components/ui/button";
import {
  TypographyH4,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";
import { getUpstreamProjects } from "@/lib/open-source";
import Image from "next/image";
import Link from "next/link";

// Project logos. New projects use their GitHub picture until one is added.
const LOGOS = new Set([
  "anomalyco",
  "dependabot",
  "effect-ts",
  "ibelick",
  "jdx",
  "openclaw",
  "pingdotgg",
  "pkgxdev",
  "posthog",
  "reactjs",
  "visgl",
  "whiskeysockets",
]);

export default async function OpenSource() {
  const projects = await getUpstreamProjects();

  return (
    <section className="flex flex-col gap-4">
      <TypographyH4 className="text-center" asChild>
        <h2>Open Source</h2>
      </TypographyH4>

      <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2">
        {projects.map(
          ({ owner, name, description, avatarUrl, merged, url }) => (
            <li key={owner} className="flex flex-row gap-3">
              <Image
                src={
                  LOGOS.has(owner.toLowerCase())
                    ? `/open-source/${owner.toLowerCase()}.webp`
                    : avatarUrl
                }
                alt=""
                width={40}
                height={40}
                className="mt-0.5 size-10 shrink-0 rounded-lg border bg-white object-contain"
              />

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <header className="flex flex-row flex-wrap items-baseline justify-between gap-x-2">
                  <TypographySmall className="text-base">
                    {name}
                  </TypographySmall>
                  <Button variant="link" className="h-fit p-0" asChild>
                    <Link href={url} target="_blank">
                      {merged} merged
                    </Link>
                  </Button>
                </header>
                <TypographyMuted className="text-sm/relaxed">
                  {description}
                </TypographyMuted>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
