export function CuttingMatDecor() {
  const sideTicks = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45];
  const topTicks = [0, 10, 20, 30, 40, 50, 60, 70];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural protractor / angle drafting arcs */}
      <svg
        className="absolute -right-24 top-20 h-[420px] w-[420px] opacity-[0.14]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="175" stroke="#d2d574" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="125" stroke="#d2d574" strokeWidth="0.8" />
        <line x1="200" y1="200" x2="365" y2="155" stroke="#d2d574" strokeWidth="0.8" />
        <line x1="200" y1="200" x2="345" y2="105" stroke="#d2d574" strokeWidth="0.8" />
        <line x1="200" y1="200" x2="310" y2="62" stroke="#d2d574" strokeWidth="0.8" />
        <text x="330" y="148" fill="#d2d574" fontSize="11" fontFamily="monospace">
          15°
        </text>
        <text x="315" y="102" fill="#d2d574" fontSize="11" fontFamily="monospace">
          30°
        </text>
        <text x="285" y="64" fill="#d2d574" fontSize="11" fontFamily="monospace">
          45°
        </text>
      </svg>

      {/* Bottom-left drafting corner crosshairs */}
      <svg
        className="absolute bottom-8 left-8 h-48 w-48 opacity-[0.14]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M 10 190 L 190 190 M 10 190 L 10 10" stroke="#d2d574" strokeWidth="1" />
        <path d="M 10 190 L 140 60" stroke="#d2d574" strokeWidth="0.8" strokeDasharray="3 5" />
        <text x="128" y="54" fill="#d2d574" fontSize="10" fontFamily="monospace">
          45°
        </text>
        <text x="20" y="182" fill="#d2d574" fontSize="9" fontFamily="monospace">
          CUTTING MAT · 60×90 CM
        </text>
      </svg>

      {/* Left ruler markings (desktop) */}
      <div className="hidden lg:flex fixed left-2.5 top-20 bottom-12 flex-col justify-between font-mono text-[10px] text-[#d2d574]/40">
        {sideTicks.map((t) => (
          <div key={t} className="flex items-center gap-1">
            <span className="h-px w-2 bg-[#d2d574]/35" />
            <span>{t}</span>
          </div>
        ))}
      </div>

      {/* Right ruler markings (desktop) */}
      <div className="hidden lg:flex fixed right-2.5 top-20 bottom-12 flex-col justify-between items-end font-mono text-[10px] text-[#d2d574]/40">
        {sideTicks.map((t) => (
          <div key={t} className="flex items-center gap-1">
            <span>{t}</span>
            <span className="h-px w-2 bg-[#d2d574]/35" />
          </div>
        ))}
      </div>

      {/* Bottom ruler markings */}
      <div className="hidden md:flex fixed bottom-1.5 left-12 right-12 justify-between font-mono text-[10px] text-[#d2d574]/40">
        {topTicks.map((t) => (
          <div key={t} className="flex flex-col items-center gap-0.5">
            <span className="h-1.5 w-px bg-[#d2d574]/35" />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
