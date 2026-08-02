const glyphs = [
  // 0 — radial dial (fintech / balance)
  (
    <>
      <circle cx="200" cy="140" r="86" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <circle cx="200" cy="140" r="58" stroke="var(--color-accent)" strokeWidth="1.4" fill="none" />
      <line x1="200" y1="140" x2="200" y2="66" stroke="var(--color-ink)" strokeWidth="1.2" />
      <line x1="200" y1="140" x2="252" y2="168" stroke="var(--color-accent)" strokeWidth="1.6" />
      <circle cx="200" cy="140" r="3" fill="var(--color-ink)" />
    </>
  ),
  // 1 — stacked panels (dashboard / telecom)
  (
    <>
      <rect x="120" y="76" width="160" height="42" rx="4" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <rect x="120" y="128" width="98" height="86" rx="4" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <rect x="228" y="128" width="52" height="86" rx="4" stroke="var(--color-accent)" strokeWidth="1.4" fill="none" />
      <line x1="132" y1="94" x2="188" y2="94" stroke="var(--color-ink)" strokeWidth="1" />
      <line x1="132" y1="150" x2="196" y2="150" stroke="var(--color-ink)" strokeWidth="1" />
      <line x1="132" y1="168" x2="180" y2="168" stroke="var(--color-ink)" strokeWidth="1" />
    </>
  ),
  // 2 — scoreboard bars (gaming / sports)
  (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={130 + i * 34}
          y={200 - [70, 108, 46, 92, 60][i]}
          width="20"
          height={[70, 108, 46, 92, 60][i]}
          fill={i === 2 ? "var(--color-accent)" : "none"}
          stroke="var(--color-ink)"
          strokeWidth="1.2"
        />
      ))}
      <line x1="120" y1="200" x2="290" y2="200" stroke="var(--color-ink)" strokeWidth="1.2" />
    </>
  ),
  // 3 — nested squares (inventory / cataloguing)
  (
    <>
      <rect x="140" y="80" width="120" height="120" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <rect x="160" y="100" width="80" height="80" stroke="var(--color-accent)" strokeWidth="1.4" fill="none" />
      <rect x="180" y="120" width="40" height="40" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <circle cx="200" cy="140" r="4" fill="var(--color-ink)" />
    </>
  ),
  // 4 — flow arrows (productivity / workflow)
  (
    <>
      <circle cx="140" cy="200" r="10" stroke="var(--color-ink)" strokeWidth="1.2" fill="none" />
      <path
        d="M150 200 C 190 200, 190 140, 230 140"
        stroke="var(--color-ink)"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="240" cy="140" r="10" stroke="var(--color-accent)" strokeWidth="1.4" fill="none" />
      <path
        d="M250 140 C 280 140, 280 90, 260 80"
        stroke="var(--color-accent)"
        strokeWidth="1.4"
        fill="none"
      />
      <path d="M264 92 L 260 80 L 248 84" stroke="var(--color-accent)" strokeWidth="1.4" fill="none" />
    </>
  ),
  // 5 — arch / pediment (SaaS / platform, museum motif)
  (
    <>
      <path
        d="M130 210 V 150 A 70 70 0 0 1 270 150 V 210"
        stroke="var(--color-ink)"
        strokeWidth="1.2"
        fill="none"
      />
      <line x1="150" y1="210" x2="150" y2="170" stroke="var(--color-accent)" strokeWidth="1.4" />
      <line x1="180" y1="210" x2="180" y2="150" stroke="var(--color-ink)" strokeWidth="1.2" />
      <line x1="220" y1="210" x2="220" y2="150" stroke="var(--color-ink)" strokeWidth="1.2" />
      <line x1="250" y1="210" x2="250" y2="170" stroke="var(--color-accent)" strokeWidth="1.4" />
    </>
  ),
];

interface CaseStudyCoverProps {
  variant: number;
  index: number;
  className?: string;
}

export function CaseStudyCover({ variant, index, className }: CaseStudyCoverProps) {
  const glyph = glyphs[variant % glyphs.length];
  const patternId = `dotgrid-${variant}`;

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
    >
      <rect width="400" height="280" fill="var(--color-paper-dim)" />
      <pattern id={patternId} width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="1.2" cy="1.2" r="1.2" fill="var(--color-ink)" opacity="0.16" />
      </pattern>
      <rect width="400" height="280" fill={`url(#${patternId})`} />
      <text
        x="24"
        y="252"
        className="font-display"
        fontSize="15"
        fill="var(--color-ink)"
        opacity="0.7"
      >
        {String(index + 1).padStart(2, "0")}
      </text>
      <line x1="24" y1="24" x2="52" y2="24" stroke="var(--color-ink)" strokeWidth="1" opacity="0.5" />
      {glyph}
    </svg>
  );
}
