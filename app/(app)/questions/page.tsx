"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Sparkles, ShieldCheck, MessageCircle, Eye, CheckCircle2, HelpCircle, GitBranch } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { threads, users, type Resolution } from "@/lib/data";

const resolutionMeta: Record<Resolution, { label: string; icon: React.ElementType; variant: "peer" | "teacher" | "ai" }> = {
  resolved: { label: "Resolved", icon: CheckCircle2, variant: "peer" },
  "still-unclear": { label: "Still unclear", icon: HelpCircle, variant: "teacher" },
  "depends-on-module": { label: "Depends on module", icon: GitBranch, variant: "ai" },
};

export default function QuestionsPage() {
  const mine = threads.filter((t) => t.mine);
  const others = threads.filter((t) => !t.mine);

  const ThreadCard = ({ t, i }: { t: (typeof threads)[number]; i: number }) => {
    const meta = resolutionMeta[t.resolution];
    const MetaIcon = meta.icon;
    const asker = users[t.askerId];
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href={`/questions/${t.id}`}>
          <Card className="p-5 transition-all hover:shadow-card-hover">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge variant={meta.variant}>
                <MetaIcon className="h-3 w-3" /> {meta.label}
              </Badge>
              <span className="font-medium text-primary">{t.subject}</span>
              {t.quietAsk && (
                <span className="flex items-center gap-1 text-muted-foreground">
                  <ShieldCheck className="h-3 w-3" /> Quiet Ask
                </span>
              )}
              <span className="ml-auto text-muted-foreground">{t.timeAgo} ago</span>
            </div>

            <h2 className="mt-2 font-semibold leading-snug text-balance">{t.title}</h2>

            {/* Provenance — every thread starts where AI stopped being sure */}
            <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
              AI wasn't sure: “{t.context.uncertainty}”
            </p>

            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              <span>{asker.name}</span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3.5 w-3.5" /> {t.replies.length} answers
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" /> {t.views}
              </span>
              {t.newAnswers ? (
                <Badge variant="ai" className="ml-auto">{t.newAnswers} new answers</Badge>
              ) : null}
            </div>
          </Card>
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight">Questions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every thread starts where AI stopped being sure. No blank posts — that's the point.
        </p>
        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search resolved uncertainties — someone probably hit this before…" className="h-11 rounded-full pl-10" />
        </div>
      </motion.div>

      {mine.length > 0 && (
        <div className="mt-7">
          <h2 className="mb-3 text-sm font-semibold">Your questions</h2>
          <div className="space-y-3">
            {mine.map((t, i) => <ThreadCard key={t.id} t={t} i={i} />)}
          </div>
        </div>
      )}

      <div className="mt-7">
        <h2 className="mb-3 text-sm font-semibold">In your subjects</h2>
        <div className="space-y-3">
          {others.map((t, i) => <ThreadCard key={t.id} t={t} i={i + mine.length} />)}
        </div>
      </div>
    </div>
  );
}
