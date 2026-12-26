"use client";

import { useEffect, useRef } from "react";

export function InteractiveCfdPreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const aoaTargetRef = useRef<number>(0.14);
  const aoaCurrentRef = useRef<number>(0.14);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 320;
    const height = 180;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let phase = 0;

    const drawFrame = () => {
      aoaCurrentRef.current += (aoaTargetRef.current - aoaCurrentRef.current) * 0.08;
      const aoa = aoaCurrentRef.current;

      // Deep wind-tunnel background
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#061826");
      bg.addColorStop(1, "#0b2a3f");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle mesh grid
      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 0.7;
      for (let x = 20; x < width; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 18; y < height; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Streamlines with vortex shedding deflection
      const cx = 112;
      const cy = 90;
      const numLines = 11;

      for (let i = 0; i < numLines; i++) {
        const y0 = 16 + (i * (height - 32)) / (numLines - 1);
        const distFromMid = y0 - cy;
        const nearCore = Math.exp(-(distFromMid * distFromMid) / 1450);

        const grad = ctx.createLinearGradient(0, y0, width, y0);
        grad.addColorStop(0, "rgba(56, 189, 248, 0.45)");
        grad.addColorStop(0.45, nearCore > 0.35 ? "rgba(245, 112, 80, 0.9)" : "rgba(56, 189, 248, 0.75)");
        grad.addColorStop(1, "rgba(253, 224, 71, 0.38)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = nearCore > 0.4 ? 1.8 : 1.1;
        ctx.beginPath();

        for (let x = 0; x <= width; x += 6) {
          const dx = x - cx;
          const wakeEnv = dx > -20 ? Math.min(1, (dx + 20) / 55) * Math.exp(-Math.max(0, dx - 40) / 170) : 0;
          const deflection =
            (distFromMid >= 0 ? 1 : -1) *
            Math.exp(-(dx * dx) / 2200) *
            Math.exp(-(distFromMid * distFromMid) / 2400) *
            26 +
            aoa * 38 * Math.exp(-(dx * dx) / 4800) * nearCore;

          const vortex =
            wakeEnv *
            nearCore *
            Math.sin(dx * 0.095 - phase * 2.4 + (distFromMid >= 0 ? 0 : Math.PI)) *
            (8 + Math.abs(aoa) * 14);

          const y = y0 + deflection + vortex;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Moving tracer particle along streamline
        const px = ((phase * 38 + i * 53) % (width + 20)) - 10;
        const pdx = px - cx;
        const pwake = pdx > -20 ? Math.min(1, (pdx + 20) / 55) * Math.exp(-Math.max(0, pdx - 40) / 170) : 0;
        const py =
          y0 +
          (distFromMid >= 0 ? 1 : -1) *
            Math.exp(-(pdx * pdx) / 2200) *
            Math.exp(-(distFromMid * distFromMid) / 2400) *
            26 +
          aoa * 38 * Math.exp(-(pdx * pdx) / 4800) * nearCore +
          pwake *
            nearCore *
            Math.sin(pdx * 0.095 - phase * 2.4 + (distFromMid >= 0 ? 0 : Math.PI)) *
            (8 + Math.abs(aoa) * 14);

        ctx.fillStyle = nearCore > 0.45 ? "#ff8b6d" : "#bae6fd";
        ctx.beginPath();
        ctx.arc(px, py, nearCore > 0.45 ? 2.1 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // NACA airfoil body rotated by AoA
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(aoa);
      ctx.beginPath();
      ctx.moveTo(-34, 0);
      ctx.quadraticCurveTo(-10, -14, 38, 0);
      ctx.quadraticCurveTo(-8, 9, -34, 0);
      ctx.closePath();
      ctx.fillStyle = "#f4f2ea";
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Subtle HUD readout
      ctx.fillStyle = "rgba(186, 230, 253, 0.9)";
      ctx.font = "600 8.5px monospace";
      const deg = ((aoa * 180) / Math.PI).toFixed(1);
      ctx.fillText(`fvm_solver.wasm · <50ms PINN · α=${deg}°`, 10, 166);

      if (!prefersReduced) {
        phase += 0.032;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const norm = (e.clientY - rect.top) / rect.height - 0.5;
    aoaTargetRef.current = norm * 0.52;
  };

  const handleMouseLeave = () => {
    aoaTargetRef.current = 0.14;
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-full w-full"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="Interactive OpenZess Studio CFD airfoil streamline simulation"
      />
    </div>
  );
}
