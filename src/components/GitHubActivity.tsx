"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Star } from "lucide-react";
import { soundEngine } from "@/lib/sound";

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

interface GitHubPayload {
  total: number;
  contributions: ContributionDay[];
  repos: RepoSummary[];
}

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-[#e0ebe4]",
  1: "bg-[#8ae1af]",
  2: "bg-[#45bf82]",
  3: "bg-[#00925a]",
  4: "bg-[#005d36]",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function GitHubActivity() {
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [showRepos, setShowRepos] = useState(false);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: GitHubPayload | null) => {
        if (active && payload) setData(payload);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const weeks: ContributionDay[][] = [];
  const days = data?.contributions ?? [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="paper-sheet relative mt-9 rounded-xl p-5 sm:p-6 md:-rotate-[0.4deg] transition-transform duration-300 hover:rotate-0">
      {/* Translucent masking tape at top corners */}
      <span className="masking-tape -top-2.5 left-8 -rotate-[12deg]" aria-hidden="true" />
      <span className="masking-tape -top-2.5 right-8 rotate-[10deg]" aria-hidden="true" />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-semibold text-[#17221c]">
          {data
            ? `${data.total.toLocaleString()} contributions in the last year`
            : "Loading GitHub contributions…"}
        </p>
        <span className="h-4 text-[11px] text-[#54615a]">
          {hovered
            ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${hovered.date}`
            : ""}
        </span>
      </div>

      {/* Fluid 53-column grid — zero horizontal scrollbar */}
      <div className="pb-1">
        <div className="mb-1.5 flex justify-between px-0.5 text-[10px] font-medium text-[#7c8a82]">
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <div
          role="img"
          aria-label={
            data
              ? `${data.total} GitHub contributions in the last year`
              : "GitHub contributions heatmap"
          }
          className="grid grid-flow-col gap-[2px] sm:gap-[3px]"
        >
          {weeks.length > 0
            ? weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[2px] sm:gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      onMouseEnter={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`aspect-square w-full min-w-[6px] rounded-[2px] transition-transform hover:scale-125 ${
                        LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]
                      }`}
                    />
                  ))}
                </div>
              ))
            : Array.from({ length: 52 }).map((_, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[2px] sm:gap-[3px]">
                  {Array.from({ length: 7 }).map((__, dIdx) => (
                    <div
                      key={dIdx}
                      className="aspect-square w-full min-w-[6px] animate-pulse rounded-[2px] bg-[#e0ebe4]"
                    />
                  ))}
                </div>
              ))}
        </div>
      </div>

      {/* OSS Top Repositories Toggle */}
      <div className="mt-3.5 flex items-center justify-between border-t border-[#17221c]/10 pt-3 text-xs">
        <span className="text-[#54615a]">OSS contributions:</span>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowRepos((prev) => !prev);
          }}
          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold text-[#f57050] transition hover:bg-[#f57050]/10 hover:text-[#d95737]"
        >
          {showRepos ? "Hide top repositories" : "Show top repositories"}
          {showRepos ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showRepos && data && (
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {data.repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="group flex flex-col justify-between rounded-lg border border-[#17221c]/10 bg-white/75 p-3 transition hover:border-[#f57050]/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-[#17221c] group-hover:text-[#f57050]">
                    {repo.name}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-[#7c8a82] group-hover:text-[#f57050]" />
                </div>
                {repo.description && (
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#54615a]">
                    {repo.description}
                  </p>
                )}
              </div>
              <div className="mt-2 flex items-center gap-3 text-[11px] text-[#7c8a82]">
                {repo.language && <span>{repo.language}</span>}
                {repo.stargazers_count > 0 && (
                  <span className="inline-flex items-center gap-0.5">
                    <Star className="h-3 w-3 text-[#cd9c1f]" /> {repo.stargazers_count}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
