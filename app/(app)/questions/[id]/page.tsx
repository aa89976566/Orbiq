"use client";

import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  ArrowBigUp,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { threads, users, roleBadge, currentUser, type Resolution } from "@/lib/data";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

const resolutionOptions: { id: Resolution; label: string }[] = [
  { id: "resolved", label: "✓ Resolved" },
  { id: "still-unclear", label: "Still unclear" },
  { id: "depends-on-module", label: "Depends on module" },
];

export default function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const thread = threads.find((t) => t.id === id);
  if (!thread) notFound();

  const [helpfulId, setHelpfulId] = React.useState<string | null>(
    thread.replies.find((r) => r.helpful)?.id ?? null
  );
  const [voted, setVoted] = React.useState<Set<string>>(new Set());
  const [resolution, setResolution] = React.useState<Resolution>(thread.resolution);

  const asker = users[thread.askerId];

  React.useEffect(() => {
    track("thread_viewed", { threadId: id });
  }, [id]);

  const toggleVote = (rid: string) =>
    setVoted((prev) => {
      const next = new Set(prev);
      if (next.has(rid)) {
        next.delete(rid);
      } else {
        next.add(rid);
        track("answer_upvoted");
      }
      return next;
    });

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8">
      <Link
        href="/questions"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Questions
      </Link>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="p-6">
          <p className="text-xs text-muted-foreground">
            Escalated from an AI session · {thread.subject}
          </p>

          <h1 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-balance">
            {thread.title}
          </h1>

          <div className="mt-3 flex items-center gap-2.5">
            <Avatar user={asker} size="sm" />
            <div className="text-xs">
              <span className="font-medium">{asker.name}</span>
              {thread.quietAsk && (
                <span className="ml-2 text-muted-foreground">· Quiet Ask</span>
              )}
              <span className="ml-2 text-muted-foreground">{thread.timeAgo} ago</span>
            </div>
          </div>

          {/* Context packet */}
          <div className="mt-4 space-y-2 rounded-xl border bg-secondary/40 p-4 text-sm">
            <p>
              <span className="font-semibold">They asked:</span>{" "}
              <span className="text-muted-foreground">{thread.context.userQuestion}</span>
            </p>
            <p>
              <span className="font-semibold">AI answered:</span>{" "}
              <span className="text-muted-foreground">{thread.context.aiAnswer}</span>
            </p>
            <p className="flex items-start gap-1.5 rounded-lg bg-primary/[0.06] p-2.5 text-[13px] font-medium">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              {thread.context.uncertainty}
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Asker's verdict */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Asker's verdict:
        </span>
        {resolutionOptions.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              track("verdict_set", { resolution: o.id });
              setResolution(o.id);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              resolution === o.id
                ? o.id === "resolved"
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "border-primary bg-accent text-accent-foreground"
                : "text-muted-foreground hover:border-primary/40 hover:bg-secondary/60"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      {/* Answers */}
      <div className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">{thread.replies.length} human answers</h2>
        <div className="space-y-3">
          {thread.replies.map((r, i) => {
            const author = users[r.authorId];
            const isHelpful = helpfulId === r.id;
            const hasVoted = voted.has(r.id);
            const badge = roleBadge[author.role];
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                <Card
                  className={cn(
                    "p-4 transition-all sm:p-5",
                    isHelpful && "border-emerald-500/50 ring-1 ring-emerald-500/30"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar user={author} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold">{author.name}</p>
                        {badge && (
                          <Badge variant={author.role === "alumni" ? "alumni" : "peer"}>{badge}</Badge>
                        )}
                        <span className="text-xs text-muted-foreground">{r.timeAgo} ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {author.meta}
                        {author.acceptedAnswers ? ` · ✓ ${author.acceptedAnswers} accepted` : ""}
                      </p>
                    </div>
                    {isHelpful && (
                      <Badge variant="peer">
                        <CheckCircle2 className="h-3 w-3" /> Most helpful
                      </Badge>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed">{r.text}</p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => toggleVote(r.id)}
                      className={cn(
                        "flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70",
                        hasVoted && "text-primary"
                      )}
                    >
                      <ArrowBigUp className={cn("h-4 w-4", hasVoted && "fill-current")} />
                      {r.votes + (hasVoted ? 1 : 0)}
                    </button>
                    <Button
                      variant={isHelpful ? "secondary" : "ghost"}
                      size="sm"
                      className="ml-auto h-8 gap-1 text-xs"
                      onClick={() => {
                        if (!isHelpful) {
                          track("helpful_marked", { threadId: id, replyId: r.id });
                        }
                        setHelpfulId(isHelpful ? null : r.id);
                      }}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isHelpful ? "Marked most helpful" : "Mark most helpful"}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <Avatar user={currentUser} size="sm" />
          <Input placeholder="Took this course? Say what actually worked." className="rounded-full" />
          <Button size="icon" className="shrink-0" aria-label="Send">
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {/* Memory flywheel */}
        {helpfulId && (
          <Card className="mt-5 border-primary/30 bg-accent/60 p-4">
            <p className="flex items-start gap-2 text-[13px] leading-relaxed text-accent-foreground">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">This resolution now feeds Orbiq Coach.</span>{" "}
                The next student who hits this exact uncertainty gets the accepted
                answer as context — instantly, with credit to the answerer.
              </span>
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
