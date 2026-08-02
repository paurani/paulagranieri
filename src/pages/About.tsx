import { ArrowUpRight } from "lucide-react";
import { useSiteContent, useUiStrings } from "@/i18n/hooks";
import { Kicker } from "@/components/Kicker";
import { PortraitImage } from "@/components/PortraitImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/Reveal";

export function About() {
  const site = useSiteContent();
  const ui = useUiStrings();
  const bioParagraphs = ui.about.bio(site.name, site.yearsExperience);

  return (
    <>
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <Reveal>
          <PortraitImage alt={site.name} className="aspect-[4/5] w-full max-w-sm" />
        </Reveal>

        <Reveal delay={0.1}>
          <Kicker>{ui.about.kicker}</Kicker>
          <h1 className="mt-3 text-balance font-display text-h1 text-ink">
            {ui.about.headline}
          </h1>
          <div className="mt-6 flex flex-col gap-4 text-body-lg text-ink-soft">
            {bioParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8">
            <Button asChild variant="stamp">
              <a href={site.scheduleCallHref} target="_blank" rel="noopener noreferrer">
                {ui.scheduleCall} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </Button>
          </div>
        </Reveal>
      </section>

      <Separator className="mx-auto max-w-[1200px]" />

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal>
            <Kicker>{ui.about.experienceKicker}</Kicker>
          </Reveal>
          <div className="flex flex-col">
            {site.experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.06}>
                <div className="grid grid-cols-1 gap-2 border-b border-line py-6 sm:grid-cols-[1fr_1fr_2fr] sm:items-baseline sm:gap-6 sm:py-7">
                  <p className="font-display text-h3 text-ink">{e.company}</p>
                  <p className="font-sans text-small text-ink-faint">{e.period}</p>
                  <div>
                    <p className="font-sans text-body text-ink">{e.role}</p>
                    <p className="mt-1 font-sans text-small text-ink-soft">{e.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-[1200px]" />

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal>
            <Kicker>{ui.about.waysOfWorkingKicker}</Kicker>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-3">
              {site.skills.map((s) => (
                <Badge key={s} variant="outline" className="px-4 py-2 text-sm">
                  {s}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
