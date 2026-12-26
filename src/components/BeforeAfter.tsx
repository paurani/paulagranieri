import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useUiStrings } from "@/i18n/hooks";
import { flows } from "@/i18n/flows";
import { cn } from "@/lib/utils";

const STATES = ["before", "after"] as const;

export function BeforeAfter({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const ui = useUiStrings();
  const [state, setState] = useState<(typeof STATES)[number]>("before");
  const [touched, setTouched] = useState(false);
  const flow = flows[slug]?.[locale];
  if (!flow) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="rounded-2xl border border-line bg-paper-dim p-6 sm:p-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-h2 text-ink">{ui.actions.flowTitle}</h2>
            <p className="mt-2 text-small text-ink-soft">{ui.actions.flowNote}</p>
          </div>
          <div role="group" aria-label={ui.actions.flowTitle} className="flex w-fit rounded-full border border-line bg-paper p-1">
            {STATES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={state === s}
                onClick={() => { setState(s); setTouched(true); }}
                className={cn("relative z-0 min-h-11 rounded-full px-5 text-small", state === s ? "text-accent-foreground" : "text-ink-soft hover:text-ink")}
              >
                {state === s && (
                  <motion.span layoutId="flow-pill" className="absolute inset-0 -z-10 rounded-full bg-accent-fill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                {ui.actions[s]}
              </button>
            ))}
          </div>
        </div>

        {STATES.map((s) => (
          <ol key={s} hidden={state !== s} aria-label={ui.actions[s]} className={cn("mt-8 gap-6 md:auto-cols-fr md:grid-flow-col", state === s && "grid")}>
            {flow[s].map((step, i) => (
              <motion.li
                key={`${step}-${state === s}`}
                initial={touched ? { opacity: 0, y: 16, scale: 0.96 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.14, type: "spring", stiffness: 260, damping: 24 }}
                className={cn("relative rounded-xl border bg-paper p-5", s === "after" ? "border-accent" : "border-dashed border-ink-faint")}
              >
                <span className="font-display text-h3 text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-body text-ink">{step}</p>
                {i < flow[s].length - 1 && (
                  <motion.span
                    aria-hidden="true"
                    initial={touched ? { scaleX: 0 } : false}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: i * 0.14 + 0.2, duration: 0.3 }}
                    className="absolute left-full top-1/2 hidden h-px w-6 origin-left bg-accent md:block"
                  />
                )}
              </motion.li>
            ))}
          </ol>
        ))}
      </div>
    </section>
  );
}
