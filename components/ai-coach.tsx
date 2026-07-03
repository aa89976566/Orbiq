"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  Clock,
  BookMarked,
  AlertTriangle,
  ArrowRight,
  PenLine,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { aiCoach } from "@/lib/data";

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t px-4 py-3.5 first:border-t-0">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" />
        {title}
      </div>
      {children}
    </div>
  );
}

export function AiCoach() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="overflow-hidden">
        <div className="relative bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 px-4 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold">AI Coach</span>
            <Badge className="ml-auto bg-white/20 text-white">beta</Badge>
          </div>
          <p className="mt-1 text-xs text-white/85">
            Supports your teachers. Never replaces them.
          </p>
        </div>

        <Section icon={Target} title="Today's goal">
          <p className="text-sm font-medium">{aiCoach.todayGoal}</p>
        </Section>

        <Section icon={Clock} title="Time remaining">
          <p className="text-sm text-muted-foreground">{aiCoach.timeRemaining}</p>
        </Section>

        <Section icon={ArrowRight} title="Next step">
          <p className="text-sm leading-relaxed text-muted-foreground">{aiCoach.nextStep}</p>
          <Button size="sm" className="mt-2.5">
            Start writing session
          </Button>
        </Section>

        <Section icon={BookMarked} title="Suggested papers">
          <div className="space-y-2.5">
            {aiCoach.suggestedPapers.map((p) => (
              <div key={p.title} className="rounded-lg bg-secondary/60 p-2.5">
                <p className="text-[13px] font-medium leading-snug">{p.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{p.authors}</p>
                <p className="mt-1 text-[11px] text-primary">{p.relevance}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={AlertTriangle} title="Missing references">
          <ul className="space-y-1.5">
            {aiCoach.missingReferences.map((r) => (
              <li key={r} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            One-tap fixes — you're always in control
          </p>
        </Section>

        <Section icon={PenLine} title="Rewrite suggestion">
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {aiCoach.rewriteSuggestion}
          </p>
        </Section>

        <Section icon={Lightbulb} title="Research questions">
          <ul className="space-y-2">
            {aiCoach.researchQuestions.map((q) => (
              <li key={q} className="text-[13px] italic leading-relaxed text-muted-foreground">
                “{q}”
              </li>
            ))}
          </ul>
        </Section>
      </Card>
    </motion.div>
  );
}
