import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

/** Highlights the decision currently in the middle of the screen. */
export function Decision({ number, title, body }: { number: number; title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { margin: "-35% 0px -45% 0px" });
  return (
    <div ref={ref} className="relative grid grid-cols-[auto_1fr] gap-5 pl-5">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line" />
      <motion.span aria-hidden="true" initial={false} animate={{ scaleY: active ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-y-0 left-0 w-0.5 origin-top bg-accent" />
      <span className={cn("font-display text-h3 transition-colors", active ? "text-accent" : "text-ink-faint")}>
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="font-display text-h3 text-ink">{title}</h3>
        <p className="mt-3 max-w-2xl text-body text-ink-soft">{body}</p>
      </div>
    </div>
  );
}
