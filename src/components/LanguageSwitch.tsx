import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const options: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "es", label: "ES" },
];

interface LanguageSwitchProps {
  className?: string;
  size?: "sm" | "lg";
}

export function LanguageSwitch({ className, size = "sm" }: LanguageSwitchProps) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "relative flex items-center rounded-full border border-line p-0.5",
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === locale;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLocale(opt.value)}
            aria-pressed={active}
            className={cn(
              "relative z-10 flex items-center justify-center rounded-full font-sans text-xs font-medium transition-colors duration-300",
              size === "lg" ? "h-10 min-w-[3rem] px-3" : "h-7 min-w-[2.1rem] px-2",
              active ? "text-accent-foreground" : "text-ink-soft hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-switch-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent-fill"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
