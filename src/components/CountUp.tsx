import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Matches one number with an optional prefix/suffix, e.g. "+78%", "68K", "2,8 pts". */
const SINGLE_NUMBER = /^(\D*?)(\d+(?:[.,]\d+)?)(\D*)$/;

/**
 * Counts up to a metric when it scrolls into view. The real value is what gets
 * rendered first (and read by screen readers); only the visual layer animates.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    setShown(value);
    const match = value.match(SINGLE_NUMBER);
    if (!inView || reduced || !match) return;
    const [, prefix, raw, suffix] = match;
    const separator = raw.includes(",") ? "," : ".";
    const decimals = raw.split(/[.,]/)[1]?.length ?? 0;
    const controls = animate(0, Number(raw.replace(",", ".")), {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) =>
        setShown(`${prefix}${n.toFixed(decimals).replace(".", separator)}${suffix}`),
      onComplete: () => setShown(value),
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown === value ? (
        value
      ) : (
        <>
          <span aria-hidden="true">{shown}</span>
          <span className="sr-only">{value}</span>
        </>
      )}
    </span>
  );
}
