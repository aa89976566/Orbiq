import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground",
        teacher:
          "bg-amber-500/15 text-amber-700 dark:text-amber-300",
        ai: "bg-primary/10 text-primary dark:bg-primary/15",
        peer: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
        alumni: "bg-teal-500/15 text-teal-700 dark:text-teal-300",
        danger: "bg-destructive/10 text-destructive dark:text-red-400",
        outline: "border text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
