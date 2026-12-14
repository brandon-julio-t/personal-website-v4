import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { WorkPage } from "@/lib/work";
import Link from "next/link";
import { CoverImage } from "./cover-image";

export function CaseStudyCard({
  caseStudy,
  preload,
}: {
  caseStudy: WorkPage;
  preload: boolean;
}) {
  const { slug, draft, title, period, role, summary, results } = caseStudy;

  return (
    <Card className="group hover:border-ring has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-ring/50 relative h-full gap-4 overflow-hidden pt-0 transition-colors has-[a:focus-visible]:ring-[3px]">
      <CoverImage
        page={caseStudy}
        sizes="(min-width: 64rem) 31rem, (min-width: 48rem) 50vw, 100vw"
        preload={preload}
        className="border-b"
      />

      <CardHeader>
        <CardTitle className="flex min-w-0 flex-row flex-wrap items-center gap-2 text-lg/snug">
          <h3 className="min-w-0 wrap-anywhere">
            <Link
              href={`/work/${slug}`}
              className="outline-none after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          {draft && <Badge variant="outline">DRAFT</Badge>}
        </CardTitle>
        <CardDescription className="flex flex-row flex-wrap justify-between gap-x-4">
          <span>{role}</span>
          <span className="italic">{period}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 text-sm/relaxed wrap-anywhere">
        <p>{summary}</p>
        <ul className="ml-4 list-disc">
          {results.slice(0, 3).map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
