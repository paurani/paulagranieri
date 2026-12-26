import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useUiStrings } from "@/i18n/hooks";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "lg";
}

export function ThemeToggle({ className, size = "sm" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const ui = useUiStrings();
  const isDark = theme === "dark";

  // The new theme grows as a circle from the button, where the browser supports it.
  function switchTheme(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("startViewTransition" in document) || reduced) return toggleTheme();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--reveal-x", `${r.left + r.width / 2}px`);
    root.style.setProperty("--reveal-y", `${r.top + r.height / 2}px`);
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(() => {
      flushSync(toggleTheme);
      root.setAttribute("data-theme", isDark ? "light" : "dark");
    });
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={isDark ? ui.themeSwitchToLight : ui.themeSwitchToDark}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink active:scale-90",
        size === "lg" ? "h-11 w-11" : "h-9 w-9",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, scale: 0.6, rotate: -60 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.6, rotate: 60 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Sun className="h-4 w-4" strokeWidth={1.5} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
