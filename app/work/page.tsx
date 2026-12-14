import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  TypographyH3,
  TypographyH4,
  TypographyMuted,
} from "@/components/ui/typography";
import { moreProjects } from "@/content/more-projects";
import { getCaseStudies, getProjects } from "@/lib/work";
import { ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "./_components/case-study-card";
import { ProjectListItem } from "./_components/project-list-item";

export const metadata: Metadata = {
  title: "Work | Brandon Julio Thenaro",
  description: "Case studies and projects by Brandon Julio Thenaro",
};

export default async function WorkPage() {
  const [caseStudies, pages] = await Promise.all([
    getCaseStudies(),
    getProjects(),
  ]);

  return (
    <main className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <BlurFade>
          <TypographyH3 asChild>
            <h1>Work</h1>
          </TypographyH3>
        </BlurFade>

        {caseStudies.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="sr-only">Case studies</h2>
            {caseStudies.map((caseStudy, idx) => (
              <BlurFade key={caseStudy.slug} delay={idx * 0.05} inView>
                <CaseStudyCard caseStudy={caseStudy} preload={idx === 0} />
              </BlurFade>
            ))}
          </section>
        )}
      </div>

      <section className="flex flex-col gap-6">
        <BlurFade inView>
          <TypographyH4 className="text-center" asChild>
            <h2>More Projects</h2>
          </TypographyH4>
          <TypographyMuted className="mt-2 text-center">
            <b>Built</b> means I did most or all of the work. <b>Co-built</b>{" "}
            means colleagues did a material part. <b>Led</b> means I directed
            and delivered it, with AI coding agents writing much of the code
            from 2026.
          </TypographyMuted>
        </BlurFade>

        {moreProjects.map(({ era, period, projects }) => (
          <BlurFade key={era} inView>
            <section className="flex flex-col gap-3">
              <header className="flex flex-row flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-base font-medium">{era}</h3>
                <TypographyMuted className="italic">{period}</TypographyMuted>
              </header>

              <ul className="flex flex-col gap-1">
                {projects.map((project) => (
                  <ProjectListItem
                    key={project.title}
                    project={project}
                    page={pages.find(({ slug }) => slug === project.slug)}
                  />
                ))}
              </ul>
            </section>
          </BlurFade>
        ))}
      </section>

      <BlurFade inView className="mx-auto w-full max-w-none sm:max-w-xs">
        <Button variant="outline" className="w-full" asChild>
          <Link href="https://github.com/brandon-julio-t" target="_blank">
            Open source on GitHub
            <ExternalLinkIcon />
          </Link>
        </Button>
      </BlurFade>
    </main>
  );
}
