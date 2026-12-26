import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border font-sans text-[0.75rem] tracking-wide transition-colors",
  {
    variants: {
      variant: {
        outline: "border-line text-ink-soft px-3 py-1",
        solid: "border-ink bg-ink text-paper px-3 py-1",
        accent: "border-accent/40 bg-accent-wash text-accent-soft px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
