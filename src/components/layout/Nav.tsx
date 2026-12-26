import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { useSiteContent, useUiStrings } from "@/i18n/hooks";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function Nav() {
  const site = useSiteContent();
  const ui = useUiStrings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-6 sm:px-6"
    >
      <nav
        className={`flex w-full max-w-[720px] items-center justify-between gap-6 rounded-full border border-ink/10 bg-paper/90 px-5 py-3 backdrop-blur-sm transition-shadow duration-300 sm:px-6 ${
          scrolled ? "shadow-[0_1px_0_0_var(--color-line)]" : ""
        }`}
      >
        <Link
          to="/"
          className="font-display text-[1.05rem] tracking-tight text-ink"
        >
          {site.name}
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          {site.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 font-sans text-[0.9rem] transition-colors hover:text-accent ${
                  isActive ? "text-accent" : "text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <LanguageSwitch />
          <ThemeToggle />
          <Button asChild size="sm" variant="stamp">
            <a href={site.linkedinHref} target="_blank" rel="noopener noreferrer">
              {ui.connect} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink md:hidden"
              aria-label={ui.openMenu}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent closeLabel={ui.closeMenu}>
            <div className="mt-14 flex items-center gap-3">
              <LanguageSwitch size="lg" />
              <ThemeToggle size="lg" />
            </div>
            <div className="mt-6 flex flex-col gap-1">
              {site.nav.map((item, i) => (
                <SheetClose asChild key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `border-b border-line py-4 font-display text-3xl ${
                        isActive ? "text-accent" : "text-ink"
                      }`
                    }
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    {item.label}
                  </NavLink>
                </SheetClose>
              ))}
            </div>
            <div className="mt-auto pb-6">
              <Button asChild variant="accent" className="w-full">
                <a href={site.scheduleCallHref} target="_blank" rel="noopener noreferrer">
                  {ui.scheduleCall} <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
