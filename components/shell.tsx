"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, MessagesSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { currentUser } from "@/lib/data";

const nav = [
  { href: "/workspace", label: "Workspace", icon: Sparkles },
  { href: "/questions", label: "Questions", icon: MessagesSquare, dot: true },
  { href: "/profile", label: "Profile", icon: User },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r bg-card/60 backdrop-blur-xl lg:flex">
        <div className="px-5 py-5">
          <Link href="/workspace">
            <Logo />
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          {nav.map(({ href, label, icon: Icon, dot }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground",
                isActive(href) && "bg-secondary text-foreground"
              )}
            >
              <Icon className={cn("h-[18px] w-[18px]", isActive(href) && "text-primary")} />
              {label}
              {dot && <span className="ml-auto h-2 w-2 rounded-full bg-primary" />}
            </Link>
          ))}
        </nav>
        <div className="px-4 pb-3 text-xs leading-relaxed text-muted-foreground">
          AI answers in seconds.
          <br />
          Humans make it safe to submit.
        </div>
        <div className="flex items-center gap-3 border-t px-4 py-4">
          <Avatar user={currentUser} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{currentUser.name}</p>
            <p className="truncate text-xs text-muted-foreground">Verified student</p>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Link href="/workspace">
          <Logo />
        </Link>
        <ThemeToggle />
      </header>

      <main className="pb-24 lg:pb-10 lg:pl-60">{children}</main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t bg-background/85 px-2 py-2 backdrop-blur-xl lg:hidden">
        {nav.map(({ href, label, icon: Icon, dot }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            className={cn(
              "relative flex flex-col items-center gap-0.5 rounded-lg px-5 py-1.5 text-muted-foreground transition-colors",
              isActive(href) && "text-primary"
            )}
          >
            <Icon className="h-5 w-5" />
            {dot && <span className="absolute right-3 top-1 h-1.5 w-1.5 rounded-full bg-primary" />}
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
