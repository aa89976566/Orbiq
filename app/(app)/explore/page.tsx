"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, Plus, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { exploreTopics, users } from "@/lib/data";
import { cn } from "@/lib/utils";

const trendingQuestions = [
  {
    authorId: "quietstudent",
    q: "Honest question I've been afraid to ask: what does a p-value actually *mean*?",
    topic: "Quantitative Methods",
    answers: 19,
    hot: true,
  },
  {
    authorId: "james",
    q: "When is a non-significant interaction still worth reporting?",
    topic: "Quantitative Methods",
    answers: 14,
    hot: true,
  },
  {
    authorId: "maya",
    q: "How do you cite an AI-assisted literature search in APA 7?",
    topic: "Academic Writing",
    answers: 22,
    hot: true,
  },
  {
    authorId: "emily",
    q: "Best practice for reconciling contradictory findings in a lit review?",
    topic: "Research Methods",
    answers: 9,
    hot: false,
  },
];

export default function ExplorePage() {
  const [followed, setFollowed] = React.useState<Set<string>>(new Set(["Consumer Psychology"]));

  const toggle = (name: string) =>
    setFollowed((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight">Explore</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Follow research topics and courses. No random content — only academic work.
        </p>
        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search topics, courses, questions…" className="h-11 rounded-full pl-10" />
        </div>
      </motion.div>

      {/* Topics */}
      <div className="mt-8">
        <h2 className="mb-3 text-sm font-semibold">Research topics</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exploreTopics.map((t, i) => {
            const isFollowed = followed.has(t.name);
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-4 transition-shadow hover:shadow-card-hover">
                  <div className={cn("mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r", t.gradient)} />
                  <p className="font-semibold">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t.followers.toLocaleString()} followers · {t.posts} updates
                  </p>
                  <Button
                    size="sm"
                    variant={isFollowed ? "secondary" : "outline"}
                    className="mt-3 h-8 w-full gap-1.5 text-xs"
                    onClick={() => toggle(t.name)}
                  >
                    {isFollowed ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Following
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" /> Follow topic
                      </>
                    )}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Trending questions */}
      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">Trending questions this week</h2>
        </div>
        <div className="space-y-3">
          {trendingQuestions.map((q, i) => (
            <motion.div
              key={q.q}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
            >
              <Card className="flex items-center gap-4 p-4 transition-shadow hover:shadow-card-hover">
                <Avatar user={users[q.authorId]} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">{q.q}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {users[q.authorId].name} · {q.topic} · {q.answers} answers
                  </p>
                </div>
                {q.hot && <Badge variant="danger">🔥 Hot</Badge>}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
