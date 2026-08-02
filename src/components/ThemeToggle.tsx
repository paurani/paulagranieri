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

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? ui.themeSwitchToLight : ui.themeSwitchToDark}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink",
        size === "lg" ? "h-11 w-11" : "h-9 w-9",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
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
