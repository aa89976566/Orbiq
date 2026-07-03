"use client";

import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  MessageSquarePlus,
  Sparkles,
  Target,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  SplitSquareHorizontal,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import { AiCoach } from "@/components/ai-coach";
import { assignments, users, marketingTimeline } from "@/lib/data";
import { cn } from "@/lib/utils";

const kindMeta = {
  version: { icon: FileText, ring: "bg-sky-500" },
  comment: { icon: MessageCircle, ring: "bg-amber-500" },
  ai: { icon: Sparkles, ring: "bg-violet-500" },
  suggestion: { icon: BookOpen, ring: "bg-emerald-500" },
  approval: { icon: CheckCircle2, ring: "bg-emerald-600" },
};

export default function AssignmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const assignment = assignments.find((a) => a.id === id);
  if (!assignment) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[1fr_320px] lg:px-8">
      <div className="min-w-0">
        <Link
          href="/assignments"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Assignments
        </Link>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-primary">{assignment.courseCode}</span>
              <span className="text-muted-foreground">{assignment.course}</span>
              <span className="text-muted-foreground">· taught by {users[assignment.teacher].name}</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-balance">
              {assignment.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" /> {assignment.dueLabel}
              </span>
              <AvatarStack userList={assignment.members.map((m) => users[m])} />
              <span>{assignment.openThreads} open threads</span>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-muted-foreground">Overall progress</span>
                <span className="font-semibold">{assignment.progress}%</span>
              </div>
              <Progress value={assignment.progress} className="h-2.5" />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-accent p-3.5">
              <Target className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/70">
                  Today's goal
                </p>
                <p className="text-sm font-medium text-accent-foreground">
                  {assignment.todayGoal}
                </p>
              </div>
              <Link href="/review">
                <Button size="sm" variant="secondary" className="gap-1.5 bg-background/70">
                  <SplitSquareHorizontal className="h-3.5 w-3.5" /> Open document
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>

        {/* Discussion / timeline */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Discussion & timeline</h2>
            <Badge variant="outline">everything here belongs to this assignment</Badge>
          </div>

          {/* Composer */}
          <div className="mb-6 flex items-center gap-3">
            <Avatar user={users.ming} size="sm" />
            <Input placeholder={`Share progress or ask ${users[assignment.teacher].name.split(" ").slice(-1)}…`} className="rounded-full" />
            <Button size="icon" className="shrink-0" aria-label="Post">
              <MessageSquarePlus className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative space-y-1 pl-1">
            <div className="absolute bottom-2 left-[19px] top-2 w-px bg-border" />
            {marketingTimeline.map((e, i) => {
              const meta = kindMeta[e.kind];
              const author = users[e.authorId];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                  className="relative flex gap-4 py-3"
                >
                  <div className={cn("z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm", meta.ring)}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold">{author.name}</span>
                      {author.role === "teacher" &&
                        (author.identityMode === "handle" ? (
                          <Badge variant="teacher">Verified Teacher</Badge>
                        ) : (
                          <Badge variant="teacher">Teacher</Badge>
                        ))}
                      {author.role === "ai" && <Badge variant="ai">AI</Badge>}
                      <span className="text-xs text-muted-foreground">{e.timeAgo}</span>
                      {e.anchor && (
                        <Link href="/review" className="text-xs font-medium text-primary hover:underline">
                          {e.anchor} →
                        </Link>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium">{e.text}</p>
                    {e.detail && (
                      <p className="mt-1.5 rounded-lg bg-secondary/60 p-2.5 text-sm leading-relaxed text-muted-foreground">
                        {e.detail}
                      </p>
                    )}
                    {e.kind === "ai" && (
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          Apply fix
                        </Button>
                        <Button size="sm" variant="ghost" className="h-7 text-xs text-muted-foreground">
                          Dismiss
                        </Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        <AiCoach />
      </aside>
    </div>
  );
}
