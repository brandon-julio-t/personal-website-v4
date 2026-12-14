import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { parse } from "yaml";

const CONTENT_DIRECTORY = path.join(process.cwd(), "content/work");
const PUBLIC_DIRECTORY = path.join(process.cwd(), "public");

const REQUIRED_FIELDS = [
  "title",
  "period",
  "role",
  "stack",
  "summary",
  "results",
  "cover",
  "coverAlt",
] as const;

interface FrontMatter {
  title: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  results: string[];
  cover: string;
  coverAlt: string;
  /** Lower numbers come first. */
  order?: number;
  /** Drafts show in development and previews, never in production. */
  draft?: boolean;
}

export interface Media {
  src: string;
  /** Present for videos only. */
  poster?: string;
  width: number;
  height: number;
  /** Says whether the visual is the real product or a drawing. */
  label?: string;
}

export interface CaseStudy extends Omit<FrontMatter, "cover"> {
  slug: string;
  cover: Media;
  content: string;
  /** Keyed by the URL as written in the Markdown. */
  media: Record<string, Media>;
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const files = (await readdir(CONTENT_DIRECTORY)).filter((file) =>
    file.endsWith(".md"),
  );
  const caseStudies = await Promise.all(files.map(readCaseStudy));

  return caseStudies
    .filter(({ draft }) => !draft || process.env.VERCEL_ENV !== "production")
    .sort(
      (a, b) =>
        (a.order ?? Infinity) - (b.order ?? Infinity) ||
        a.title.localeCompare(b.title),
    );
}

export async function getCaseStudy(slug: string) {
  return (await getCaseStudies()).find((caseStudy) => caseStudy.slug === slug);
}

async function readCaseStudy(file: string): Promise<CaseStudy> {
  const source = await readFile(path.join(CONTENT_DIRECTORY, file), "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`content/work/${file} has no front matter`);

  const frontMatter = parse(match[1]) as FrontMatter;
  for (const field of REQUIRED_FIELDS) {
    if (!frontMatter[field]) {
      throw new Error(`content/work/${file} is missing "${field}"`);
    }
  }

  const content = match[2];
  const urls = Array.from(
    content.matchAll(/!\[[^\]]*\]\((\/[^\s)]+)/g),
    ([, url]) => url,
  );

  return {
    ...frontMatter,
    slug: path.basename(file, ".md"),
    cover: await readMedia(frontMatter.cover),
    content,
    media: Object.fromEntries(
      await Promise.all(
        urls.map(async (url) => [url, await readMedia(url)] as const),
      ),
    ),
  };
}

/** Added in Markdown after the file name, as in `/work/a/cover.webp#demo`. */
const LABELS: Record<string, string> = {
  demo: "Real product, demo data",
  sample: "Illustration with sample data",
};

/** Reads the dimensions so the page can reserve space before media loads. */
async function readMedia(url: string): Promise<Media> {
  const [src, fragment] = url.split("#");
  const poster = src.endsWith(".mp4")
    ? src.replace(/\.mp4$/, ".webp")
    : undefined;
  const { width, height } = await sharp(
    path.join(PUBLIC_DIRECTORY, poster ?? src),
  ).metadata();

  return { src, poster, width, height, label: LABELS[fragment] };
}
