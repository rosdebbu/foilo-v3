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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/stickers/${sticker.id}.png`}
        alt={sticker.caption}
        width={86}
        height={86}
        draggable={false}
        className="pointer-events-none h-[86px] w-[86px] object-contain"
      />
    </div>
  );
}
