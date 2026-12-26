import { CountUp } from "@/components/CountUp";

interface StatTileProps {
  label: string;
  value: string;
  emphasis?: boolean;
}

export function StatTile({ label, value, emphasis }: StatTileProps) {
  return (
    <div className="border-l border-line pl-4">
      <p
        className={
          emphasis
            ? "font-display text-h2 text-accent"
            : "font-display text-h3 text-ink"
        }
      >
        <CountUp value={value} />
      </p>
      <p className="mt-1 font-sans text-small text-ink-soft">{label}</p>
    </div>
  );
}
