import { localizedPath, type Locale } from "@/context/LanguageContext";
import { siteEn, siteEs } from "@/i18n/site";
import { uiEn, uiEs } from "@/i18n/ui";
import { caseStudiesEn, caseStudiesEs } from "@/i18n/caseStudies";

export const SITE_URL = "https://paulagranieri.vercel.app";
export const PUBLISHED_SLUGS = ["wallet-integration", "community-k12", "merchant-business", "management-tool"];
export const ROUTES = ["/", "/work", "/about", "/sandbox", ...PUBLISHED_SLUGS.map((s) => `/work/${s}`)];

export interface PageMeta {
  title: string;
  description: string;
  url: string;
  alternates: { hrefLang: string; href: string }[];
  image: string;
  jsonLd: object[];
}

export function getPageMeta(pathname: string, locale: Locale): PageMeta {
  const es = locale === "es";
  const site = es ? siteEs : siteEn;
  const ui = es ? uiEs : uiEn;
  const path = pathname.replace(/\/+$/, "") || "/";
  const urlFor = (l: Locale) => SITE_URL + localizedPath(path, l);
  const url = urlFor(locale);
  const alternates = [
    { hrefLang: "en", href: urlFor("en") },
    { hrefLang: "es", href: urlFor("es") },
    { hrefLang: "x-default", href: urlFor("en") },
  ];
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: site.name,
    jobTitle: site.role,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/portrait.jpg`,
    email: `mailto:${site.email}`,
    sameAs: [site.linkedinHref],
    address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    knowsLanguage: ["es", "en", "it"],
    knowsAbout: site.skillGroups.flatMap((g) => g.items),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${site.name} — Portfolio`,
    url: `${SITE_URL}/`,
    inLanguage: ["en", "es"],
    author: { "@id": person["@id"] },
  };

  let title = `${site.name} — ${site.role} | FinTech, EdTech, SaaS ${es ? "e IA" : "& AI"}`;
  let description = `${site.name}. ${ui.hero.subline}`;
  let image = `${SITE_URL}/og.jpg`;
  const jsonLd: object[] = [{ "@context": "https://schema.org", ...person }, website];

  const slug = path.match(/^\/work\/([^/]+)$/)?.[1];
  const study = slug && PUBLISHED_SLUGS.includes(slug)
    ? (es ? caseStudiesEs : caseStudiesEn).find((c) => c.slug === slug)
    : undefined;

  if (study) {
    title = `${study.title} — ${es ? "Caso de estudio" : "Case study"} | ${site.name}`;
    description = `${study.highlight}. ${study.problem.heading}.`;
    image = `${SITE_URL}/images/case-studies/${study.slug}.jpg`;
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: study.title,
      description,
      url,
      image,
      keywords: study.categories.join(", "),
      creator: { "@id": person["@id"] },
      inLanguage: locale,
    });
  } else if (path === "/about") {
    title = `${es ? "Experiencia y habilidades" : "Experience and skills"} | ${site.name}, ${site.role}`;
    description = ui.about.bio(site.name, site.yearsExperience)[0];
  } else if (path === "/work") {
    title = `${es ? "Casos de estudio" : "Product design case studies"} | ${site.name}`;
  } else if (path === "/sandbox") {
    title = `Sandbox | ${site.name}`;
    description = ui.sandbox.subcopy;
  } else if (path !== "/") {
    title = `404 | ${site.name}`;
  }

  return { title, description, url, alternates, image, jsonLd };
}
