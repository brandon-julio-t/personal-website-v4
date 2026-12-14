import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { parse } from "yaml";
import { fillContributionTotals } from "./open-source";

/** Folders in `content/`. */
const CASE_STUDIES = "work";
const PROJECTS = "projects";
const PUBLIC_DIRECTORY = path.join(process.cwd(), "public");

const REQUIRED_FIELDS = [
  "title",
  "period",
  "role",
  "stack",
  "summary",
  "cover",
  "coverAlt",
] as const;

interface FrontMatter {
  title: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  /** Required for case studies. */
  results?: string[];
  cover: string;
  coverAlt: string;
  coverCaption?: string;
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

export interface WorkPage extends Omit<FrontMatter, "cover" | "results"> {
  slug: string;
  results: string[];
  cover: Media;
  /** A tiny copy of the cover, shown until the real one loads. */
  coverBlur: string;
  content: string;
  /** Keyed by the URL as written in the Markdown. */
  media: Record<string, Media>;
}

/** The featured work, in order. */
export async function getCaseStudies(): Promise<WorkPage[]> {
  const caseStudies = await readPages(CASE_STUDIES);

  return caseStudies.sort(
    (a, b) =>
      (a.order ?? Infinity) - (b.order ?? Infinity) ||
      a.title.localeCompare(b.title),
  );
}

/** Pages behind the list in `content/more-projects.ts`, which sets the order. */
export function getProjects(): Promise<WorkPage[]> {
  return readPages(PROJECTS);
}

/** Case studies and projects share `/work/[slug]`. */
export async function getWorkPage(slug: string) {
  const pages = await Promise.all([
    readPages(CASE_STUDIES, slug),
    readPages(PROJECTS, slug),
  ]);

  return pages.flat().at(0);
}

async function readPages(folder: string, slug?: string) {
  const files = (
    await readdir(path.join(process.cwd(), "content", folder))
  ).filter((file) => (slug ? file === `${slug}.md` : file.endsWith(".md")));
  const pages = await Promise.all(files.map((file) => readPage(folder, file)));

  return pages.filter(
    ({ draft }) => !draft || process.env.VERCEL_ENV !== "production",
  );
}

async function readPage(folder: string, file: string): Promise<WorkPage> {
  const source = await fillContributionTotals(
    await readFile(path.join(process.cwd(), "content", folder, file), "utf8"),
  );
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`content/${folder}/${file} has no front matter`);

  const frontMatter = parse(match[1]) as FrontMatter;
  for (const field of REQUIRED_FIELDS) {
    if (!frontMatter[field]) {
      throw new Error(`content/${folder}/${file} is missing "${field}"`);
    }
  }
  if (folder === CASE_STUDIES && !frontMatter.results) {
    throw new Error(`content/${folder}/${file} is missing "results"`);
  }

  const content = match[2];
  const urls = Array.from(
    content.matchAll(/!\[[^\]]*\]\((\/[^\s)]+)/g),
    ([, url]) => url,
  );

  const cover = await readMedia(frontMatter.cover);

  return {
    ...frontMatter,
    results: frontMatter.results ?? [],
    slug: path.basename(file, ".md"),
    cover,
    coverBlur: await readBlur(cover.src),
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

async function readBlur(src: string) {
  const blur = await sharp(path.join(PUBLIC_DIRECTORY, src))
    .resize(16)
    .webp({ quality: 40 })
    .toBuffer();

  return `data:image/webp;base64,${blur.toString("base64")}`;
}
