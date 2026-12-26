"use client";

import { useEffect, useRef } from "react";

const W = 320;
const H = 180;

function initCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  return ctx;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/* -------------------------------------------------------------------------- */
/* 1. GeoHarmonix — Rotating 3D Wireframe Globe + Orbiting Satellite + Fires  */
/* -------------------------------------------------------------------------- */
export function GeoHarmonixSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spinBiasRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = initCanvas(canvas);
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let t = 0;

    // Seeded lat/lon fire clusters (radians)
    const fires = [
      { lat: 0.35, lon: 0.4, size: 3.4 },
      { lat: -0.22, lon: 1.1, size: 4.2 },
      { lat: 0.15, lon: 1.85, size: 3.8 },
      { lat: -0.42, lon: 2.6, size: 3.1 },
      { lat: 0.48, lon: 3.4, size: 4.0 },
      { lat: -0.1, lon: 4.2, size: 3.6 },
      { lat: 0.25, lon: 5.1, size: 4.4 },
      { lat: -0.35, lon: 5.7, size: 3.2 },
    ];

    const draw = () => {
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.55, 8, W * 0.5, H * 0.55, 165);
      bg.addColorStop(0, "#153254");
      bg.addColorStop(0.65, "#091526");
      bg.addColorStop(1, "#040912");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.54;
      const R = 60;
      const rot = t * 0.45 + spinBiasRef.current;

      // Globe sphere fill
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = "#0d223b";
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Latitude rings
      ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 0.8;
      [-0.55, 0, 0.55].forEach((lat) => {
        const ry = Math.cos(lat) * R;
        const yOff = Math.sin(lat) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy + yOff, ry, ry * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Rotating longitude meridians
      for (let i = 0; i < 6; i++) {
        const angle = rot + (i * Math.PI) / 6;
        const rx = Math.abs(Math.cos(angle)) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(1, rx), R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Active fire thermal hotspots on front hemisphere
      fires.forEach((f, idx) => {
        const lon = f.lon + rot;
        const z = Math.cos(f.lat) * Math.cos(lon);
        if (z < -0.05) return;
        const x = cx + Math.cos(f.lat) * Math.sin(lon) * R;
        const y = cy + Math.sin(f.lat) * R;
        const pulse = 1 + 0.35 * Math.sin(t * 4 + idx * 1.4);
        const alpha = Math.min(1, z + 0.25);

        ctx.beginPath();
        ctx.arc(x, y, f.size * 2.1 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 112, 80, ${0.25 * alpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, f.size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 224, 71, ${0.92 * alpha})`;
        ctx.fill();
      });

      // Orbiting MODIS/VIIRS satellite path
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 102, 28, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(253, 224, 71, 0.45)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      const satAngle = t * 1.1;
      const sx = Math.cos(satAngle) * 102;
      const sy = Math.sin(satAngle) * 28;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = "#fde047";
      ctx.fill();
      ctx.restore();

      // HUD
      ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
      ctx.font = "600 8px monospace";
      ctx.fillText("MODIS + VIIRS · 26 YRS · 8×–14× CALIBRATED", 10, 18);

      if (!reduced) {
        t += 0.025;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        spinBiasRef.current = ((e.clientX - rect.left) / rect.width - 0.5) * 2.8;
      }}
      onMouseLeave={() => {
        spinBiasRef.current = 0;
      }}
      className="h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive GeoHarmonix 3D satellite fire globe" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. OpenZess — Live Multi-Agent WebSocket Packet & Telemetry Matrix         */
/* -------------------------------------------------------------------------- */
export function OpenZessSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = initCanvas(canvas);
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let t = 0;

    const nodes = [
      { x: 56, y: 52, label: "TUI / UI", color: "#38bdf8" },
      { x: 160, y: 42, label: "AXUM RUST", color: "#f57050" },
      { x: 264, y: 54, label: "LLM ROUTER", color: "#fde047" },
      { x: 96, y: 126, label: "CHROMADB", color: "#a78bfa" },
      { x: 224, y: 126, label: "OPENCLAW", color: "#4ade80" },
    ];

    const edges: [number, number][] = [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 4],
      [0, 3],
    ];

    const draw = () => {
      ctx.fillStyle = "#0b1120";
      ctx.fillRect(0, 0, W, H);

      // Subtle matrix grid
      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 0.7;
      for (let x = 16; x < W; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 16; y < H; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Edges + animated telemetry packets
      edges.forEach(([a, b], idx) => {
        const na = nodes[a];
        const nb = nodes[b];
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const p = (t * 0.45 * boostRef.current + idx * 0.21) % 1;
        const px = na.x + (nb.x - na.x) * p;
        const py = na.y + (nb.y - na.y) * p;

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? "#38bdf8" : "#f57050";
        ctx.fill();
      });

      // Nodes
      nodes.forEach((n, idx) => {
        const pulse = 1 + 0.12 * Math.sin(t * 3 + idx);
        ctx.beginPath();
        ctx.arc(n.x, n.y, 13 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}22`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "600 7.5px monospace";
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y + 20);
      });
      ctx.textAlign = "left";

      // Bottom live latency sparkline + CI badge
      ctx.fillStyle = "#86efac";
      ctx.font = "600 8px monospace";
      ctx.fillText("251 COMMITS · 86/86 CI · WS LIVE", 10, 168);

      if (!reduced) {
        t += 0.03;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      onMouseEnter={() => {
        boostRef.current = 2.1;
      }}
      onMouseLeave={() => {
        boostRef.current = 1;
      }}
      className="h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive OpenZess multi-agent telemetry simulation" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. AgroTech ML — Interactive Sensor-Noise Robustness Curve Simulator       */
/* -------------------------------------------------------------------------- */
export function AgroTechSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const noiseCursorRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = initCanvas(canvas);
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let t = 0;

    const draw = () => {
      ctx.fillStyle = "#19152b";
      ctx.fillRect(0, 0, W, H);

      const x0 = 32;
      const x1 = 298;
      const y0 = 34;
      const y1 = 142;

      // Grid axes
      ctx.strokeStyle = "rgba(167, 139, 250, 0.22)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0, y1);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      // Audited robust curve (green) vs baseline fragile curve (coral)
      const noiseFrac =
        noiseCursorRef.current !== null
          ? noiseCursorRef.current
          : 0.5 + 0.42 * Math.sin(t * 0.9);

      // Baseline accuracy degrades steeply under sensor noise
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const x = x0 + u * (x1 - x0);
        const acc = 0.995 - 0.58 * Math.pow(u, 1.55);
        const y = y1 - acc * (y1 - y0);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#f57050";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Audited robust pipeline stays resilient
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const x = x0 + u * (x1 - x0);
        const acc = 0.995 - 0.14 * Math.pow(u, 1.35);
        const y = y1 - acc * (y1 - y0);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Interactive vertical noise probe line
      const probeX = x0 + noiseFrac * (x1 - x0);
      const baseAcc = (0.995 - 0.58 * Math.pow(noiseFrac, 1.55)) * 100;
      const robustAcc = (0.995 - 0.14 * Math.pow(noiseFrac, 1.35)) * 100;
      const baseY = y1 - (baseAcc / 100) * (y1 - y0);
      const robustY = y1 - (robustAcc / 100) * (y1 - y0);

      ctx.beginPath();
      ctx.moveTo(probeX, y0);
      ctx.lineTo(probeX, y1);
      ctx.strokeStyle = "rgba(253, 224, 71, 0.55)";
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(probeX, robustY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#4ade80";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(probeX, baseY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#f57050";
      ctx.fill();

      // HUD
      ctx.fillStyle = "#ddd6fe";
      ctx.font = "600 8px monospace";
      const sigma = Math.round(noiseFrac * 30);
      ctx.fillText(`SENSOR NOISE σ=${sigma}% · ROBUST ${robustAcc.toFixed(1)}% vs ${baseAcc.toFixed(1)}%`, 12, 20);
      ctx.fillStyle = "#86efac";
      ctx.fillText("99.55% CLEAN · 100K ROWS · ZENODO AUDIT", 12, 166);

      if (!reduced) {
        t += 0.025;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        noiseCursorRef.current = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
      }}
      onMouseLeave={() => {
        noiseCursorRef.current = null;
      }}
      className="h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive AgroTech ML sensor noise robustness simulation" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ShoreSense — Live ESP32 Coastal Transect Wave & Sensor Telemetry        */
/* -------------------------------------------------------------------------- */
export function ShoreSenseSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tideAmpRef = useRef(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = initCanvas(canvas);
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let t = 0;

    const draw = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#082024");
      bg.addColorStop(1, "#0d353a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Animated multi-layer coastal waves
      [
        { yBase: 118, amp: 8, freq: 0.028, speed: 1.8, fill: "rgba(20, 184, 166, 0.25)" },
        { yBase: 134, amp: 6, freq: 0.036, speed: 2.4, fill: "rgba(45, 212, 191, 0.36)" },
      ].forEach((w) => {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 4) {
          const y = w.yBase + Math.sin(x * w.freq + t * w.speed) * w.amp * tideAmpRef.current;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = w.fill;
        ctx.fill();
      });

      // Live scrolling multi-sensor oscilloscope (Salinity & Turbidity)
      const channels = [
        { yMid: 52, color: "#5eead4", freq: 0.06, phase: 0 },
        { yMid: 78, color: "#f57050", freq: 0.045, phase: 2.1 },
      ];
      channels.forEach((ch) => {
        ctx.beginPath();
        for (let x = 14; x <= 198; x += 3) {
          const v =
            Math.sin(x * ch.freq - t * 3.2 + ch.phase) * 7 +
            Math.cos(x * ch.freq * 1.9 + t * 1.4) * 3;
          const y = ch.yMid + v;
          if (x === 14) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      // Floating ESP32 probe buoy on wave
      const buoyX = 252;
      const buoyY = 122 + Math.sin(buoyX * 0.028 + t * 1.8) * 8 * tideAmpRef.current;
      const pingR = 8 + ((t * 18) % 24);
      ctx.beginPath();
      ctx.arc(buoyX, buoyY - 12, pingR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(94, 234, 212, ${Math.max(0, 0.7 - pingR / 34)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(buoyX, buoyY - 12, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#f57050";
      ctx.fill();

      // HUD
      ctx.fillStyle = "#99f6e4";
      ctx.font = "600 8px monospace";
      ctx.fillText("ESP32 · ELLIOT'S BEACH 100M TRANSECT", 12, 18);
      ctx.fillStyle = "#f4f2ea";
      ctx.fillText("FUZZY + ML: 73.3% ACC (0.75 F1)", 12, 166);

      if (!reduced) {
        t += 0.028;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      onMouseEnter={() => {
        tideAmpRef.current = 1.7;
      }}
      onMouseLeave={() => {
        tideAmpRef.current = 1;
      }}
      className="h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive ShoreSense ESP32 coastal wave telemetry simulation" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. FoamTwin CFD — Interactive 2D Thermal Plume & Convection Particle Twin  */
/* -------------------------------------------------------------------------- */
export function FoamTwinSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceXRef = useRef(W * 0.45);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = initCanvas(canvas);
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let t = 0;

    // 48 buoyant thermal convection particles
    const particles = Array.from({ length: 48 }, (_, i) => ({
      seed: i * 1.37,
      age: (i / 48) % 1,
    }));

    const draw = () => {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#120c21");
      bg.addColorStop(1, "#0d2536");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const sx = sourceXRef.current;
      const sy = 152;

      // Thermal halo around heat source
      const glow = ctx.createRadialGradient(sx, sy - 26, 6, sx, sy - 42, 92);
      glow.addColorStop(0, "rgba(245, 112, 80, 0.72)");
      glow.addColorStop(0.45, "rgba(245, 158, 11, 0.34)");
      glow.addColorStop(0.8, "rgba(56, 189, 248, 0.14)");
      glow.addColorStop(1, "rgba(13, 37, 54, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Buoyant rising plume particles with curl turbulence
      particles.forEach((p) => {
        const life = (p.age + t * 0.24) % 1;
        const spread = life * 48;
        const swirl = Math.sin(life * 8 + p.seed + t * 2) * spread * 0.55;
        const x = sx + Math.cos(p.seed * 3.1) * spread * 0.45 + swirl;
        const y = sy - life * 134;
        const r = 2 + (1 - life) * 3.2;

        const color =
          life < 0.35
            ? `rgba(253, 224, 71, ${0.85 * (1 - life)})`
            : life < 0.7
            ? `rgba(245, 112, 80, ${0.8 * (1 - life)})`
            : `rgba(56, 189, 248, ${0.75 * (1 - life)})`;

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });

      // Heated base element
      ctx.fillStyle = "#f57050";
      ctx.fillRect(sx - 24, sy, 48, 5);

      // HUD
      ctx.fillStyle = "#fde047";
      ctx.font = "600 8px monospace";
      ctx.fillText("FOAMTWIN · THERMAL PLUME · VTK / 60FPS", 10, 18);

      if (!reduced) {
        t += 0.025;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        sourceXRef.current = Math.max(46, Math.min(W - 46, ((e.clientX - rect.left) / rect.width) * W));
      }}
      onMouseLeave={() => {
        sourceXRef.current = W * 0.45;
      }}
      className="h-full w-full"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive FoamTwin thermal plume CFD simulation" />
    </div>
  );
}
