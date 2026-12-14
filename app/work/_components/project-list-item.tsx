import type { Project } from "@/content/more-projects";
import { cn } from "@/lib/utils";
import type { WorkPage } from "@/lib/work";
import Image from "next/image";
import Link from "next/link";

/** A compact row, so the case study cards above stay the main feature. */
export function ProjectListItem({
  project: { title, summary, role, stack, result },
  page,
}: {
  project: Project;
  /** Absent when the project has no page. */
  page?: WorkPage;
}) {
  return (
    <li
      className={cn(
        "relative -mx-2 flex flex-row gap-4 rounded-lg p-2 text-sm",
        page &&
          "hover:bg-muted/50 has-[a:focus-visible]:ring-ring/50 transition has-[a:focus-visible]:ring-[3px]",
      )}
    >
      {page && (
        <div className="bg-muted relative mt-0.5 aspect-video w-24 shrink-0 self-start overflow-hidden rounded-md border sm:w-36">
          {/* The title beside it already names the link. */}
          <Image
            src={page.cover.src}
            alt=""
            fill
            sizes="(min-width: 40rem) 9rem, 6rem"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-col gap-0.5 wrap-anywhere">
        <h4 className="font-medium">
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
        <p className="text-muted-foreground leading-relaxed">{summary}</p>
        {result && <p>Result: {result}</p>}
        {role && (
          <p className="text-muted-foreground text-xs">
            {role} · {stack}
          </p>
        )}
      </div>
    </li>
  );
}
