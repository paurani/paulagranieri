import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useUiStrings, type CaseStudy } from "@/i18n/hooks";
import { CaseStudyImage } from "@/components/CaseStudyImage";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const ui = useUiStrings();
  const reduced = useReducedMotion();
  const spring = { stiffness: 300, damping: 28, mass: 0.5 };
  const rawX = useMotionValue(90);
  const rawY = useMotionValue(36);
  const pillX = useSpring(rawX, spring);
  const pillY = useSpring(rawY, spring);
  const tiltX = useSpring(0, spring);
  const tiltY = useSpring(0, spring);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    rawX.set(px);
    rawY.set(py);
    tiltY.set((px / r.width - 0.5) * 5);
    tiltX.set((0.5 - py / r.height) * 5);
  }
  function leave() {
    tiltX.set(0);
    tiltY.set(0);
  }
  return (
    <Reveal delay={Math.min(index * 0.08, 0.32)}>
      <Link to={`/work/${study.slug}`} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-[0.99]">
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
          onPointerMove={move}
          onPointerLeave={leave}
          className="relative overflow-hidden rounded-2xl border border-line transition-colors group-hover:border-accent"
        >
          <div className="aspect-[16/9.4] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <CaseStudyImage
              slug={study.slug}
              title={study.title}
              coverVariant={study.coverVariant}
              index={index}
              className="h-full w-full"
            />
          </div>
          {/* Follows the mouse; rests in the corner for keyboard users. */}
          <motion.div aria-hidden="true" style={{ x: pillX, y: pillY }} className="pointer-events-none absolute left-0 top-0">
            <div className="flex h-10 w-max -translate-x-1/2 -translate-y-1/2 scale-50 items-center gap-2 rounded-full bg-accent-fill px-4 text-small text-accent-foreground opacity-0 transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
              {ui.actions.viewCase}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </div>
          </motion.div>
        </motion.div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-h3 text-ink">
            <span className="link-grow">{study.title}</span>
          </h3>
          <ul className="flex flex-wrap gap-2">
            {study.categories.map((c) => (
              <li key={c}>
                <Badge variant="outline">{c}</Badge>
              </li>
            ))}
          </ul>
        </div>
        {study.highlight && (
          <p className="mt-2 font-sans text-small text-ink-soft">{study.highlight}</p>
        )}
      </Link>
    </Reveal>
  );
}
