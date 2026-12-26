import { useImageAlt } from "@/i18n/alt";
import { useState } from "react";
import { CaseStudyCover } from "@/components/CaseStudyCover";
import { cn } from "@/lib/utils";

const EXTENSIONS = ["jpg", "png", "jpeg", "webp"];

interface CaseStudyImageProps {
  slug: string;
  title: string;
  coverVariant: number;
  index: number;
  className?: string;
}

export function CaseStudyImage({
  slug,
  title,
  coverVariant,
  index,
  className,
}: CaseStudyImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  const description = useImageAlt(slug, title);

  if (failed) {
    return <CaseStudyCover variant={coverVariant} index={index} className={className} />;
  }

  return (
    <img
      key={attempt}
      src={`/images/case-studies/${slug}.${EXTENSIONS[attempt]}`}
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
