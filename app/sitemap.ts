import { getCaseStudies, getProjects } from "@/lib/work";
import type { MetadataRoute } from "next";

const SITE_URL = "https://www.brandonjuliothenaro.my.id";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = (await Promise.all([getCaseStudies(), getProjects()])).flat();

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: "weekly", priority: 0.8 },
    ...pages.map(({ slug }) => ({
      url: `${SITE_URL}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
