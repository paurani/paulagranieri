import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type Locale = "en" | "es";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/** The URL is the source of truth: Spanish lives under /es, English at the root. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function localizedPath(pathname: string, locale: Locale): string {
  const bare = pathname.replace(/^\/es(?=\/|$)/, "") || "/";
  if (locale === "en") return bare;
  return bare === "/" ? "/es" : `/es${bare}`;
}

export function LanguageProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initialLocale ?? localeFromPath(window.location.pathname),
  );

  useEffect(() => {
    document.documentElement.setAttribute("lang", locale);
  }, [locale]);

  // Back/forward between an English and a Spanish URL.
  useEffect(() => {
    const onPop = () => setLocaleState(localeFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    if (next === localeFromPath(window.location.pathname)) return;
    window.history.pushState(null, "", localizedPath(window.location.pathname, next));
    setLocaleState(next);
  }, []);
  const toggleLocale = useCallback(
    () => setLocale(locale === "en" ? "es" : "en"),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
