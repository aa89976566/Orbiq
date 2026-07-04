"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Send,
  Users,
  ShieldCheck,
  X,
  ArrowRight,
  History,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { aiSession, recentSessions, currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function WorkspacePage() {
  const router = useRouter();
  const [escalating, setEscalating] = React.useState(false);
  const [quietAsk, setQuietAsk] = React.useState(true);
  const [posting, setPosting] = React.useState(false);

  const publish = () => {
    setPosting(true);
    setTimeout(() => router.push("/questions/anova-reporting"), 700);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[1fr_300px] lg:px-8">
      <div className="min-w-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-xl font-bold tracking-tight">Good morning, Ming</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Work with AI. When it isn't sure about <em>your course</em>, escalate to someone who took it.
          </p>
        </motion.div>

        {/* Chat */}
        <div className="space-y-4">
          {aiSession.map((m, i) => {
            const isAi = m.role === "ai";
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                className={cn("flex gap-3", !isAi && "flex-row-reverse")}
              >
                {isAi ? <Avatar ai size="sm" /> : <Avatar user={currentUser} size="sm" />}
                <div className={cn("max-w-[85%] space-y-2", !isAi && "flex flex-col items-end")}>
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      isAi
                        ? "rounded-tl-sm border bg-card shadow-card"
                        : "rounded-tr-sm bg-primary text-primary-foreground"
                    )}
                  >
                    {m.text}
                  </div>

                  {isAi && m.confidence === "high" && (
                    <p className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                      High confidence — general statistics, not course-specific
                    </p>
                  )}

                  {/* The core interaction */}
                  {isAi && m.confidence === "low" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Card className="border-primary/30 bg-accent/60 p-3.5">
                        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-accent-foreground">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                          {m.uncertaintyNote}
                        </p>
                        <Button size="sm" className="mt-2.5 gap-1.5" onClick={() => setEscalating(true)}>
                          <Users className="h-3.5 w-3.5" /> Get a human take
                        </Button>
                      </Card>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Composer */}
        <div className="mt-6 flex items-center gap-3">
          <Input placeholder="Ask about your assignment, argument, or analysis…" className="h-11 rounded-full" />
          <Button size="icon" className="h-11 w-11 shrink-0" aria-label="Send">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Orbiq verifies your understanding — it never produces your work.
        </p>
      </div>

      {/* Right rail */}
      <aside className="hidden space-y-5 lg:block">
        <Card className="p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <History className="h-3.5 w-3.5 text-primary" /> Recent sessions
          </div>
          <div className="space-y-1">
            {recentSessions.map((s) => (
              <div
                key={s.title}
                className={cn(
                  "-mx-2 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-secondary/60",
                  s.active && "bg-accent/70"
                )}
              >
                <p className="font-medium leading-snug">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.meta}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Community memory
          </div>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Coach already knows 1 resolved thread near this topic:
          </p>
          <Link
            href="/questions/anova-reporting"
            className="mt-2 block rounded-lg bg-secondary/60 p-2.5 text-[13px] font-medium leading-snug transition-colors hover:bg-secondary"
          >
            Non-significant interaction, crossing plot — what STA 220 expects
            <span className="mt-0.5 flex items-center gap-1 text-xs font-normal text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" /> Resolved · Maya L. · 23 upvotes
            </span>
          </Link>
        </Card>

        <Card className="p-4">
          <p className="text-sm font-semibold">Why escalate?</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            ChatGPT gives speed. Reddit gives people. Orbiq gives you the one thing
            neither can: whether the answer holds <em>for your course</em> — judged
            by someone who took it, and remembered for the next student.
          </p>
        </Card>
      </aside>

      {/* Escalation modal */}
      <AnimatePresence>
        {escalating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => !posting && setEscalating(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between border-b px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <h2 className="font-semibold">Get a human take</h2>
                  </div>
                  <button
                    onClick={() => setEscalating(false)}
                    className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4 px-5 py-4">
                  <p className="text-sm text-muted-foreground">
                    Your question, the AI's answer and the uncertainty point travel
                    together — repliers see full context. Most questions get a human
                    answer within a few hours.
                  </p>

                  <div className="rounded-xl border bg-secondary/40 p-3.5 text-sm">
                    <p className="font-semibold leading-snug">
                      Non-significant interaction but crossing profile plot — what
                      does STA 220 expect in the write-up?
                    </p>
                    <div className="mt-2.5 space-y-1.5 text-xs text-muted-foreground">
                      <p><span className="font-medium text-foreground">You asked:</span> report as 'no interaction', or mention the plot?</p>
                      <p><span className="font-medium text-foreground">AI answered:</span> conventions differ — it can't tell what your course rewards.</p>
                      <p className="flex items-start gap-1"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" /> Needs someone who took STA 220.</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuietAsk(!quietAsk)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all",
                      quietAsk ? "border-primary/50 bg-accent" : "hover:bg-secondary/50"
                    )}
                  >
                    <ShieldCheck className={cn("h-4 w-4", quietAsk ? "text-primary" : "text-muted-foreground")} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Post as Quiet Ask</p>
                      <p className="text-xs text-muted-foreground">
                        Shown as “Verified Student · Westbrook” — no name.
                      </p>
                    </div>
                    <div className={cn("h-5 w-9 rounded-full p-0.5 transition-colors", quietAsk ? "bg-primary" : "bg-secondary")}>
                      <div className={cn("h-4 w-4 rounded-full bg-white shadow transition-transform", quietAsk && "translate-x-4")} />
                    </div>
                  </button>
                </div>

                <div className="flex items-center justify-end gap-2 border-t bg-secondary/30 px-5 py-3.5">
                  <Button variant="ghost" onClick={() => setEscalating(false)} disabled={posting}>
                    Cancel
                  </Button>
                  <Button onClick={publish} disabled={posting} className="gap-1.5">
                    {posting ? "Posting…" : (<>Ask people who took it <ArrowRight className="h-4 w-4" /></>)}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
