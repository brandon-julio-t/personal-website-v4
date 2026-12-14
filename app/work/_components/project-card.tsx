import type { Project } from "@/content/more-projects";
import { fillContributionTotals } from "@/lib/open-source";
import { cn } from "@/lib/utils";
import type { WorkPage } from "@/lib/work";
import Link from "next/link";
import { CoverImage } from "./cover-image";

export async function ProjectCard({
  project: { title, summary, role, result },
  page,
}: {
  project: Project;
  /** Absent when the project has no page. */
  page?: WorkPage;
}) {
  return (
    <li
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border text-sm",
        page &&
          "hover:border-ring has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-ring/50 transition-colors has-[a:focus-visible]:ring-[3px]",
      )}
    >
      {page && (
        <CoverImage
          page={page}
          sizes="(min-width: 64rem) 20rem, 50vw"
          className="border-b"
        />
      )}

      <div className="flex flex-col gap-1 p-3 wrap-anywhere sm:p-4">
        <h4 className="leading-snug font-medium">
          {page ? (
            <Link
              href={`/work/${page.slug}`}
              className="outline-none after:absolute after:inset-0"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h4>
        <p
          className={cn(
            "text-muted-foreground leading-relaxed",
            page && "max-sm:hidden",
          )}
        >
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
