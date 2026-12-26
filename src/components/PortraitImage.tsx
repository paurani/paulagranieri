import { useImageAlt } from "@/i18n/alt";
import { useState } from "react";
import { PortraitFrame } from "@/components/PortraitFrame";
import { cn } from "@/lib/utils";

const EXTENSIONS = ["jpg", "png", "jpeg", "webp"];

interface PortraitImageProps {
  alt: string;
  className?: string;
}

export function PortraitImage({ alt, className }: PortraitImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  const description = useImageAlt("portrait", alt);

  if (failed) {
    return <PortraitFrame className={className} />;
  }

  return (
    <img
      key={attempt}
      src={`/images/portrait.${EXTENSIONS[attempt]}`}
      alt={description}
      className={cn("rounded-2xl border border-line object-cover", className)}
      onError={() => {
        if (attempt < EXTENSIONS.length - 1) setAttempt((a) => a + 1);
        else setFailed(true);
      }}
    />
  );
}
