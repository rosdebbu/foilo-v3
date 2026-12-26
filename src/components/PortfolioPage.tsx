"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cpu,
  FileText,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  RotateCcw,
  Satellite,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RECOGNITIONS,
  SKILL_GROUPS,
  STICKERS,
  type ProjectItem,
  type RecognitionItem,
} from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";
import { CuttingMatDecor } from "@/components/CuttingMatDecor";
import { Navbar } from "@/components/Navbar";
import { GitHubActivity } from "@/components/GitHubActivity";
import { DraggableSticker } from "@/components/DraggableSticker";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ContactModal } from "@/components/ContactModal";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";

const CARD_TILTS = [
  "-rotate-[1.4deg]",
  "rotate-[1.1deg]",
  "-rotate-[0.9deg]",
  "rotate-[1.3deg]",
  "-rotate-[1.1deg]",
  "rotate-[0.8deg]",
];

const POLAROID_TILTS = [
  "-rotate-[2deg]",
  "rotate-[1.6deg]",
  "-rotate-[1.2deg]",
  "rotate-[1.8deg]",
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function MilestoneHeaderArt({ id }: { id: string }) {
  switch (id) {
    case "nasa-space-apps":
      return (
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#0b1c36] via-[#13325b] to-[#1d4ed8]">
          <Satellite className="h-9 w-9 text-[#fde047] drop-shadow" />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-sky-200/90">
            NASA · 2026
          </span>
        </div>
      );
    case "zenodo-paper":
      return (
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#143326] via-[#1f4d38] to-[#047857]">
          <BookOpen className="h-9 w-9 text-[#a7f3d0] drop-shadow" />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-emerald-200/90">
            ZENODO DOI
          </span>
        </div>
      );
    case "srmist-gnn":
      return (
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#27174d] via-[#4c1d95] to-[#6d28d9]">
          <FlaskConical className="h-9 w-9 text-[#ddd6fe] drop-shadow" />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-violet-200/90">
            GNN · 1B LLM
          </span>
        </div>
      );
    case "openzess-oss":
      return (
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f766e]">
          <Cpu className="h-9 w-9 text-[#ff8b6d] drop-shadow" />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-teal-200/90">
            251 COMMITS
          </span>
        </div>
      );
    default:
      return (
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#082032] via-[#123d59] to-[#0369a1]">
          <Sparkles className="h-9 w-9 text-[#7dd3fc] drop-shadow" />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] text-sky-200/90">
            WASM · PINN
          </span>
        </div>
      );
  }
}

function MedalColor(tone: RecognitionItem["badgeTone"]): string {
  switch (tone) {
    case "gold":
      return "text-[#cd9c1f]";
    case "emerald":
      return "text-[#00925a]";
    case "violet":
      return "text-[#7c3aed]";
    default:
      return "text-[#f57050]";
  }
}

export function PortfolioPage() {
  const [soundOn, setSoundOn] = useState(false);
  const [portraitMode, setPortraitMode] = useState<"day" | "night">("day");
  const [hackathonStart, setHackathonStart] = useState(0);
  const [expandedExp, setExpandedExp] = useState<Record<string, boolean>>({
    "srmist-fellow": true,
  });
  const [stickerOffsets, setStickerOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [contactOpen, setContactOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleCount = 4;
  const maxStart = Math.max(0, RECOGNITIONS.length - visibleCount);
  const visibleHackathons = RECOGNITIONS.slice(
    hackathonStart,
    hackathonStart + visibleCount
  );

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  const togglePortrait = () => {
    soundEngine.playClick();
    setPortraitMode((prev) => (prev === "day" ? "night" : "day"));
  };

  const handleStickerMove = (id: string, next: { x: number; y: number }) => {
    setStickerOffsets((prev) => ({ ...prev, [id]: next }));
  };

  const resetStickers = () => {
    soundEngine.playClick();
    setStickerOffsets({});
  };

  const hasMovedStickers = Object.keys(stickerOffsets).length > 0;
  const expStickers = STICKERS.filter((s) => s.section === "experience");
  const projStickers = STICKERS.filter((s) => s.section === "projects");

  return (
    <div className="relative min-h-screen">
      <CuttingMatDecor />

      <div className="relative z-10">
        <Navbar onConnectClick={() => setContactOpen(true)} />

        <main className="mx-auto max-w-[1060px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
          {/* 1. PROFILE HERO (2-column Polaroid + Lined Sticky Note Bio) */}
          <section id="profile" aria-label={PROFILE.name} className="scroll-mt-24">
            <div className="grid items-start gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr] lg:gap-10">
              {/* Left: Pinned Interactive Day/Night Polaroid Photo */}
              <div className="mx-auto w-[240px] md:mx-0 md:w-full">
                <button
                  type="button"
                  onClick={togglePortrait}
                  aria-label={`Switch portrait photo (currently ${portraitMode})`}
                  title="Click to switch Day / Night photo"
                  className="paper-sheet group relative block w-full -rotate-[2.5deg] cursor-pointer rounded-md p-3 pb-6 text-left transition-transform duration-300 hover:rotate-0"
                >
                  <span className="pushpin" aria-hidden="true" />
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#bab7b0]">
                    <Image
                      src={portraitMode === "day" ? PROFILE.portraitDay : PROFILE.portraitNight}
                      alt={`${PROFILE.name} (${portraitMode})`}
                      width={320}
                      height={320}
                      priority
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="font-hand text-base text-[#17221c]">
                      debjit · {portraitMode}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e0ebe4] px-2 py-0.5 text-[10px] font-semibold text-[#005d36]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00925a]" />
                      Open to Internships
                    </span>
                  </div>
                </button>
              </div>

              {/* Right: Heading, Stamp Socials, Handwritten Tagline, Lined Sticky-Note Bio */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="text-shadow-on-mat text-3xl font-bold tracking-tight text-[#f4f2ea] sm:text-4xl">
                    {PROFILE.name}
                  </h1>

                  {/* Circular white stamp social buttons */}
                  <div className="flex items-center gap-2">
                    {[
                      { label: "X", href: PROFILE.socials.twitter, icon: XIcon },
                      { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: Linkedin },
                      { label: "GitHub", href: PROFILE.socials.github, icon: Github },
                    ].map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        onClick={() => soundEngine.playClick()}
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#1f432f]/25 bg-[#f4f2ea] text-[#17221c] shadow-[0_4px_10px_rgba(9,26,17,0.3)] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#f57050]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                    <button
                      type="button"
                      aria-label="Email"
                      title={`Email (${PROFILE.email})`}
                      onClick={() => {
                        soundEngine.playClick();
                        setContactOpen(true);
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#1f432f]/25 bg-[#f4f2ea] text-[#17221c] shadow-[0_4px_10px_rgba(9,26,17,0.3)] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#f57050]"
                    >
                      <Mail className="h-4 w-4" />
                    </button>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Resume PDF"
                      title="Resume PDF"
                      onClick={() => soundEngine.playClick()}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#1f432f]/25 bg-[#f4f2ea] text-[#17221c] shadow-[0_4px_10px_rgba(9,26,17,0.3)] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#f57050]"
                    >
                      <FileText className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Handwritten Coral Tagline + Sound Toggle */}
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <p className="font-hand text-lg text-[#ff8b6d] sm:text-xl">
                    {PROFILE.tagline}
                  </p>
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={soundOn ? "Mute sound effects" : "Unmute sound effects"}
                    title={soundOn ? "Mute sound effects" : "Unmute sound effects"}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition ${
                      soundOn
                        ? "border-[#ff8b6d]/60 bg-[#f57050] text-white"
                        : "border-[#d2d574]/30 bg-[#122b1e]/70 text-[#e8e5d6] hover:border-[#ff8b6d]/60"
                    }`}
                  >
                    {soundOn ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Sound on</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#ff8b6d]" />
                        <span>Sound</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Tilted Pale-Yellow Lined Sticky-Note Bio Card */}
                <div className="lined-sticky-note mt-5 p-5 sm:p-6 md:rotate-[0.6deg] transition-transform duration-300 hover:rotate-0">
                  <ul className="space-y-2.5 text-[14px] leading-[28px] text-[#17221c] sm:text-[14.5px]">
                    {PROFILE.bioBullets.map((segments, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f57050]" />
                        <span>
                          {segments.map((seg, sIdx) =>
                            seg.href ? (
                              <a
                                key={sIdx}
                                href={seg.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => soundEngine.playClick()}
                                className="link-squiggle font-semibold text-[#17221c] transition hover:text-[#d95737]"
                              >
                                {seg.text}
                              </a>
                            ) : (
                              <span
                                key={sIdx}
                                className={seg.strong ? "font-semibold text-[#17221c]" : undefined}
                              >
                                {seg.text}
                              </span>
                            )
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Taped GitHub Contribution Heatmap Card */}
            <GitHubActivity />
          </section>

          {/* 2. HACKATHONS & RECOGNITION (Catenary Fairy-Light String + Clothespin Polaroids) */}
          <section
            id="hackathons"
            aria-label="Hackathons and Recognition"
            className="mt-20 scroll-mt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f57050]/20 ring-1 ring-[#ff8b6d]/40">
                  <Trophy className="h-4.5 w-4.5 text-[#ff8b6d]" />
                </span>
                <div>
                  <h2 className="text-shadow-on-mat text-2xl font-bold tracking-tight text-[#f4f2ea]">
                    Hackathons{" "}
                    <span className="font-hand font-normal text-[#ff8b6d]">
                      &amp; recognition
                    </span>
                  </h2>
                  <div className="mt-1 h-[3px] w-14 rounded-full bg-[#f57050]" />
                </div>
              </div>

              {/* Circular Carousel Controls */}
              <div
                role="group"
                aria-label="Browse hackathons"
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  aria-label="Show earlier hackathons"
                  disabled={hackathonStart === 0}
                  onClick={() => {
                    soundEngine.playClick();
                    setHackathonStart((p) => Math.max(0, p - 1));
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d2d574]/30 bg-[#122b1e]/80 text-[#f4f2ea] shadow transition hover:border-[#ff8b6d] hover:bg-[#f57050] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Show more hackathons"
                  disabled={hackathonStart >= maxStart}
                  onClick={() => {
                    soundEngine.playClick();
                    setHackathonStart((p) => Math.min(maxStart, p + 1));
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d2d574]/30 bg-[#122b1e]/80 text-[#f4f2ea] shadow transition hover:border-[#ff8b6d] hover:bg-[#f57050] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Catenary Twine + Fairy Lights SVG */}
            <div className="relative mt-5 pt-7">
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 46"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 right-0 top-0 h-11 w-full overflow-visible"
              >
                <path
                  d="M 0 10 Q 250 34, 500 22 T 1000 12"
                  fill="none"
                  stroke="#a07f60"
                  strokeWidth="2.5"
                />
                <path
                  d="M 0 12 Q 250 36, 500 24 T 1000 14"
                  fill="none"
                  stroke="#865634"
                  strokeWidth="1.2"
                  opacity="0.7"
                />
                {[95, 220, 355, 500, 645, 780, 910].map((cx, i) => {
                  const cy = i % 2 === 0 ? 22 : 27;
                  return (
                    <g key={cx}>
                      <circle cx={cx} cy={cy} r="9" fill="#fde047" opacity="0.22" />
                      <circle cx={cx} cy={cy} r="3.5" fill="#fef08a" />
                    </g>
                  );
                })}
              </svg>

              {/* Horizontal Clothespin Polaroid Cards */}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {visibleHackathons.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`paper-sheet relative flex flex-col justify-between rounded-md p-3 pt-4 transition-transform duration-300 hover:z-20 hover:-translate-y-1 hover:rotate-0 ${
                      POLAROID_TILTS[idx % POLAROID_TILTS.length]
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-5 left-1/2 flex -translate-x-1/2 flex-col items-center"
                    >
                      <div className="h-7 w-3 rounded-[2px] border border-[#6b4e3a]/40 bg-gradient-to-b from-[#d6ae93] via-[#bf8b68] to-[#9b6c4c] shadow-md" />
                      <div className="absolute top-3 h-[2px] w-3.5 bg-[#474d58]" />
                    </div>

                    <div>
                      <MilestoneHeaderArt id={item.id} />

                      <div className="mt-2.5 flex items-center gap-1.5">
                        <Award className={`h-3.5 w-3.5 shrink-0 ${MedalColor(item.badgeTone)}`} />
                        <span className="font-hand text-[14.5px] font-bold leading-none text-[#f57050]">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-1 text-[14px] font-bold leading-snug text-[#17221c]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#54615a]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#17221c]/10 pt-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {item.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundEngine.playClick()}
                            className="inline-flex items-center gap-0.5 rounded border border-[#7c8a82]/30 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[#17221c] transition hover:border-[#f57050] hover:text-[#f57050]"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] text-[#7c8a82]">
                        {item.year}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. EXPERIENCE, EDUCATION, CERTIFICATIONS & SKILLS (One Wide Taped Cream Sheet) */}
          <section
            id="experience"
            aria-label="Experience and education"
            className="relative mt-20 scroll-mt-24"
          >
            {expStickers[0] && (
              <DraggableSticker
                sticker={expStickers[0]}
                positionClass="-left-14 top-14"
                offset={stickerOffsets[expStickers[0].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}
            {expStickers[1] && (
              <DraggableSticker
                sticker={expStickers[1]}
                positionClass="-right-14 bottom-16"
                offset={stickerOffsets[expStickers[1].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}

            <div className="paper-sheet relative rounded-2xl p-6 sm:p-9">
              <span className="masking-tape -top-2.5 left-10 -rotate-[14deg]" aria-hidden="true" />
              <span className="masking-tape -top-2.5 right-10 rotate-[12deg]" aria-hidden="true" />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#17221c]">
                    Experience{" "}
                    <span className="font-hand font-normal text-[#f57050]">
                      &amp; education
                    </span>
                  </h2>
                  <div className="mt-1 h-[3px] w-12 rounded-full bg-[#f57050]" />
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex items-center gap-1 rounded-full border border-[#17221c]/15 bg-white px-3 py-1 text-xs font-semibold text-[#17221c] transition hover:border-[#f57050] hover:text-[#f57050]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
              </div>

              {/* Vertical Dotted Timeline */}
              <div className="relative mt-7 space-y-6 border-l-2 border-dotted border-[#7c8a82]/45 pl-6 sm:pl-8">
                {EXPERIENCES.map((exp) => {
                  const isOpen = !!expandedExp[exp.id];
                  return (
                    <article key={exp.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#f4f2ea] bg-[#f57050] shadow-xs sm:-left-[39px]"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f432f] text-xs font-bold text-[#f4f2ea]">
                            SR
                          </span>
                          <div>
                            {exp.orgUrl ? (
                              <a
                                href={exp.orgUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => soundEngine.playClick()}
                                className="text-[15.5px] font-bold text-[#17221c] hover:text-[#f57050]"
                              >
                                {exp.organization}
                              </a>
                            ) : (
                              <span className="text-[15.5px] font-bold text-[#17221c]">
                                {exp.organization}
                              </span>
                            )}
                            <p className="text-[13px] font-medium text-[#54615a]">
                              {exp.role} · <span className="text-[#7c8a82]">{exp.period}</span>
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#ebe8df] px-2.5 py-0.5 text-[11px] font-medium text-[#54615a]">
                          {exp.location}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#54615a]">
                        {exp.summary}
                      </p>

                      {isOpen && (
                        <ul className="mt-2.5 space-y-1.5 border-t border-[#17221c]/10 pt-2.5 text-[13px] leading-relaxed text-[#17221c]">
                          {exp.details.map((d, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f57050]" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setExpandedExp((prev) => ({ ...prev, [exp.id]: !prev[exp.id] }));
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#f57050] transition hover:text-[#d95737]"
                      >
                        {isOpen ? "Show less" : "Show more"}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </article>
                  );
                })}

                {/* Education */}
                <div className="pt-2">
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7c8a82]">
                    <GraduationCap className="h-4 w-4 text-[#f57050]" />
                    Education
                  </h3>
                  {EDUCATION.map((edu) => (
                    <article key={edu.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#f4f2ea] bg-[#1f432f] sm:-left-[39px]"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a
                          href={edu.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundEngine.playClick()}
                          className="text-[15.5px] font-bold text-[#17221c] hover:text-[#f57050]"
                        >
                          {edu.institution}
                        </a>
                        <span className="rounded-full bg-[#e0ebe4] px-2.5 py-0.5 text-[11px] font-semibold text-[#005d36]">
                          {edu.duration}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13.5px] font-medium text-[#54615a]">
                        {edu.degree} · <span className="text-[#7c8a82]">{edu.period}</span>
                      </p>
                      <div className="mt-1 space-y-0.5 text-[13px] text-[#54615a]">
                        {edu.highlights.map((h, i) => (
                          <p key={i}>{h}</p>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Certifications Row */}
              <div className="mt-7 border-t border-[#17221c]/10 pt-5">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7c8a82]">
                  <BadgeCheck className="h-4 w-4 text-[#f57050]" />
                  Certifications
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl border border-[#17221c]/10 bg-white/75 p-3"
                    >
                      <p className="text-[12.5px] font-semibold leading-snug text-[#17221c]">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#7c8a82]">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact 4-Row Technical Skills Grid */}
              <div className="mt-6 border-t border-[#17221c]/10 pt-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#7c8a82]">
                  Technical Stack
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.category} className="space-y-1.5">
                      <p className="text-[11.5px] font-semibold text-[#17221c]">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-[#ebe8df] px-2 py-0.5 text-[11px] font-medium text-[#54615a]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. PROJECTS PINNED UP (Wide 3x2 Cream Cards with 3D Pushpins + Click-to-Open Case Studies) */}
          <section
            id="projects"
            aria-label="Projects pinned up"
            className="relative mt-20 scroll-mt-24"
          >
            {projStickers[0] && (
              <DraggableSticker
                sticker={projStickers[0]}
                positionClass="-right-16 top-24"
                offset={stickerOffsets[projStickers[0].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}
            {projStickers[1] && (
              <DraggableSticker
                sticker={projStickers[1]}
                positionClass="-left-16 top-20"
                offset={stickerOffsets[projStickers[1].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}
            {projStickers[2] && (
              <DraggableSticker
                sticker={projStickers[2]}
                positionClass="-left-16 bottom-28"
                offset={stickerOffsets[projStickers[2].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}
            {projStickers[3] && (
              <DraggableSticker
                sticker={projStickers[3]}
                positionClass="-right-16 bottom-24"
                offset={stickerOffsets[projStickers[3].id] ?? { x: 0, y: 0 }}
                onMove={handleStickerMove}
              />
            )}

            <div className="mb-8">
              <h2 className="text-shadow-on-mat text-2xl font-bold tracking-tight text-[#f4f2ea]">
                Projects{" "}
                <span className="font-hand font-normal text-[#ff8b6d]">
                  pinned up
                </span>
              </h2>
              <div className="mt-1 h-[3px] w-14 rounded-full bg-[#f57050]" />
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveProject(project);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      soundEngine.playClick();
                      setActiveProject(project);
                    }
                  }}
                  aria-label={`Open case study for ${project.title}`}
                  className={`paper-sheet relative flex cursor-pointer flex-col justify-between rounded-lg p-3.5 pt-5 transition-transform duration-300 hover:z-20 hover:-translate-y-1.5 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f57050] ${
                    CARD_TILTS[idx % CARD_TILTS.length]
                  }`}
                >
                  <span className="pushpin" aria-hidden="true" />

                  <div>
                    <div className="aspect-video w-full overflow-hidden rounded-md border border-[#17221c]/10 bg-[#0f172a]">
                      <ProjectPreview projectId={project.id} />
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-2">
                      <h3 className="text-[16px] font-bold tracking-tight text-[#17221c]">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] text-[#7c8a82]">
                        {project.period.split("–")[0].trim()}
                      </span>
                    </div>

                    <p className="mt-0.5 text-[12px] font-semibold text-[#f57050]">
                      {project.badge}
                    </p>

                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#54615a]">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#ebe8df] px-1.5 py-0.5 text-[10.5px] font-medium text-[#54615a]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex items-center justify-between border-t border-[#17221c]/10 pt-3">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub for ${project.title}`}
                        title="GitHub"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick();
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded border border-[#7c8a82]/30 bg-white text-[#54615a] transition hover:border-[#f57050] hover:text-[#f57050]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live link for ${project.title}`}
                          title="Live Demo"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEngine.playClick();
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded border border-[#7c8a82]/30 bg-white text-[#54615a] transition hover:border-[#f57050] hover:text-[#f57050]"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.paper && (
                        <a
                          href={project.paper}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Zenodo paper for ${project.title}`}
                          title="Zenodo Paper"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEngine.playClick();
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded border border-[#7c8a82]/30 bg-white text-[#54615a] transition hover:border-[#f57050] hover:text-[#f57050]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <span className="text-[11px] font-semibold text-[#1f432f] transition hover:text-[#f57050]">
                      Case study →
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom-Left Handwritten Reset Stickers Pill */}
            <div className="mt-7">
              <button
                type="button"
                onClick={resetStickers}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-hand text-[15px] font-semibold shadow-md transition ${
                  hasMovedStickers
                    ? "bg-[#f57050] text-white hover:bg-[#d95737]"
                    : "bg-[#f4f2ea] text-[#17221c] hover:bg-white"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset stickers
              </button>
            </div>
          </section>
        </main>

        {/* CENTERED MINIMAL FOOTER ON THE CUTTING MAT */}
        <footer className="border-t border-[#d2d574]/15 py-10">
          <div className="mx-auto flex max-w-[1060px] flex-col items-center gap-4 px-5 text-center">
            <div className="flex items-center gap-3">
              {[
                { label: "X", href: PROFILE.socials.twitter, icon: XIcon },
                { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: Linkedin },
                { label: "GitHub", href: PROFILE.socials.github, icon: Github },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onClick={() => soundEngine.playClick()}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d2d574]/30 text-[#e8e5d6] transition hover:border-[#ff8b6d] hover:text-[#ff8b6d]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <button
                type="button"
                aria-label="Email"
                title={`Email (${PROFILE.email})`}
                onClick={() => {
                  soundEngine.playClick();
                  setContactOpen(true);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d2d574]/30 text-[#e8e5d6] transition hover:border-[#ff8b6d] hover:text-[#ff8b6d]"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[#e8e5d6]/75">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setContactOpen(true);
                }}
                className="link-squiggle-on-mat font-medium text-[#f4f2ea]"
              >
                {PROFILE.email}
              </button>{" "}
              ·{" "}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-squiggle-on-mat font-medium text-[#f4f2ea]"
              >
                Resume PDF
              </a>{" "}
              · © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
