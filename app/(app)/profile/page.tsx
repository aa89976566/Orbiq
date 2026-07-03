"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Target, MessageCircle, Quote, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import {
  currentUser,
  users,
  assignments,
  weeklyProgress,
  achievements,
} from "@/lib/data";

const recentDiscussions = [
  { assignmentId: "marketing-report", text: "Replied to Prof. Lee's ¶3 comment", timeAgo: "2h" },
  { assignmentId: "spss-lab", text: "Helped James debug his grouping variable", timeAgo: "6h" },
  { assignmentId: "lit-review", text: "Suggested a source for Emily's synthesis section", timeAgo: "yesterday" },
];

const teacherFeedback = [
  {
    teacherId: "lee",
    text: "Much stronger. The limitations paragraph shows real maturity.",
    context: "Marketing Report · Methodology",
    timeAgo: "yesterday",
  },
  {
    teacherId: "ruiz",
    text: "Your ANOVA write-up is the clearest in the cohort — consider helping peers in the lab thread.",
    context: "SPSS Lab 3",
    timeAgo: "1w ago",
  },
];

export default function ProfilePage() {
  const active = assignments.filter((a) => a.status !== "completed");
  const maxBar = Math.max(...weeklyProgress.map((d) => d.value));

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
          <div className="px-6 pb-6">
            <div className="-mt-10 flex items-end gap-4">
              <Avatar user={currentUser} size="xl" ring />
              <div className="flex-1 pb-1">
                <h1 className="text-xl font-bold tracking-tight">{currentUser.name}</h1>
                <p className="text-sm text-muted-foreground">{currentUser.handle}</p>
              </div>
              <Button variant="outline" size="sm" className="mb-1">
                Edit profile
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>{currentUser.university}</Badge>
              <Badge variant="outline">{currentUser.degree}</Badge>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-4 text-center sm:max-w-xs">
              {[
                { n: "5", label: "Assignments" },
                { n: "128", label: "Contributions" },
                { n: "12🔥", label: "Day streak" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-lg font-bold">{s.n}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Current sprint */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card className="h-full p-5">
            <div className="mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold">Current sprint</h2>
              <Badge variant="ai" className="ml-auto">Week 9</Badge>
            </div>
            <p className="text-sm font-medium">Finish Marketing Report analysis + close SPSS Lab 4</p>
            <div className="mt-4 space-y-3">
              {active.slice(0, 3).map((a) => (
                <Link key={a.id} href={`/assignments/${a.id}`} className="block">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="truncate text-muted-foreground">{a.title}</span>
                    <span className="ml-2 font-semibold">{a.progress}%</span>
                  </div>
                  <Progress value={a.progress} tone={a.status === "needs-attention" ? "warning" : a.status === "late" ? "danger" : "default"} />
                </Link>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Weekly progress */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}>
          <Card className="h-full p-5">
            <h2 className="mb-1 text-sm font-semibold">Weekly progress</h2>
            <p className="mb-4 text-xs text-muted-foreground">Focused work across all assignments</p>
            <div className="flex h-32 items-end justify-between gap-2">
              {weeklyProgress.map((d, i) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.value / maxBar) * 100}%` }}
                    transition={{ delay: 0.2 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full rounded-md ${d.day === "Thu" ? "bg-primary" : "bg-primary/25"}`}
                  />
                  <span className="text-[10px] text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">Achievements</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {achievements.map((a) => (
            <Card key={a.label} className="p-4 text-center transition-shadow hover:shadow-card-hover">
              <span className="text-2xl">{a.icon}</span>
              <p className="mt-1.5 text-sm font-semibold">{a.label}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{a.detail}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Recent discussions */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}>
          <Card className="h-full p-5">
            <div className="mb-3 flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold">Recent discussions</h2>
            </div>
            <div className="space-y-1">
              {recentDiscussions.map((d, i) => {
                const a = assignments.find((x) => x.id === d.assignmentId)!;
                return (
                  <Link
                    key={i}
                    href={`/assignments/${a.id}`}
                    className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-secondary/60"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm">{d.text}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.courseCode} · {d.timeAgo}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Teacher feedback */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
          <Card className="h-full p-5">
            <div className="mb-3 flex items-center gap-2">
              <Quote className="h-4 w-4 text-amber-500" />
              <h2 className="text-sm font-semibold">Recent teacher feedback</h2>
            </div>
            <div className="space-y-4">
              {teacherFeedback.map((f, i) => (
                <div key={i} className="rounded-xl bg-secondary/50 p-3.5">
                  <p className="text-sm italic leading-relaxed">“{f.text}”</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <Avatar user={users[f.teacherId]} size="xs" />
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{users[f.teacherId].name}</span> · {f.context} · {f.timeAgo}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
