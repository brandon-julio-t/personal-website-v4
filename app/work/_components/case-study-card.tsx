import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CaseStudy } from "@/lib/work";
import Image from "next/image";
import Link from "next/link";
import { DataLabel } from "./media-frame";

export function CaseStudyCard({
  caseStudy,
  preload,
}: {
  caseStudy: CaseStudy;
  preload: boolean;
}) {
  const { slug, draft, title, period, role, summary, results, cover } =
    caseStudy;

  return (
    <Card className="hover:border-ring has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-ring/50 relative gap-4 overflow-hidden pt-0 transition has-[a:focus-visible]:ring-[3px]">
      <div className="bg-muted relative aspect-video border-b">
        <Image
          src={cover.src}
          alt={caseStudy.coverAlt}
          fill
          sizes="(min-width: 42rem) 40rem, 100vw"
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="object-cover"
        />
      </div>

      <CardHeader>
        <CardTitle className="flex min-w-0 flex-row flex-wrap items-center gap-2 text-lg">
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
        {cover.label && <DataLabel>{cover.label}</DataLabel>}
      </CardContent>
    </Card>
  );
}
