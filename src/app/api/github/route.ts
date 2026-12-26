import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export const revalidate = 3600;

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface RepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
}

function buildFallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (d.getDate() * 17 + d.getMonth() * 31 + i * 7) % 19;
    const count = seed < 6 ? 0 : seed < 11 ? 2 : seed < 15 ? 5 : seed < 18 ? 9 : 14;
    const level = (count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4) as
      | 0
      | 1
      | 2
      | 3
      | 4;
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return days;
}

export async function GET() {
  const username = PROFILE.githubUsername;

  let total = 660;
  let contributions: ContributionDay[] = [];
  let repos: RepoSummary[] = [];

  try {
    const contribRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      { next: { revalidate: 3600 } }
    );
    if (contribRes.ok) {
      const data = await contribRes.json();
      if (Array.isArray(data.contributions) && data.contributions.length > 0) {
        contributions = data.contributions.slice(-365);
        total =
          typeof data.total?.lastYear === "number"
            ? data.total.lastYear
            : contributions.reduce((acc, d) => acc + (d.count || 0), 0);
      }
    }
  } catch {
    // Graceful fallback below
  }

  if (contributions.length === 0) {
    contributions = buildFallbackDays();
  }

  try {
    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`,
      {
        headers: { "User-Agent": "debjit-portfolio-v2" },
        next: { revalidate: 3600 },
      }
    );
    if (repoRes.ok) {
      const raw = (await repoRes.json()) as RepoSummary[];
      repos = raw
        .filter((r) => r.name.toLowerCase() !== username.toLowerCase())
        .slice(0, 6)
        .map((r) => ({
          name: r.name,
          description: r.description,
          html_url: r.html_url,
          homepage: r.homepage,
          language: r.language,
          stargazers_count: r.stargazers_count,
        }));
    }
  } catch {
    // Graceful fallback below
  }

  if (repos.length === 0) {
    repos = [
      {
        name: "GeoHarmonix",
        description: "26-year NASA MODIS & VIIRS active-fire harmonization and burning calendar",
        html_url: "https://github.com/rosdebbu/GeoHarmonix",
        homepage: "https://geo-harmonix-delta.vercel.app",
        language: "Python",
        stargazers_count: 1,
      },
      {
        name: "foamtwin--cfd",
        description: "Browser-native 2D/3D CFD fluid & heat-transfer simulator",
        html_url: "https://github.com/rosdebbu/foamtwin--cfd",
        homepage: null,
        language: "TypeScript",
        stargazers_count: 0,
      },
      {
        name: "openn_fOam",
        description: "OpenFOAM CFD solver experiments & ParaView export pipelines",
        html_url: "https://github.com/rosdebbu/openn_fOam",
        homepage: null,
        language: "Makefile",
        stargazers_count: 0,
      },
    ];
  }

  return NextResponse.json({ total, contributions, repos });
}
