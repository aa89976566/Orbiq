"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2, HelpCircle, GitBranch, ChevronRight, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { currentUser, threads, subjects } from "@/lib/data";
import { cn } from "@/lib/utils";

const stats = [
  { n: "4", label: "Uncertainties resolved" },
  { n: "2", label: "Answers given" },
  { n: "1", label: "Accepted answer" },
];

const resolutionIcon = {
  resolved: CheckCircle2,
  "still-unclear": HelpCircle,
  "depends-on-module": GitBranch,
};

export default function ProfilePage() {
  const [quietAsk, setQuietAsk] = React.useState(true);
  const mySubjects = subjects.slice(0, 3);

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <Avatar user={currentUser} size="lg" />
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold tracking-tight">{currentUser.name}</h1>
              <p className="text-sm text-muted-foreground">{currentUser.meta}</p>
            </div>
            <Badge variant="peer">
              <ShieldCheck className="h-3 w-3" /> Verified
            </Badge>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-lg font-bold">{s.n}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {mySubjects.map((s) => (
              <Badge key={s} variant="outline">{s}</Badge>
            ))}
            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-primary">
              Edit
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Quiet Ask setting */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-5">
        <button
          type="button"
          onClick={() => setQuietAsk(!quietAsk)}
          className={cn(
            "flex w-full items-start gap-3 rounded-2xl border bg-card p-4 text-left shadow-card transition-all",
            quietAsk && "border-primary/40"
          )}
        >
          <div
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
              quietAsk ? "border-primary bg-primary text-primary-foreground" : "border-border"
            )}
          >
            {quietAsk && <Check className="h-3 w-3" />}
          </div>
          <div>
            <p className="text-sm font-semibold">Quiet Ask by default</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              Escalated questions show as “Verified Student · Westbrook” with no name.
              You stay verified underneath; moderators can see who you are.
            </p>
          </div>
        </button>
      </motion.div>

      {/* My threads */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">Your questions</h2>
        <Card className="divide-y overflow-hidden">
          {threads.filter((t) => t.mine).map((t) => {
            const Icon = resolutionIcon[t.resolution];
            return (
              <Link
                key={t.id}
                href={`/questions/${t.id}`}
                className="group flex items-center gap-3 p-4 transition-colors hover:bg-secondary/50"
              >
                <Icon className={cn("h-4 w-4 shrink-0", t.resolution === "resolved" ? "text-emerald-500" : "text-muted-foreground")} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{t.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.subject} · {t.replies.length} answers · {t.timeAgo} ago
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </Card>
      </motion.div>
    </div>
  );
}
