import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import {
  TypographyH3,
  TypographyH4,
  TypographyMuted,
  TypographyP,
} from "@/components/ui/typography";
import { getCaseStudies, getProjects, getWorkPage } from "@/lib/work";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaFrame } from "../_components/media-frame";
import { WorkPageBody } from "../_components/work-page-body";

export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = await Promise.all([getCaseStudies(), getProjects()]);

  return pages.flat().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const page = await getWorkPage((await params).slug);
  if (!page) notFound();

  return {
    title: `${page.title} | Brandon Julio Thenaro`,
    description: page.summary,
    openGraph: { images: page.cover.src },
    robots: page.draft ? { index: false } : undefined,
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const page = await getWorkPage((await params).slug);
  if (!page) notFound();

  return (
    <main className="flex flex-col gap-8">
      <BlurFade>
        <header className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-row flex-wrap items-center gap-2">
              <TypographyH3 asChild>
                <h1 className="min-w-0 wrap-anywhere">{page.title}</h1>
              </TypographyH3>
              {page.draft && <Badge variant="outline">DRAFT</Badge>}
            </div>
            <div className="flex flex-row flex-wrap justify-between gap-x-4">
              <TypographyMuted>{page.role}</TypographyMuted>
              <TypographyMuted className="italic">
                {page.period}
              </TypographyMuted>
            </div>
          </div>

          <TypographyP className="wrap-anywhere">{page.summary}</TypographyP>

          <ul aria-label="Stack" className="flex flex-row flex-wrap gap-1.5">
            {page.stack.map((item) => (
              <li key={item} className="flex">
                <Badge variant="outline" className="font-semibold">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        </header>
      </BlurFade>

      <BlurFade delay={0.1}>
        <MediaFrame
          media={page.cover}
          alt={page.coverAlt}
          caption={page.coverCaption}
          preload
        />
      </BlurFade>

      {page.results.length > 0 && (
        <BlurFade inView>
          <section className="flex flex-col gap-2">
            <TypographyH4 asChild>
              <h2>Key results</h2>
            </TypographyH4>
            <ul className="ml-6 list-disc text-base/relaxed">
              {page.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </section>
        </BlurFade>
      )}

      <BlurFade inView>
        <WorkPageBody content={page.content} media={page.media} />
      </BlurFade>
    </main>
  );
}
