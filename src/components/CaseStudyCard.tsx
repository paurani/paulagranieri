import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/i18n/hooks";
import { CaseStudyImage } from "@/components/CaseStudyImage";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  return (
    <Reveal delay={Math.min(index * 0.08, 0.32)}>
      <Link to={`/work/${study.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl border border-line">
          <div className="aspect-[16/9.4] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <CaseStudyImage
              slug={study.slug}
              title={study.title}
              coverVariant={study.coverVariant}
              index={index}
              className="h-full w-full"
            />
          </div>
          <div className="absolute right-4 top-4 flex h-10 w-10 -translate-y-2 items-center justify-center rounded-full border border-ink/15 bg-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4 text-ink" strokeWidth={1.75} />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="font-display text-h3 text-ink">{study.title}</h4>
          <div className="flex flex-wrap gap-2">
            {study.categories.map((c) => (
              <Badge key={c} variant="outline">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
