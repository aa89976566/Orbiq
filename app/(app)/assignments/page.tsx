"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, FileText, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AvatarStack } from "@/components/ui/avatar";
import { assignments, users } from "@/lib/data";

const statusMeta = {
  "on-track": { label: "On track", variant: "peer" as const, tone: "default" as const },
  "needs-attention": { label: "Needs attention", variant: "teacher" as const, tone: "warning" as const },
  late: { label: "At risk", variant: "danger" as const, tone: "danger" as const },
  completed: { label: "Completed", variant: "ai" as const, tone: "success" as const },
};

export default function AssignmentsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight">Assignments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every assignment is its own community — discussion, versions and AI coaching in one place.
        </p>
      </motion.div>

      <div className="mt-6 space-y-4">
        {assignments.map((a, i) => {
          const meta = statusMeta[a.status];
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/assignments/${a.id}`}>
                <Card className="group p-5 transition-all hover:shadow-card-hover">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-primary">{a.courseCode}</span>
                        <span className="text-xs text-muted-foreground">{a.course}</span>
                        <Badge variant={meta.variant}>{meta.label}</Badge>
                      </div>
                      <h2 className="mt-1.5 font-semibold leading-snug">{a.title}</h2>
                      <p className="mt-0.5 text-sm text-muted-foreground">{a.dueLabel}</p>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" />
                  </div>

                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{a.progress}%</span>
                    </div>
                    <Progress value={a.progress} tone={meta.tone} />
                  </div>

                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <AvatarStack userList={a.members.map((m) => users[m])} />
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" /> {a.openThreads} open threads
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" /> v{a.versions}
                    </span>
                    <span className="ml-auto hidden sm:block">
                      {users[a.teacher].name}
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
