import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useSiteContent, useUiStrings } from "@/i18n/hooks";

export function CopyEmail() {
  const site = useSiteContent();
  const ui = useUiStrings();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 font-sans text-small text-ink-soft transition-colors hover:text-accent active:scale-95"
    >
      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      <span aria-live="polite">{copied ? ui.actions.emailCopied : ui.actions.copyEmail}</span>
    </button>
  );
}
