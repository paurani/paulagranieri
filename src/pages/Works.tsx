import { ArrowUpRight } from "lucide-react";
import { useSiteContent, useUiStrings, useCaseStudies } from "@/i18n/hooks";
import { Button } from "@/components/ui/button";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";

export function Works() {
  const site = useSiteContent();
  const ui = useUiStrings();
  const caseStudies = useCaseStudies();
  const years = caseStudies.map((c) => Number(c.year));
  const range = `${Math.min(...years)}–${Math.max(...years)}`;

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pb-16 pt-36 sm:px-6 sm:pt-44">
        <Reveal>
          <Kicker>{range}</Kicker>
          <h1 className="mt-3 font-display text-h1 text-ink">{ui.works.selectedWorks}</h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:pb-32">
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      </section>

      <Reveal>
        <section className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-4 pb-28 sm:flex-row sm:items-center sm:px-6 lg:pb-36">
          <h2 className="max-w-md text-balance font-display text-h1 text-ink">
            {ui.interestedHeadline[0]}
            <br />
            {ui.interestedHeadline[1]}
          </h2>
          <Button asChild variant="stamp-lg" size="lg">
            <a href={site.linkedinHref} target="_blank" rel="noopener noreferrer">
              {ui.connect} <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </Button>
        </section>
      </Reveal>
    </>
  );
}
