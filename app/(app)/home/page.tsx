"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import { FeedCard } from "@/components/feed-card";
import { AiCoach } from "@/components/ai-coach";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { feed, users, assignments, currentUser } from "@/lib/data";

const storyUsers = [users.ming, users.emily, users.james, users.lee, users.maya, users.ruiz];

export default function HomePage() {
  const active = assignments.filter((a) => a.status !== "completed").slice(0, 2);

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[1fr_320px] lg:px-8">
      <div className="min-w-0">
        {/* Active-work rail (stories, but academic) */}
        <div className="mb-6 flex gap-4 overflow-x-auto pb-1 scrollbar-none">
          {storyUsers.map((u, i) => (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <div className="rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 p-[2.5px]">
                <div className="rounded-full bg-background p-[2.5px]">
                  <Avatar user={u} size="lg" />
                </div>
              </div>
              <span className="max-w-[64px] truncate text-[11px] text-muted-foreground">
                {u.id === currentUser.id ? "You" : u.name.split(" ")[0]}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Greeting + streak */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <h1 className="text-xl font-bold tracking-tight">Good morning, Ming</h1>
            <p className="text-sm text-muted-foreground">
              3 assignments in motion · Prof. Lee cheered your rewrite 👏
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1.5 text-sm font-semibold text-orange-600 dark:text-orange-400">
            <Flame className="h-4 w-4" /> 12
          </div>
        </motion.div>

        {/* Feed */}
        <div className="space-y-5">
          {feed.map((post, i) => (
            <FeedCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>

      {/* Right rail */}
      <aside className="hidden space-y-5 lg:block">
        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Your active work</h2>
            <Link href="/assignments" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
              All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {active.map((a) => (
              <Link key={a.id} href={`/assignments/${a.id}`} className="block rounded-xl p-2 -m-2 transition-colors hover:bg-secondary/60">
                <p className="truncate text-sm font-medium">{a.title}</p>
                <p className="mb-2 text-xs text-muted-foreground">{a.dueLabel}</p>
                <Progress value={a.progress} tone={a.status === "needs-attention" ? "warning" : "default"} />
              </Link>
            ))}
          </div>
        </Card>
        <AiCoach />
      </aside>
    </div>
  );
}
