"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
  AtSign,
  Heart,
  Megaphone,
  Settings2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { notifications, users } from "@/lib/data";
import { cn } from "@/lib/utils";

const kindMeta = {
  approval: { icon: CheckCircle2, tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  ai: { icon: Sparkles, tone: "bg-primary/10 text-primary" },
  mention: { icon: AtSign, tone: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  like: { icon: Heart, tone: "bg-rose-500/10 text-rose-500" },
  feedback: { icon: Megaphone, tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
};

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">3 new since yesterday</p>
        </div>
        <Button variant="ghost" size="icon" aria-label="Notification settings">
          <Settings2 className="h-4 w-4" />
        </Button>
      </motion.div>

      <Card className="mt-5 divide-y overflow-hidden">
        {notifications.map((n, i) => {
          const u = users[n.userId];
          const meta = kindMeta[n.kind];
          const Icon = meta.icon;
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "flex items-start gap-3.5 p-4 transition-colors hover:bg-secondary/50",
                n.unread && "bg-accent/40"
              )}
            >
              <div className="relative">
                <Avatar user={u} size="md" />
                <span
                  className={cn(
                    "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-card",
                    meta.tone
                  )}
                >
                  <Icon className="h-3 w-3" />
                </span>
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold">{u.name}</span>{" "}
                  <span className="text-muted-foreground">{n.text}</span>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.timeAgo} ago</p>
              </div>
              {n.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </motion.div>
          );
        })}
      </Card>
    </div>
  );
}
