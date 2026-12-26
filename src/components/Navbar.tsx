"use client";

import { PROFILE } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

const NAV_ITEMS = [
  { label: "About", href: "#profile" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

interface NavbarProps {
  onConnectClick?: () => void;
}

export function Navbar({ onConnectClick }: NavbarProps) {
  return (
    <header className="sticky top-4 z-40 mx-auto flex w-full justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex items-center gap-1 rounded-full border border-[#d2d574]/25 bg-[#122b1e]/85 p-1.5 pl-4 text-[13px] shadow-[0_10px_30px_rgba(6,20,13,0.45)] backdrop-blur-md sm:gap-2 sm:pl-5"
      >
        <div className="flex items-center gap-3.5 sm:gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => soundEngine.playClick()}
              className="font-medium text-[#e8e5d6]/85 transition-colors hover:text-[#f4f2ea]"
            >
              {item.label}
            </a>
          ))}
        </div>
        {onConnectClick ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onConnectClick();
            }}
            className="ml-2 rounded-full bg-[#f57050] px-3.5 py-1.5 font-semibold text-white shadow-sm transition hover:bg-[#d95737]"
          >
            Connect
          </button>
        ) : (
          <a
            href={PROFILE.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            className="ml-2 rounded-full bg-[#f57050] px-3.5 py-1.5 font-semibold text-white shadow-sm transition hover:bg-[#d95737]"
          >
            Connect
          </a>
        )}
      </nav>
    </header>
  );
}
