export function PortraitFrame({ className }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-paper-dim ${className ?? ""}`}>
      <svg viewBox="0 0 320 400" className="h-full w-full" role="img" aria-hidden="true">
        <rect width="320" height="400" fill="var(--color-paper-dim)" />
        <pattern id="portrait-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--color-ink)" opacity="0.14" />
        </pattern>
        <rect width="320" height="400" fill="url(#portrait-dots)" />
        <circle cx="160" cy="150" r="58" stroke="var(--color-ink)" strokeWidth="1.4" fill="none" />
        <path
          d="M80 320 C 80 240, 240 240, 240 320"
          stroke="var(--color-ink)"
          strokeWidth="1.4"
          fill="none"
        />
        <line x1="112" y1="80" x2="208" y2="80" stroke="var(--color-accent)" strokeWidth="1.6" />
        <text x="160" y="368" textAnchor="middle" className="font-display" fontSize="13" fill="var(--color-ink)" opacity="0.55">
          Portrait placeholder
        </text>
      </svg>
    </div>
  );
}
