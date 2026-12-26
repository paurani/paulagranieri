import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useUiStrings } from "@/i18n/hooks";
import { processImages, type ProcessImage } from "@/i18n/process";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

function Figure({ image }: { image: ProcessImage }) {
  const { locale } = useLanguage();
  const ui = useUiStrings();
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const title = image.title[locale];
  const caption = image.caption[locale];

  return (
    <figure>
      <Dialog.Root open={open} onOpenChange={(next) => { setOpen(next); setZoomed(false); }}>
        <Dialog.Trigger
          aria-label={`${ui.actions.enlarge}: ${title}`}
          className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-paper-dim p-3 transition-colors hover:border-accent sm:p-5"
        >
          <img
            src={`/images/process/${image.id}.jpg`}
            alt={`${title}. ${caption}`}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="mx-auto max-h-[34rem] w-auto max-w-full rounded-lg transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-transform group-hover:scale-110">
            <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
          </span>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
          <Dialog.Content className="fixed inset-3 z-50 flex flex-col overflow-hidden rounded-2xl border border-line bg-paper sm:inset-8">
            <div className="flex items-center justify-between gap-3 border-b border-line p-3 sm:px-5">
              <Dialog.Title className="font-display text-h3 text-ink">{title}</Dialog.Title>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={ui.actions.zoom} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <Dialog.Close aria-label={ui.closeMenu} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              tabIndex={0}
              className={cn("min-h-0 flex-1 overflow-auto p-3", !zoomed && "flex items-center justify-center")}
            >
              <img
                src={`/images/process/${image.id}.jpg`}
                alt={title}
                onClick={() => setZoomed((z) => !z)}
                className={zoomed ? "w-[220%] max-w-none cursor-zoom-out sm:w-[160%]" : "max-h-full max-w-full cursor-zoom-in object-contain"}
              />
            </motion.div>
            <Dialog.Description className="border-t border-line p-3 text-small text-ink-soft sm:px-5">{caption}</Dialog.Description>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <figcaption className="mt-3 max-w-2xl">
        <p className="font-display text-h3 text-ink">{title}</p>
        <p className="mt-1 text-small text-ink-soft">{caption}</p>
      </figcaption>
    </figure>
  );
}

export function ProcessGallery({ slug }: { slug: string }) {
  const ui = useUiStrings();
  const images = processImages[slug];
  if (!images) return null;
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-20 sm:px-6 sm:pb-28">
      <h2 className="font-display text-h2 text-ink">{ui.actions.process}</h2>
      <div className="mt-8 flex flex-col gap-12">
        {images.map((image) => (
          <Reveal key={image.id}>
            <Figure image={image} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
