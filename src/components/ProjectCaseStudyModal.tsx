"use client";

import { useEffect } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091a11]/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="paper-sheet relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
      >
        <span className="masking-tape -top-2.5 left-10 -rotate-[10deg]" aria-hidden="true" />

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
          aria-label="Close case study"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#17221c]/15 bg-white/85 text-[#54615a] transition hover:border-[#f57050] hover:text-[#f57050]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#f57050]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#d95737]">
              {project.badge}
            </span>
            <span className="font-mono text-[11px] text-[#7c8a82]">
              {project.period}
            </span>
          </div>
          <h2
            id="case-study-title"
            className="mt-2 text-2xl font-bold tracking-tight text-[#17221c]"
          >
            {project.title}
          </h2>
        </div>

        {/* 16:9 Preview */}
        <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-[#17221c]/10 bg-[#0f172a]">
          <ProjectPreview projectId={project.id} />
        </div>

        {/* Problem & Architecture */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#17221c]/10 bg-white/75 p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#7c8a82]">
              Problem
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#17221c]">
              {project.caseStudy.problem}
            </p>
          </div>
          <div className="rounded-xl border border-[#17221c]/10 bg-white/75 p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#7c8a82]">
              Architecture
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#17221c]">
              {project.caseStudy.architecture}
            </p>
          </div>
        </div>

        {/* Measured Impact */}
        <div className="mt-4 rounded-xl border border-[#1f432f]/15 bg-[#e8f0eb]/70 p-4">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1f432f]">
            Measured Impact
          </h3>
          <ul className="mt-2 space-y-1.5">
            {project.caseStudy.metrics.map((metric) => (
              <li
                key={metric}
                className="flex items-start gap-2 text-[13px] font-medium text-[#17221c]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00925a]" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dimensioned Sculta CAD Engineering Blueprint (when available) */}
        {project.blueprint && (
          <div className="mt-4 rounded-xl border border-[#17221c]/12 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1f432f]">
                CAD Engineering Blueprint (Sculta)
              </h3>
              <a
                href={project.blueprint}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="text-[11px] font-semibold text-[#f57050] hover:underline"
              >
                Open SVG ↗
              </a>
            </div>
            <div className="mt-2.5 overflow-hidden rounded-lg border border-[#17221c]/10 bg-[#fafaf8] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.blueprint}
                alt={`${project.title} dimensioned CAD engineering blueprint`}
                className="h-auto max-h-56 w-full object-contain"
              />
            </div>
          </div>
        )}

        {/* Full Stack Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[#ebe8df] px-2 py-0.5 text-[11px] font-medium text-[#54615a]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#17221c]/10 pt-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1f432f] px-4 py-2 text-xs font-semibold text-[#f4f2ea] transition hover:bg-[#163122]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub Repository
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="inline-flex items-center gap-1 rounded-xl bg-[#f57050] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#d95737]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.paper && (
            <a
              href={project.paper}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#17221c]/15 bg-white px-4 py-2 text-xs font-semibold text-[#17221c] transition hover:border-[#f57050] hover:text-[#f57050]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Zenodo Paper
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
