"use client";

import { Markdown } from "@/components/markdown";
import type { CaseStudy } from "@/lib/work";
import { useMemo } from "react";
import type { Components } from "react-markdown";
import { MediaFrame } from "./media-frame";

export function CaseStudyBody({
  content,
  media,
}: Pick<CaseStudy, "content" | "media">) {
  const components = useMemo<Components>(
    () => ({
      p: ({ node, children }) => {
        const [child] = node?.children ?? [];
        const isFigure =
          node?.children.length === 1 &&
          child.type === "element" &&
          child.tagName === "img";

        // A figure is not valid inside a paragraph.
        return isFigure ? children : <p>{children}</p>;
      },
      a: ({ href, children }) => (
        <a
          href={href}
          className="text-primary underline underline-offset-4"
          target={href?.startsWith("http") ? "_blank" : undefined}
        >
          {children}
        </a>
      ),
      img: ({ src, alt, title }) => (
        <MediaFrame
          media={media[String(src)]}
          alt={alt ?? ""}
          caption={title}
        />
      ),
    }),
    [media],
  );

  return (
    <div className="flex flex-col gap-4 text-base/relaxed wrap-break-word [&>*+h2]:mt-4">
      <Markdown content={content} components={components} />
    </div>
  );
}
