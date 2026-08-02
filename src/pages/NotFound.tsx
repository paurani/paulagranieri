import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useUiStrings } from "@/i18n/hooks";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";

export function NotFound() {
  const ui = useUiStrings();
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col items-start justify-center px-4 sm:px-6">
      <Reveal>
        <Kicker>404</Kicker>
        <h1 className="mt-3 font-display text-h1 text-ink">{ui.notFound.headline}</h1>
        <p className="mt-4 max-w-md text-body-lg text-ink-faint">{ui.notFound.body}</p>
        <div className="mt-8">
          <Button asChild variant="stamp">
            <Link to="/">
              {ui.notFound.backToHome} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
