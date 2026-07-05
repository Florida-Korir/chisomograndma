import { cn } from "@/lib/utils";

/** A single delicate line-art flower, used as a recurring motif. */
export function FlowerMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M32 32C32 32 28 20 32 10C36 20 32 32 32 32Z" />
        <path d="M32 32C32 32 44 28 54 32C44 36 32 32 32 32Z" />
        <path d="M32 32C32 32 36 44 32 54C28 44 32 32 32 32Z" />
        <path d="M32 32C32 32 20 36 10 32C20 28 32 32 32 32Z" />
        <path d="M32 32C32 32 24 24 24 16C30 20 32 32 32 32Z" />
        <path d="M32 32C32 32 40 40 40 48C34 44 32 32 32 32Z" />
        <path d="M32 32C32 32 40 24 48 24C44 30 32 32 32 32Z" />
        <path d="M32 32C32 32 24 40 16 40C20 34 32 32 32 32Z" />
      </g>
      <circle cx="32" cy="32" r="3.5" fill="currentColor" />
    </svg>
  );
}

/** Ambient, slow-floating decorative marks scattered behind content. Purely visual. */
export function AmbientOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[6%] top-[12%] h-10 w-10 text-gold/30 animate-floatSlow">
        <FlowerMark />
      </div>
      <div className="absolute right-[8%] top-[20%] h-14 w-14 text-blushdeep/40 animate-floatSlower">
        <FlowerMark />
      </div>
      <div className="absolute left-[14%] bottom-[16%] h-8 w-8 text-wine/20 animate-floatSlower">
        <FlowerMark />
      </div>
      <div className="absolute right-[12%] bottom-[10%] h-12 w-12 text-gold/25 animate-floatSlow">
        <FlowerMark />
      </div>
    </div>
  );
}

/** A very small number of soft petals drifting downward — subtle, not confetti-loud. */
export function DriftingPetals() {
  const petals = [
    { left: "10%", size: 40, duration: "18s", delay: "0s", color: "text-blushdeep/50" },
    { left: "28%", size: 40, duration: "56s", delay: "3s", color: "text-gold/50" },
    { left: "48%", size: 40, duration: "18s", delay: "6s", color: "text-blushdeep/40" },
    { left: "68%", size: 40, duration: "23s", delay: "1.5s", color: "text-gold/40" },
    { left: "84%", size: 40, duration: "19s", delay: "4.5s", color: "text-wine/25" },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className={cn("absolute top-0 animate-drift", p.color)}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 0C13 5 20 7 20 10C20 13 13 15 10 20C7 15 0 13 0 10C0 7 7 5 10 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Small ornamental divider used between sections. */
export function Divider() {
  return (
    <div className="mx-auto flex w-full max-w-[220px] items-center gap-3 py-2" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="h-6 w-6 text-gold">
        <FlowerMark />
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
