"use client";

import { useRef, useState } from "react";
import type { StickerConfig } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

interface DraggableStickerProps {
  sticker: StickerConfig;
  positionClass: string;
  offset: { x: number; y: number };
  onMove: (id: string, next: { x: number; y: number }) => void;
}

function StickerIllustration({ id }: { id: string }) {
  switch (id) {
    case "cfd":
      return (
        <svg viewBox="0 0 88 88" className="h-[72px] w-[72px]" aria-hidden="true">
          <circle cx="44" cy="44" r="36" fill="#0f2940" stroke="#38bdf8" strokeWidth="3" />
          <path d="M16 34 C30 24, 52 24, 72 34" stroke="#38bdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M14 46 C30 36, 52 54, 74 44" stroke="#f57050" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 58 C34 52, 54 62, 70 54" stroke="#fde047" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="44" y="74" textAnchor="middle" fill="#f4f2ea" fontSize="9" fontWeight="700" fontFamily="monospace">CFD</text>
        </svg>
      );
    case "lens":
      return (
        <svg viewBox="0 0 88 88" className="h-[70px] w-[70px]" aria-hidden="true">
          <rect x="12" y="24" width="64" height="44" rx="10" fill="#1e293b" stroke="#f4f2ea" strokeWidth="2.5" />
          <path d="M28 24 L34 15 H54 L60 24" fill="#334155" />
          <circle cx="44" cy="46" r="15" fill="#0f172a" stroke="#f57050" strokeWidth="3" />
          <circle cx="44" cy="46" r="7" fill="#38bdf8" opacity="0.85" />
          <circle cx="65" cy="34" r="3.5" fill="#fde047" />
        </svg>
      );
    case "nasa":
      return (
        <svg viewBox="0 0 88 88" className="h-[74px] w-[74px]" aria-hidden="true">
          <circle cx="44" cy="44" r="36" fill="#1d4ed8" />
          <ellipse cx="44" cy="44" rx="34" ry="12" transform="rotate(-24 44 44)" fill="none" stroke="#f57050" strokeWidth="3.5" />
          <circle cx="62" cy="24" r="3" fill="#fde047" />
          <circle cx="24" cy="60" r="2.5" fill="#ffffff" />
          <text x="44" y="48" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="sans-serif">NASA</text>
        </svg>
      );
    case "rust":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px]" aria-hidden="true">
          <rect x="12" y="16" width="64" height="56" rx="14" fill="#f57050" />
          <text x="44" y="44" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="monospace">&lt;/&gt;</text>
          <text x="44" y="61" textAnchor="middle" fill="#fff7ed" fontSize="9.5" fontWeight="700" fontFamily="monospace">RUST·TS</text>
        </svg>
      );
    case "gnn":
      return (
        <svg viewBox="0 0 88 88" className="h-[70px] w-[70px]" aria-hidden="true">
          <rect x="10" y="10" width="68" height="68" rx="18" fill="#4c1d95" />
          <line x1="28" y1="30" x2="60" y2="28" stroke="#c4b5fd" strokeWidth="2.5" />
          <line x1="28" y1="30" x2="44" y2="58" stroke="#c4b5fd" strokeWidth="2.5" />
          <line x1="60" y1="28" x2="44" y2="58" stroke="#f57050" strokeWidth="2.5" />
          <circle cx="28" cy="30" r="7" fill="#38bdf8" />
          <circle cx="60" cy="28" r="7" fill="#fde047" />
          <circle cx="44" cy="58" r="8" fill="#f57050" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px]" aria-hidden="true">
          <path d="M22 34 H58 V56 C58 65 50 72 40 72 C30 72 22 65 22 56 Z" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
          <path d="M58 40 H66 C71 40 71 54 66 54 H58" fill="none" stroke="#78350f" strokeWidth="3" />
          <path d="M32 24 Q35 16 32 10 M44 24 Q47 16 44 10" stroke="#f57050" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <text x="40" y="56" textAnchor="middle" fill="#78350f" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">IN</text>
        </svg>
      );
  }
}

export function DraggableSticker({
  sticker,
  positionClass,
  offset,
  onMove,
}: DraggableStickerProps) {
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    soundEngine.playStickerPick();
    startRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !startRef.current) return;
    const dx = e.clientX - startRef.current.pointerX;
    const dy = e.clientY - startRef.current.pointerY;
    onMove(sticker.id, {
      x: startRef.current.originX + dx,
      y: startRef.current.originY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    startRef.current = null;
    soundEngine.playStickerDrop();
  };

  return (
    <div
      role="img"
      aria-label={sticker.caption}
      title={`Drag me · ${sticker.caption}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${
          dragging ? 0 : sticker.rotate
        }deg) scale(${dragging ? 1.12 : 1})`,
      }}
      className={`hidden xl:flex absolute z-30 select-none touch-none items-center justify-center transition-transform ${
        dragging
          ? "cursor-grabbing die-cut-sticker-dragging"
          : "cursor-grab die-cut-sticker hover:scale-105"
      } ${positionClass}`}
    >
      <StickerIllustration id={sticker.id} />
    </div>
  );
}
