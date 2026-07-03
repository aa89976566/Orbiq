"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Compass,
  MessageCircle,
  Bell,
  User,
  LayoutDashboard,
  Search,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/data";

const nav = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/assignments", label: "Assignments", icon: BookOpen },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/messages", label: "Messages", icon: MessageCircle, dot: true },
  { href: "/notifications", label: "Notifications", icon: Bell, dot: true },
  { href: "/profile", label: "Profile", icon: User },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r bg-card/60 backdrop-blur-xl lg:flex">
        <div className="px-5 py-5">
          <Link href="/home">
            <Logo />
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          {nav.map(({ href, label, icon: Icon, dot }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground",
                isActive(href) && "bg-secondary text-foreground"
              )}
            >
              <Icon className={cn("h-[18px] w-[18px]", isActive(href) && "text-primary")} />
              {label}
              {dot && (
                <span className="ml-auto h-2 w-2 rounded-full bg-primary" />
              )}
            </Link>
          ))}
          <div className="my-3 border-t" />
          <Link
            href="/teacher"
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground",
              isActive("/teacher") && "bg-secondary text-foreground"
            )}
          >
            <LayoutDashboard className={cn("h-[18px] w-[18px]", isActive("/teacher") && "text-primary")} />
            Teacher view
            <span className="ml-auto rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
              DEMO
            </span>
          </Link>
        </nav>
        <div className="flex items-center gap-3 border-t px-4 py-4">
          <Avatar user={currentUser} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{currentUser.name}</p>
            <p className="truncate text-xs text-muted-foreground">{currentUser.university}</p>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Link href="/home">
          <Logo />
        </Link>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-4 w-4" />
          </Button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main */}
      <main className="pb-24 lg:pb-10 lg:pl-60">{children}</main>

      {/* Floating new post (mobile) */}
      <Button
        size="icon"
        className="fixed bottom-20 right-4 z-40 h-12 w-12 shadow-card-hover lg:hidden"
        aria-label="New update"
      >
        <Plus className="h-5 w-5" />
      </Button>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t bg-background/85 px-2 py-2 backdrop-blur-xl lg:hidden">
        {nav.map(({ href, label, icon: Icon, dot }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            className={cn(
              "relative flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-muted-foreground transition-colors",
              isActive(href) && "text-primary"
            )}
          >
            <Icon className="h-5 w-5" />
            {dot && (
              <span className="absolute right-2 top-1 h-1.5 w-1.5 rounded-full bg-primary" />
            )}
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
