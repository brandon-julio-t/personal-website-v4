import { cn } from "@/lib/utils";
import type { WorkPage } from "@/lib/work";
import { PlayIcon } from "lucide-react";
import Image from "next/image";

/** A card thumbnail. The fixed shape and blurred copy keep fast scrolling full. */
export function CoverImage({
  page: { cover, coverAlt, coverBlur, media },
  sizes,
  preload,
  className,
}: {
  page: WorkPage;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const hasVideo = Object.values(media).some(({ poster }) => poster);

  return (
    <div
      className={cn(
        "bg-muted relative aspect-video overflow-hidden",
        className,
      )}
    >
      <Image
        src={cover.src}
        alt={coverAlt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={coverBlur}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.02]"
      />

      {hasVideo && (
        <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-black/60 text-white">
          <PlayIcon aria-hidden className="size-3 fill-current" />
          <span className="sr-only">Includes a video</span>
        </span>
      )}
    </div>
  );
}
