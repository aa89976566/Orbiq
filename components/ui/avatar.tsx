import * as React from "react";
import { cn } from "@/lib/utils";
import type { User } from "@/lib/data";
import { Sparkles } from "lucide-react";

const sizes = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

export function Avatar({
  user,
  size = "md",
  ai,
  className,
}: {
  user?: User;
  size?: keyof typeof sizes;
  ai?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white",
        ai ? "from-indigo-500 to-violet-400" : user?.gradient,
        sizes[size],
        className
      )}
    >
      {ai ? <Sparkles className="h-4 w-4" /> : user?.initials}
    </div>
  );
}
