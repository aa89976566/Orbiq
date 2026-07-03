"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  AtSign,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { users, assignments, teacherStudents } from "@/lib/data";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Students", value: "42", icon: Users, tone: "text-primary bg-primary/10" },
  { label: "Assignments", value: "6", icon: BookOpen, tone: "text-sky-600 bg-sky-500/10 dark:text-sky-400" },
  { label: "Need attention", value: "5", icon: AlertTriangle, tone: "text-amber-600 bg-amber-500/10 dark:text-amber-400" },
  { label: "Late", value: "3", icon: Clock, tone: "text-red-600 bg-red-500/10 dark:text-red-400" },
  { label: "Completed", value: "18", icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400" },
];

const statusTone = {
  "on-track": { badge: "peer" as const, bar: "default" as const },
  "needs-attention": { badge: "teacher" as const, bar: "warning" as const },
  late: { badge: "danger" as const, bar: "danger" as const },
  completed: { badge: "ai" as const, bar: "success" as const },
};

export default function TeacherDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-4">
        <Avatar user={users.lee} size="lg" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">Good morning, Prof. Lee</h1>
          <p className="text-sm text-muted-foreground">
            Research Methods · Consumer Behaviour — Westbrook University
          </p>
        </div>
        <Badge variant="ai">
          <Sparkles className="h-3 w-3" /> 12 student updates to react to today
        </Badge>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 transition-shadow hover:shadow-card-hover">
              <div className={cn("mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl", s.tone)}>
                <s.icon className="h-4 w-4" />
              </div>
              <p className="text-2xl font-bold tracking-tight">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Students needing eyes */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Students · this week</h2>
          <p className="text-xs text-muted-foreground">AI summaries are drafts — you decide what matters</p>
        </div>
        <div className="space-y-3">
          {teacherStudents.map((row, i) => {
            const student = users[row.userId];
            const assignment = assignments.find((a) => a.id === row.assignmentId)!;
            const tone = statusTone[row.status];
            return (
              <motion.div
                key={row.userId}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
              >
                <Card className="p-4 transition-shadow hover:shadow-card-hover sm:p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Avatar user={student} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{student.name}</p>
                        <Badge variant={tone.badge}>
                          {row.status === "on-track" ? "On track" : row.status === "needs-attention" ? "Needs attention" : row.status === "late" ? "Late" : "Done"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">active {row.lastActive}</span>
                      </div>
                      <Link
                        href={`/assignments/${assignment.id}`}
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        {assignment.courseCode} · {assignment.title}
                      </Link>
                    </div>
                    <div className="hidden w-36 sm:block">
                      <div className="mb-1 flex justify-between text-[11px]">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{row.progress}%</span>
                      </div>
                      <Progress value={row.progress} tone={tone.bar} />
                    </div>
                  </div>

                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-accent/70 p-3">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <p className="text-[13px] leading-relaxed text-accent-foreground">{row.aiSummary}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link href={`/assignments/${assignment.id}`}>
                      <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs">
                        <ExternalLink className="h-3.5 w-3.5" /> Open assignment
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs">
                      <MessageCircle className="h-3.5 w-3.5" /> Comment
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs">
                      <AtSign className="h-3.5 w-3.5" /> Mention
                    </Button>
                    {row.status !== "late" ? (
                      <Button size="sm" className="h-8 gap-1.5 text-xs">
                        👏 Cheer latest work
                      </Button>
                    ) : (
                      <Button size="sm" variant="destructive" className="h-8 gap-1.5 text-xs">
                        <MessageCircle className="h-3.5 w-3.5" /> Check in
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
