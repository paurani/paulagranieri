import { Fragment } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useSiteContent, useUiStrings, useCaseStudies } from "@/i18n/hooks";
import { Button } from "@/components/ui/button";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Kicker } from "@/components/Kicker";
import { Magnetic } from "@/components/Magnetic";
import { CopyEmail } from "@/components/CopyEmail";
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

        <h1
          className="mt-5 max-w-5xl text-balance font-display text-display text-ink"
        >
          {ui.hero.headlineTokens
            .flatMap((token) => token.text.split(" ").map((word) => ({ word, tone: token.tone })))
            .map(({ word, tone }, i) => (
              <Fragment key={`${word}-${i}`}>
                <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                  <motion.span
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: "0%" }}
                    transition={{ delay: 0.2 + i * 0.055, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`inline-block ${tone === "ink" ? "text-ink" : "text-ink-faint"}`}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </Fragment>
            ))}
        </h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.22}
          variants={heroReveal}
          className="mt-6 max-w-2xl text-body-lg text-ink-soft"
        >
          {ui.hero.subline}
        </motion.p>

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
              <Link to={c.href} className="link-grow text-ink transition-colors hover:text-accent">
                {c.name}
              </Link>
              {i < site.companies.length - 1 ? " · " : ""}
            </span>
          ))}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.4}
          variants={heroReveal}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <Magnetic>
            <Button variant="accent" size="lg" onClick={() => document.getElementById("work")?.scrollIntoView()}>
              {ui.actions.viewWork} <ArrowDown className="h-5 w-5" strokeWidth={1.75} />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild variant="stamp" size="lg">
              <a href={site.scheduleCallHref} target="_blank" rel="noopener noreferrer">
                {ui.scheduleCall} <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
              </a>
            </Button>
          </Magnetic>
          <CopyEmail />
        </motion.div>
      </section>

      <section id="work" className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:pb-32">
        <h2 className="sr-only">{ui.works.selectedWorks}</h2>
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
