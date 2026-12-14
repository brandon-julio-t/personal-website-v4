import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import {
  TypographyH3,
  TypographyH4,
  TypographyMuted,
  TypographyP,
} from "@/components/ui/typography";
import { getCaseStudies, getCaseStudy } from "@/lib/work";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "../_components/case-study-body";
import { MediaFrame } from "../_components/media-frame";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const caseStudy = await getCaseStudy((await params).slug);
  if (!caseStudy) notFound();

  return {
    title: `${caseStudy.title} | Brandon Julio Thenaro`,
    description: caseStudy.summary,
    openGraph: { images: caseStudy.cover.src },
    robots: caseStudy.draft ? { index: false } : undefined,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const caseStudy = await getCaseStudy((await params).slug);
  if (!caseStudy) notFound();

  return (
    <main className="flex flex-col gap-8">
      <BlurFade>
        <header className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-row flex-wrap items-center gap-2">
              <TypographyH3 asChild>
                <h1 className="min-w-0 wrap-anywhere">{caseStudy.title}</h1>
              </TypographyH3>
              {caseStudy.draft && <Badge variant="outline">DRAFT</Badge>}
            </div>
            <div className="flex flex-row flex-wrap justify-between gap-x-4">
              <TypographyMuted>{caseStudy.role}</TypographyMuted>
              <TypographyMuted className="italic">
                {caseStudy.period}
              </TypographyMuted>
            </div>
          </div>

          <TypographyP className="wrap-anywhere">
            {caseStudy.summary}
          </TypographyP>

          <ul aria-label="Stack" className="flex flex-row flex-wrap gap-1.5">
            {caseStudy.stack.map((item) => (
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
        <MediaFrame media={caseStudy.cover} alt={caseStudy.coverAlt} preload />
      </BlurFade>

      <BlurFade inView>
        <section className="flex flex-col gap-2">
          <TypographyH4 asChild>
            <h2>Key results</h2>
          </TypographyH4>
          <ul className="ml-6 list-disc text-base/relaxed">
            {caseStudy.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>
      </BlurFade>

      <BlurFade inView>
        <CaseStudyBody content={caseStudy.content} media={caseStudy.media} />
      </BlurFade>
    </main>
  );
}
