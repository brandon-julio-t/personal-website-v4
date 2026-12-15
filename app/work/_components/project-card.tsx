import type { Project } from "@/content/more-projects";
import { fillContributionTotals } from "@/lib/open-source";
import type { WorkPage } from "@/lib/work";
import Image from "next/image";
import Link from "next/link";
import { CoverImage } from "./cover-image";

export async function ProjectCard({
  project: { title, summary, role, stack, result, cover, coverAlt },
  page,
}: {
  project: Project;
  /** Absent when the project has no page. */
  page?: WorkPage;
}) {
  if (!page) {
    return (
      <li className="flex flex-col overflow-hidden rounded-xl border text-sm">
        {cover && (
          <div className="bg-muted relative aspect-video overflow-hidden border-b">
            <Image
              src={cover}
              alt={coverAlt ?? ""}
              fill
              sizes="(min-width: 64rem) 20rem, 50vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="flex flex-col gap-1 p-3 wrap-anywhere sm:p-4">
          <h4 className="leading-snug font-medium">{title}</h4>
          <p className="text-muted-foreground leading-relaxed max-sm:hidden">
            {summary}
          </p>
          {stack && (
            <p className="text-muted-foreground text-xs max-sm:hidden">
              {stack}
            </p>
          )}
        </div>
      </li>
    );
  }

  return (
    <li className="group hover:border-ring has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-ring/50 relative flex flex-col overflow-hidden rounded-xl border text-sm transition-colors has-[a:focus-visible]:ring-[3px]">
      <CoverImage
        page={page}
        sizes="(min-width: 64rem) 20rem, 50vw"
        className="border-b"
      />

      <div className="flex flex-col gap-1 p-3 wrap-anywhere sm:p-4">
        <h4 className="leading-snug font-medium">
          <Link
            href={`/work/${page.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h4>
        <p className="text-muted-foreground leading-relaxed max-sm:hidden">
          {summary}
        </p>
        {result && (
          <p className="leading-relaxed">
            {await fillContributionTotals(result)}
          </p>
        )}
        {role && (
          <p className="text-muted-foreground text-xs max-sm:hidden">{role}</p>
        )}
      </div>
    </li>
  );
}
