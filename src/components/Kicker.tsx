import { cn } from "@/lib/utils";

interface KickerProps {
  children: React.ReactNode;
  className?: string;
}

export function Kicker({ children, className }: KickerProps) {
  return (
    <p
      className={cn(
        "font-sans text-caption uppercase tracking-[0.18em] text-ink-faint",
        className,
      )}
    >
      {children}
    </p>
  );
}
