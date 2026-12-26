import { ArrowUpRight } from "lucide-react";
import { useSiteContent, useUiStrings } from "@/i18n/hooks";

export function Footer() {
  const site = useSiteContent();
  const ui = useUiStrings();
  return (
    <footer className="border-t border-line px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-xl text-ink">{site.name}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {site.contactLinks.map((link) => {
              const isMailto = link.href.startsWith("mailto:");
              const isExternal = !isMailto && !link.download;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  download={link.download ? "Paula-G-Ranieri-CV.pdf" : undefined}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1 font-sans text-sm text-ink-soft transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 -translate-y-px transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-1"
                    strokeWidth={1.75}
                  />
                </a>
              );
            })}
          </div>
        </div>
        <p className="font-sans text-sm text-ink-faint">
          &copy; {new Date().getFullYear()} {site.name}. {ui.footer.builtWithCare}
        </p>
      </div>
    </footer>
  );
}
