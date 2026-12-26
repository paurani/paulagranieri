import { useImageAlt } from "@/i18n/alt";
import { useState } from "react";
import { CaseStudyCover } from "@/components/CaseStudyCover";
import { cn } from "@/lib/utils";

const EXTENSIONS = ["jpg", "png", "jpeg", "webp"];

interface SandboxImageProps {
  slug: string;
  title: string;
  variant: number;
  index: number;
  className?: string;
}

export function SandboxImage({ slug, title, variant, index, className }: SandboxImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  const description = useImageAlt(slug, title);

  if (failed) {
    return <CaseStudyCover variant={variant} index={index} className={className} />;
  }

  return (
    <img
      key={attempt}
      src={`/images/sandbox/${slug}.${EXTENSIONS[attempt]}`}
      alt={description}
      loading="lazy"
      className={cn("object-cover", className)}
      onError={() => {
        if (attempt < EXTENSIONS.length - 1) setAttempt((a) => a + 1);
        else setFailed(true);
      }}
    />
  );
}
