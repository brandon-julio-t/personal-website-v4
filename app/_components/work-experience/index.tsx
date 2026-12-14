import { Button } from "@/components/ui/button";
import {
  TypographyH4,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";
import { getCaseStudies } from "@/lib/work";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { workExperiences } from "./data";

export default async function WorkExperience() {
  const { length: caseStudyCount } = await getCaseStudies();

  return (
    <section className="flex flex-col gap-6">
      <TypographyH4 className="text-center" asChild>
        <h2>Work Experience</h2>
      </TypographyH4>

      {workExperiences.map((experience) => (
        <section key={experience.jobTitle} className="flex flex-col gap-4">
          <header className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <div className="flex flex-row flex-wrap items-center gap-2">
              <TypographySmall className="text-base">
                {experience.jobTitle}
              </TypographySmall>
              <span className="flex flex-row items-center gap-2">
                <TypographyMuted>@</TypographyMuted>
                <Button variant="link" className="h-fit p-0 text-base" asChild>
                  <Link href={experience.companyUrl} target="_blank">
                    {experience.companyName}
                  </Link>
                </Button>
              </span>
            </div>

            <TypographyMuted className="italic">
              {experience.period}
            </TypographyMuted>
          </header>

          <TypographySmall className="text-sm/relaxed font-normal">
            {experience.description}
          </TypographySmall>

          {experience.hasCaseStudies && (
            <Button
              size="lg"
              className="my-2 h-12 w-full text-base sm:mx-auto sm:w-fit sm:px-8 sm:has-[>svg]:px-8"
              asChild
            >
              <Link href="/work">
                See {caseStudyCount} case studies with real screens
                <ArrowRightIcon />
              </Link>
            </Button>
          )}
        </section>
      ))}
    </section>
  );
}
