import { Button } from "@/components/ui/button";
import { TypographyH4 } from "@/components/ui/typography";
import Link from "next/link";
import { workExperiences } from "./data";
import { WorkExperienceSection } from "./item";

export default function WorkExperience() {
  return (
    <section className="flex flex-col gap-4">
      <TypographyH4 className="text-center" asChild>
        <h2>Work Experience</h2>
      </TypographyH4>

      <section className="flex flex-col gap-4">
        {workExperiences.map((data, idx) => {
          return <WorkExperienceSection key={idx} data={data} />;
        })}
      </section>

      <div className="mx-auto w-full max-w-none sm:max-w-xs">
        <Button variant="outline" className="w-full" asChild>
          <Link href="/work">View case studies</Link>
        </Button>
      </div>
    </section>
  );
}
