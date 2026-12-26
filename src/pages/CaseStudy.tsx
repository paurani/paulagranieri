import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useCaseStudies, useCaseStudy, useSiteContent, useUiStrings } from "@/i18n/hooks";
import { CaseStudyImage } from "@/components/CaseStudyImage";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ProcessGallery } from "@/components/ProcessGallery";
import { Decision } from "@/components/Decision";
import { StatTile } from "@/components/StatTile";
import { Kicker } from "@/components/Kicker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/Reveal";

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const site = useSiteContent();
  const ui = useUiStrings();
  const caseStudies = useCaseStudies();
  const study = useCaseStudy(slug);

  if (!study) return <Navigate to="/work" replace />;

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <ScrollProgress />
      <section className="mx-auto max-w-[1200px] px-4 pt-32 sm:px-6 sm:pt-40">
        <Reveal>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 font-sans text-small text-ink-soft transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.75} />
            {ui.caseStudy.allWorks}
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-14 pt-8 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end">
          <Reveal>
            <Kicker>{study.year}</Kicker>
            <h1 className="mt-3 text-balance font-display text-h1 text-ink">
              {study.title}
            </h1>
            <p className="mt-4 max-w-md text-body-lg text-ink-faint">{study.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.categories.map((c) => (
                <Badge key={c} variant="outline">
                  {c}
                </Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-sans text-caption uppercase tracking-[0.1em] text-ink-faint">
                  {ui.caseStudy.timeline}
                </dt>
                <dd className="mt-1 font-display text-h3 text-ink">{study.timeline}</dd>
              </div>
              <div>
                <dt className="font-sans text-caption uppercase tracking-[0.1em] text-ink-faint">
                  {ui.caseStudy.role}
                </dt>
                <dd className="mt-1 font-display text-h3 text-ink">{study.role}</dd>
              </div>
              <div>
                <dt className="font-sans text-caption uppercase tracking-[0.1em] text-ink-faint">
                  {ui.caseStudy.team}
                </dt>
                <dd className="mt-1 text-body text-ink">{study.team}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-line">
            <CaseStudyImage
              slug={study.slug}
              title={study.title}
              coverVariant={study.coverVariant}
              index={index}
              className="aspect-[16/9] w-full"
            />
          </div>
        </section>
      </Reveal>

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          <Reveal>
            <Kicker>{ui.caseStudy.theProblem}</Kicker>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h2 className="max-w-2xl text-balance font-display text-h2 text-ink">
                {study.problem.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-body-lg text-ink-soft">
                {study.problem.body}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
                {study.stats.map((s) => (
                  <StatTile key={s.label} label={s.label} value={s.value} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BeforeAfter key={study.slug} slug={study.slug} />
      <ProcessGallery key={`process-${study.slug}`} slug={study.slug} />

      <Separator className="mx-auto max-w-[1200px]" />

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          <Reveal>
            <Kicker>{ui.caseStudy.keyDecisions}</Kicker>
            <p className="mt-3 max-w-xs text-small text-ink-faint">
              {ui.caseStudy.keyDecisionsSubtext}
            </p>
          </Reveal>
          <div className="flex flex-col gap-12">
            {study.decisions.map((d, i) => (
              <Reveal key={d.title} delay={0.1 + i * 0.06}>
                <Decision number={i + 1} title={d.title} body={d.body} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-[1200px]" />

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          <Reveal>
            <Kicker>{ui.caseStudy.outcome}</Kicker>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h2 className="max-w-2xl text-balance font-display text-h2 text-ink">
                {study.outcome.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-body-lg text-ink-soft">
                {study.outcome.body}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
                {study.outcome.metrics.map((m) => (
                  <StatTile key={m.label} label={m.label} value={m.value} emphasis />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 border-t border-line px-4 py-16 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-sans text-small text-ink-faint">
              {ui.caseStudy.wantDeeperWalkthrough}
            </p>
            <h2 className="mt-1 font-display text-h2 text-ink">
              {ui.caseStudy.letsTalkSpecifics}
            </h2>
          </div>
          <Button asChild variant="stamp-lg" size="lg">
            <a href={site.scheduleCallHref} target="_blank" rel="noopener noreferrer">
              {ui.scheduleCall} <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </Button>
        </section>
      </Reveal>

      <section className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6">
        <Link
          to={`/work/${next.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-line px-6 py-6 transition-colors hover:border-ink"
        >
          <div>
            <p className="font-sans text-caption uppercase tracking-[0.1em] text-ink-faint">
              {ui.caseStudy.nextProject}
            </p>
            <p className="mt-2 font-display text-h3 text-ink">{next.title}</p>
          </div>
          <ArrowUpRight
            className="h-6 w-6 text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            strokeWidth={1.5}
          />
        </Link>
      </section>
    </>
  );
}
