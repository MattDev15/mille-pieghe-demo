import clsx from "clsx";

const PALETTES = [
  ["#B8707C", "#E3C3C8"],
  ["#C9A66B", "#F2E9E4"],
  ["#2B2320", "#B8707C"],
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Placeholder grafico generato via SVG/gradiente per il salone, in attesa
 * di foto reali del negozio. Sostituibile con <img> senza toccare il layout.
 */
export function SalonPlaceholder({ seed, className }: { seed: string; className?: string }) {
  const idx = hashString(seed) % PALETTES.length;
  const [c1, c2] = PALETTES[idx];
  const rotate = hashString(seed + "r") % 360;

  return (
    <div
      className={clsx("relative overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}55)` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" style={{ transform: `rotate(${rotate}deg) scale(1.4)` }}>
        <g transform="translate(100,100)">
          <path
            d="M -50 -30 Q 0 -60 50 -30 Q 20 0 50 30 Q 0 60 -50 30 Q -20 0 -50 -30 Z"
            fill={c1}
            fillOpacity={0.5}
          />
          <circle r="16" fill={c2} fillOpacity={0.85} />
        </g>
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.35), transparent 60%)" }} />
    </div>
  );
}
