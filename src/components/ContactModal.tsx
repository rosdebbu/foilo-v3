"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  if (!open) return null;

  const handleCopy = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091a11]/70 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="paper-sheet relative w-full max-w-md rounded-2xl p-6 sm:p-7"
      >
        <span className="masking-tape -top-2.5 left-8 -rotate-[8deg]" aria-hidden="true" />

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#17221c]/15 bg-white/80 text-[#54615a] transition hover:border-[#f57050] hover:text-[#f57050]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 id="contact-modal-title" className="text-xl font-bold tracking-tight text-[#17221c]">
          Get in{" "}
          <span className="font-hand font-normal text-[#f57050]">touch</span>
        </h2>
        <p className="mt-1 text-[13px] text-[#54615a]">
          Open to internships, research collaborations, and engineering roles.
        </p>

        {/* Prominent Email Row + One-Click Copy */}
        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[#17221c]/12 bg-white px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#f57050]" />
            <span className="truncate font-mono text-[13px] font-medium text-[#17221c]">
              {PROFILE.email}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              copied
                ? "bg-[#00925a] text-white"
                : "bg-[#1f432f] text-[#f4f2ea] hover:bg-[#173524]"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Direct Web Compose + Mailto Fallback */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <a
            href={PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f57050] px-3 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#d95737]"
          >
            Compose in Gmail
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.socials.email}
            onClick={() => soundEngine.playClick()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#17221c]/15 bg-white px-3 py-2.5 text-xs font-semibold text-[#17221c] transition hover:border-[#f57050] hover:text-[#f57050]"
          >
            <Mail className="h-3.5 w-3.5" />
            Open Mail App
          </a>
        </div>

        {/* Quick Social Links */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#17221c]/10 pt-4 text-xs font-medium text-[#54615a]">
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
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#17221c]/12 bg-white px-2.5 py-1.5 text-[#17221c] transition hover:border-[#f57050] hover:text-[#f57050]"
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </a>
            ))}
          </div>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-[#17221c] hover:text-[#f57050]"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>
      </div>
    </div>
  );
}
