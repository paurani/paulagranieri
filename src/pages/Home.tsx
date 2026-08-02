import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent, useUiStrings, useCaseStudies } from "@/i18n/hooks";
import { Button } from "@/components/ui/button";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";

const heroReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export function Home() {
  const site = useSiteContent();
  const ui = useUiStrings();
  const caseStudies = useCaseStudies();

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pb-20 pt-36 sm:px-6 sm:pt-44 lg:pb-28 lg:pt-52">
        <motion.div initial="hidden" animate="visible" custom={0.05} variants={heroReveal}>
          <Kicker className="normal-case tracking-normal text-ink-soft">
            {ui.hero.greetingPrefix} <span className="text-ink">{site.name}</span>.
          </Kicker>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.15}
          variants={heroReveal}
          className="mt-5 max-w-4xl text-balance font-display text-display text-ink"
        >
          {ui.hero.headlineTokens.map((token, i) => (
            <span key={i}>
              <span className={token.tone === "ink" ? "text-ink" : "text-ink-faint"}>
                {token.text}
              </span>{" "}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.28}
          variants={heroReveal}
          className="mt-6 max-w-xl text-body-lg text-ink-faint"
        >
          {ui.hero.previouslyDesignedAt}{" "}
          {site.companies.map((c, i) => (
            <span key={c.name}>
              <a
                href={c.href}
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {c.name}
              </a>
              {i < site.companies.length - 1 ? " · " : ""}
            </span>
          ))}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.4}
          variants={heroReveal}
          className="mt-10"
        >
          <Button asChild variant="stamp-lg" size="lg">
            <a href={site.scheduleCallHref} target="_blank" rel="noopener noreferrer">
              {ui.scheduleCall} <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </Button>
        </motion.div>
      </section>

      <section id="work" className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:pb-32">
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
