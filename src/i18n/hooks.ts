import { useLanguage } from "@/context/LanguageContext";
import { siteEn, siteEs } from "./site";
import { uiEn, uiEs } from "./ui";
import { caseStudiesEn, caseStudiesEs, getCaseStudy as findCaseStudy } from "./caseStudies";
import type { CaseStudy } from "./caseStudies";
import { sandboxEn, sandboxEs } from "./sandbox";

export function useSiteContent() {
  const { locale } = useLanguage();
  return locale === "es" ? siteEs : siteEn;
}

export function useUiStrings() {
  const { locale } = useLanguage();
  return locale === "es" ? uiEs : uiEn;
}

const HIDDEN_CASE_STUDY_SLUGS = new Set(["flowstate", "rain-ops"]);

export function useCaseStudies(): CaseStudy[] {
  const { locale } = useLanguage();
  const list = locale === "es" ? caseStudiesEs : caseStudiesEn;
  return list.filter((study) => !HIDDEN_CASE_STUDY_SLUGS.has(study.slug));
}

export function useCaseStudy(slug: string | undefined): CaseStudy | undefined {
  const list = useCaseStudies();
  if (!slug) return undefined;
  return findCaseStudy(list, slug);
}

export function useSandboxItems() {
  const { locale } = useLanguage();
  return locale === "es" ? sandboxEs : sandboxEn;
}

export type { CaseStudy } from "./caseStudies";
export type { SandboxItem } from "./sandbox";
