import lastKnown from "@/content/open-source.json";
import { unstable_cache } from "next/cache";

const GITHUB_USER = "brandon-julio-t";
const DAY = 60 * 60 * 24;

export interface UpstreamProject {
  /** GitHub account that owns the project. */
  owner: string;
  name: string;
  description: string;
  avatarUrl: string;
  merged: number;
  url: string;
}

/**
 * What to call a project and say about it. A project missing here still shows,
 * with the name and description it has on GitHub.
 */
const DETAILS: Record<string, { name: string; description: string }> = {
  openclaw: {
    name: "OpenClaw",
    description:
      "Open-source gateway for AI assistants. I made it more reliable and secure: busy assistants answer follow-ups, webhooks survive crash loops, and credentials stay hidden.",
  },
  "Effect-TS": {
    name: "Effect",
    description:
      "TypeScript framework for production systems. I made long-running workflows resume and wake on time, and gave database connections a way to recover.",
  },
  pingdotgg: {
    name: "T3 Code",
    description:
      "Workspace for AI coding agents. I made delegated work run to the end, reopened chats keep their text, and file links open at the right line.",
  },
  PostHog: {
    name: "PostHog",
    description:
      "Product analytics platform. I made AI calls show the right user and session, and added prompt cache usage for OpenAI Agents.",
  },
  pkgxdev: {
    name: "pkgx",
    description:
      "Package manager for developer tools. I moved OAuth2 Proxy onto Go releases with current security fixes.",
  },
  WhiskeySockets: {
    name: "Baileys",
    description:
      "WhatsApp library for Node.js. I gave apps a supported way to finish accepted messages before they shut down.",
  },
  anomalyco: {
    name: "OpenCode",
    description:
      "Open-source AI coding agent. I added Geist Mono to the fonts people can choose.",
  },
  dependabot: {
    name: "Dependabot",
    description:
      "GitHub's automatic dependency updates. I made them work for Bun projects that use Socket's security scanner.",
  },
  ibelick: {
    name: "Motion Primitives",
    description:
      "Animated components for React. I made three of them work straight after install.",
  },
  jdx: {
    name: "Pitchfork",
    description:
      "Process manager for developers. I got its ARM release running on Amazon Linux again.",
  },
  reactjs: {
    name: "React docs",
    description:
      "React's official documentation. I translated the guide to updating objects in state into Indonesian.",
  },
  visgl: {
    name: "deck.gl",
    description:
      "Large-scale maps and data visualization. I made tooltips and controls line up with the map in React apps.",
  },
};

/** Every well-known project with merged work, most merged first. */
export async function getUpstreamProjects(): Promise<UpstreamProject[]> {
  const live = await readMergedWork().catch((error) => {
    console.error(error);
    return lastKnown;
  });

  return live.map((project) => ({
    ...project,
    ...DETAILS[project.owner],
    url: `https://github.com/pulls?q=${encodeURIComponent(
      `is:pr is:merged author:${GITHUB_USER} user:${project.owner}`,
    )}`,
  }));
}

// A failed refresh throws, so the cache keeps serving the last good answer.
const readMergedWork = unstable_cache(
  async () => {
    const pullRequests: PullRequest[] = [];
    let after: string | null = null;

    do {
      const { search } = await queryGithub(after);
      pullRequests.push(...search.nodes);
      after = search.pageInfo.hasNextPage ? search.pageInfo.endCursor : null;
    } while (after);

    const byOwner = Map.groupBy(
      // Skips classmates' repositories and other personal ones.
      pullRequests.filter(({ repository }) => repository.stargazerCount >= 100),
      ({ repository }) => repository.owner.login,
    );
    if (byOwner.size === 0) throw new Error("GitHub returned no merged work");

    return Array.from(byOwner, ([owner, merged]) => {
      const [{ repository }] = merged.toSorted(
        (a, b) => b.repository.stargazerCount - a.repository.stargazerCount,
      );

      return {
        owner,
        name: repository.name,
        description: repository.description ?? "",
        avatarUrl: repository.owner.avatarUrl,
        merged: merged.length,
        stars: repository.stargazerCount,
      };
    }).sort((a, b) => b.merged - a.merged || b.stars - a.stars);
  },
  ["merged-work"],
  { revalidate: DAY },
);

interface PullRequest {
  repository: {
    name: string;
    description: string | null;
    stargazerCount: number;
    owner: { login: string; avatarUrl: string };
  };
}

async function queryGithub(after: string | null) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GITHUB_GRAPHQL_TOKEN}` },
    body: JSON.stringify({
      query: `
        query MergedWork($search: String!, $after: String) {
          search(query: $search, type: ISSUE, first: 100, after: $after) {
            pageInfo { hasNextPage endCursor }
            nodes {
              ... on PullRequest {
                repository {
                  name
                  description
                  stargazerCount
                  owner { login avatarUrl(size: 96) }
                }
              }
            }
          }
        }
      `,
      variables: {
        search: `is:pr is:merged is:public author:${GITHUB_USER} -user:${GITHUB_USER} -org:Farmio-io`,
        after,
      },
    }),
    cache: "no-store",
  });
  const { data } = (await response.json()) as {
    data?: {
      search: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        nodes: PullRequest[];
      };
    };
  };
  if (!data?.search) throw new Error(`GitHub search: ${response.status}`);

  return data;
}

/**
 * Fills {{contributions}} and {{projects}} with the totals on the GitHub
 * profile: fixes, reports and tests across upstream projects. They are rounded
 * down, so "99 across 27" reads "90+" and "20+".
 */
export async function fillContributionTotals(text: string) {
  if (!text.includes("{{contributions}}")) return text;

  const { contributions, projects } = await readProfileTotals().catch(
    (error) => {
      console.error(error);
      return { contributions: 99, projects: 27 };
    },
  );

  return text
    .replaceAll("{{contributions}}", roundDown(contributions))
    .replaceAll("{{projects}}", roundDown(projects));
}

const roundDown = (total: number) => `${Math.floor(total / 10) * 10}+`;

const readProfileTotals = unstable_cache(
  async () => {
    const response = await fetch(
      `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_USER}/HEAD/README.md`,
      { cache: "no-store" },
    );
    const totals = (await response.text()).match(
      /(\d+) contributions across (\d+) projects/,
    );
    if (!totals) throw new Error(`GitHub profile totals: ${response.status}`);

    return { contributions: Number(totals[1]), projects: Number(totals[2]) };
  },
  ["profile-totals"],
  { revalidate: DAY },
);
