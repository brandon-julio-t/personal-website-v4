import type { Media } from "@/lib/work";
import Image from "next/image";

/** Reserves the media's exact space and keeps tall screenshots on screen. */
export function MediaFrame({
  media,
  alt,
  caption,
  preload,
}: {
  media: Media;
  alt: string;
  caption?: string;
  preload?: boolean;
}) {
  const { src, poster, width, height, isSample } = media;

  return (
    <figure className="flex flex-col gap-2">
      <div
        className="bg-muted mx-auto w-full overflow-hidden rounded-xl border"
        style={{ maxWidth: `calc(80svh * ${width / height})` }}
      >
        {poster ? (
          <video
            src={src}
            poster={poster}
            width={width}
            height={height}
            aria-label={alt}
            className="block h-auto w-full"
            controls
            muted
            playsInline
            preload="none"
          />
        ) : (
          <a href={src} target="_blank" className="block">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(min-width: 42rem) 40rem, 100vw"
              preload={preload}
              fetchPriority={preload ? "high" : undefined}
              className="block h-auto w-full"
            />
          </a>
        )}
      </div>

      {(caption || isSample) && (
        <figcaption className="text-muted-foreground flex flex-col items-center gap-1 text-center text-sm">
          {caption}
          {isSample && <SampleDataLabel />}
        </figcaption>
      )}
    </figure>
  );
}

export function SampleDataLabel() {
  return (
    <span className="text-muted-foreground text-xs italic">
      Illustration with sample data
    </span>
  );
}
