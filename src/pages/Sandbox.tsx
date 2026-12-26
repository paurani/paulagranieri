import { useSandboxItems, useUiStrings } from "@/i18n/hooks";
import { Kicker } from "@/components/Kicker";
import { Badge } from "@/components/ui/badge";
import { SandboxImage } from "@/components/SandboxImage";
import { Reveal } from "@/components/Reveal";

export function Sandbox() {
  const ui = useUiStrings();
  const experiments = useSandboxItems();

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <Reveal>
        <Kicker>Sandbox</Kicker>
        <h1 className="mt-3 max-w-2xl text-balance font-display text-h1 text-ink">
          {ui.sandbox.headline}
        </h1>
        <p className="mt-4 max-w-xl text-body-lg text-ink-faint">{ui.sandbox.subcopy}</p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2">
        {experiments.map((e, i) => (
          <Reveal key={e.slug} delay={Math.min(i * 0.08, 0.32)}>
            <div className="overflow-hidden rounded-2xl border border-line [&_img]:transition-transform [&_img]:duration-700 hover:[&_img]:scale-[1.03]">
              <SandboxImage
                slug={e.slug}
                title={e.title}
                variant={e.variant}
                index={i}
                className="aspect-[16/10] w-full"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-h3 text-ink">{e.title}</h2>
                <p className="mt-2 max-w-md text-small text-ink-soft">{e.note}</p>
              </div>
              <Badge variant="accent" className="shrink-0">
                {e.tag}
              </Badge>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
