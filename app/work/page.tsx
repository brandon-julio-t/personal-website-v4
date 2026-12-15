import { Button } from "@/components/ui/button";
import {
  TypographyH3,
  TypographyH4,
  TypographyMuted,
} from "@/components/ui/typography";
import { moreProjects } from "@/content/more-projects";
import { getCaseStudies, getProjects } from "@/lib/work";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "./_components/case-study-card";
import { ProjectCard } from "./_components/project-card";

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
    <main data-wide className="flex scroll-mt-40 flex-col gap-12">
      <div className="flex flex-col gap-4">
        <header className="flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <TypographyH3 asChild>
            <h1>Work</h1>
          </TypographyH3>
          <Button asChild>
            <Link href="https://github.com/brandon-julio-t" target="_blank">
              <FontAwesomeIcon icon={faGithub} />
              Open source on GitHub
              <ExternalLinkIcon />
            </Link>
          </Button>
        </header>

        {caseStudies.length > 0 && (
          <section>
            <h2 className="sr-only">Case studies</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {caseStudies.map((caseStudy, idx) => (
                <li key={caseStudy.slug}>
                  <CaseStudyCard caseStudy={caseStudy} preload={idx < 2} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="flex flex-col gap-8">
        <header className="mx-auto flex max-w-2xl flex-col gap-2 text-center">
          <TypographyH4 asChild>
            <h2>More Projects</h2>
          </TypographyH4>
          <TypographyMuted>
            <b>Built</b> means I did most or all of the work. <b>Co-built</b>{" "}
            means colleagues did a material part. <b>Led</b> means I directed
            and delivered it, with AI coding agents writing much of the code
            from 2026.
          </TypographyMuted>
        </header>

        {moreProjects.map(({ era, period, projects }) => (
          <section key={era} className="flex flex-col gap-3">
            <header className="flex flex-row flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-base font-medium">{era}</h3>
              <TypographyMuted className="italic">{period}</TypographyMuted>
            </header>

            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  page={pages.find(({ slug }) => slug === project.slug)}
                />
              ))}
            </ul>
          </section>
        ))}
      </section>
    </main>
  );
}
