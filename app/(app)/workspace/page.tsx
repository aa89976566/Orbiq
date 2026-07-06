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
import { aiSession, recentSessions, currentUser, type AiMessage } from "@/lib/data";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/** Demo brain: always answers, and is honest about the course-specific gap.
 *  Swap this one function for a real LLM call later — nothing else changes. */
function draftReply(question: string): AiMessage {
  const q = question.trim().replace(/\s+/g, " ");
  const short = q.length > 90 ? q.slice(0, 90) + "…" : q;
  return {
    id: `m-${Date.now()}`,
    role: "ai",
    confidence: "low",
    text: `Here's my honest read on “${short}”: I can give you the general-principles answer with confidence — but the part that actually decides your mark is how your specific module expects this handled, and that convention varies by instructor. I can draft the safe version; I can't guarantee it's the version your course rewards.`,
    uncertaintyNote:
      "This depends on your module's conventions — someone who took your course will know.",
  };
}

export default function WorkspacePage() {
  const router = useRouter();
  const [escalating, setEscalating] = React.useState(false);
  const [quietAsk, setQuietAsk] = React.useState(true);
  const [posting, setPosting] = React.useState(false);
  const [messages, setMessages] = React.useState<AiMessage[]>(aiSession);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const [tier, setTier] = React.useState<"free" | "priority">("free");
  const [asked, setAsked] = React.useState<string | null>(null);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    track("session_started");
    if (aiSession.some((m) => m.confidence === "low")) {
      track("low_confidence_shown");
    }
  }, []);

  React.useEffect(() => {
    if (messages.length > aiSession.length || thinking) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages.length, thinking]);

  const send = () => {
    const q = input.trim();
    if (!q || thinking) return;
    track("user_message_sent");
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: q }]);
    setAsked(q);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, draftReply(q)]);
      setThinking(false);
      track("low_confidence_shown");
    }, 1100);
  };

  const publish = () => {
    track("thread_posted", { quietAsk, tier });
    setPosting(true);
    setTimeout(() => router.push("/questions/anova-reporting"), 700);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[1fr_300px] lg:px-8">
      <div className="min-w-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Good morning, Ming</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Work with AI. When it isn't sure about <em>your course</em>, escalate to someone who took it.
          </p>
        </motion.div>

        {/* Chat */}
        <div className="space-y-4">
          {messages.map((m, i) => {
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

                  {/* The core interaction */}
                  {isAi && m.confidence === "low" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Card className="border-primary/50 bg-primary/[0.04] p-4">
                        <p className="flex items-start gap-2 text-sm font-medium leading-relaxed">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          {m.uncertaintyNote}
                        </p>
                        <Button
                          className="mt-3 gap-1.5"
                          onClick={() => {
                            track("escalate_clicked");
                            setEscalating(true);
                          }}
                        >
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

        {/* Thinking indicator */}
        {thinking && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex gap-3"
          >
            <Avatar ai size="sm" />
            <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border bg-card px-4 py-3 shadow-card">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
            </div>
          </motion.div>
        )}
        <div ref={endRef} />

        {/* Composer — live: type anything, it answers */}
        <div className="mt-6 flex items-center gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about your assignment, argument, or analysis…"
            className="h-11 rounded-full"
          />
          <Button
            size="icon"
            className="h-11 w-11 shrink-0"
            aria-label="Send"
            onClick={send}
            disabled={!input.trim() || thinking}
          >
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
                    together — repliers see full context.
                  </p>

                  <div className="rounded-xl border bg-secondary/40 p-3.5 text-sm">
                    <p className="font-semibold leading-snug">
                      {asked ??
                        "Non-significant interaction but crossing profile plot — what does STA 220 expect in the write-up?"}
                    </p>
                    <div className="mt-2.5 space-y-1.5 text-xs text-muted-foreground">
                      <p><span className="font-medium text-foreground">AI answered:</span> the general principles — but not what your module rewards.</p>
                      <p className="flex items-start gap-1"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> Needs someone who took your course.</p>
                    </div>
                  </div>

                  {/* Speed tiers — the business model in two cards */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTier("free")}
                      className={cn(
                        "rounded-xl border p-3 text-left transition-all",
                        tier === "free"
                          ? "border-primary bg-accent ring-1 ring-primary/40"
                          : "hover:border-primary/40 hover:bg-secondary/50"
                      )}
                    >
                      <p className="text-sm font-semibold">Community</p>
                      <p className="text-xs text-muted-foreground">Usually within a few hours</p>
                      <p className="mt-1.5 text-sm font-bold">Free</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        track("priority_selected");
                        setTier("priority");
                      }}
                      className={cn(
                        "relative rounded-xl border p-3 text-left transition-all",
                        tier === "priority"
                          ? "border-primary bg-accent ring-1 ring-primary/40"
                          : "hover:border-primary/40 hover:bg-secondary/50"
                      )}
                    >
                      <Badge variant="ai" className="absolute -top-2 right-2">⚡ Fastest</Badge>
                      <p className="text-sm font-semibold">Priority</p>
                      <p className="text-xs text-muted-foreground">
                        Under 1 hour, by someone who took it. Money back if not.
                      </p>
                      <p className="mt-1.5 text-sm font-bold">£3</p>
                    </button>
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
                    {posting
                      ? "Posting…"
                      : tier === "priority"
                        ? (<>Get priority answer · £3 <ArrowRight className="h-4 w-4" /></>)
                        : (<>Ask people who took it <ArrowRight className="h-4 w-4" /></>)}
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
