import * as React from "react";
import { cn } from "@/lib/utils";
import type { User } from "@/lib/data";
import { Sparkles, GraduationCap } from "lucide-react";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  user: User;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  ring?: boolean;
}

const sizes = {
  xs: "h-6 w-6 text-[9px]",
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
  xl: "h-24 w-24 text-3xl",
};

export function Avatar({ user, size = "md", ring, className, ...props }: AvatarProps) {
  return (
    <div className={cn("relative shrink-0", className)} {...props}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white select-none",
          user.gradient,
          sizes[size],
          ring && "ring-2 ring-background ring-offset-2 ring-offset-primary/40"
        )}
      >
        {user.role === "ai" ? (
          <Sparkles className={size === "xs" || size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
        ) : (
          user.initials
        )}
      </div>
      {user.role === "teacher" && (
        <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-white ring-2 ring-background">
          <GraduationCap className="h-2.5 w-2.5" />
        </span>
      )}
    </div>
  );
}

export function AvatarStack({ userList, max = 3 }: { userList: User[]; max?: number }) {
  const shown = userList.slice(0, max);
  return (
    <div className="flex -space-x-2">
      {shown.map((u) => (
        <div
          key={u.id}
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[9px] font-semibold text-white ring-2 ring-card",
            u.gradient
          )}
          title={u.name}
        >
          {u.initials}
        </div>
      ))}
      {userList.length > max && (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-[9px] font-semibold text-muted-foreground ring-2 ring-card">
          +{userList.length - max}
        </div>
      )}
    </div>
  );
}
