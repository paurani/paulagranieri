import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { getPageMeta } from "@/seo/meta";

/** Keeps the document head in sync during client-side navigation and language changes. */
export function Seo() {
  const { pathname } = useLocation();
  const { locale } = useLanguage();

  useEffect(() => {
    const meta = getPageMeta(pathname, locale);
    document.title = meta.title;
    const set = (selector: string, attr: string, value: string) =>
      document.head.querySelector(selector)?.setAttribute(attr, value);
    set('meta[name="description"]', "content", meta.description);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:url"]', "content", meta.url);
    set('meta[property="og:image"]', "content", meta.image);
    set('meta[property="og:locale"]', "content", locale === "es" ? "es_AR" : "en_US");
    set('link[rel="canonical"]', "href", meta.url);
    meta.alternates.forEach((a) => set(`link[hreflang="${a.hrefLang}"]`, "href", a.href));
  }, [pathname, locale]);

  return null;
}
