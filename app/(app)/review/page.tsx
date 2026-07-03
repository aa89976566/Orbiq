"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  History,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Highlighter,
  Send,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import {
  users,
  documentParagraphs,
  docComments,
  versionHistory,
} from "@/lib/data";
import { cn } from "@/lib/utils";

type Tab = "comments" | "versions";

export default function ReviewPage() {
  const [activeAnchor, setActiveAnchor] = React.useState<string | null>("h2");
  const [tab, setTab] = React.useState<Tab>("comments");

  const highlightClass = (id?: string) => {
    if (!id) return "";
    const comment = docComments.find((c) => c.anchorId === id);
    const isAi = comment && users[comment.authorId].role === "ai";
    return cn(
      "cursor-pointer rounded-[3px] px-0.5 transition-colors",
      isAi
        ? "bg-violet-500/15 decoration-violet-500"
        : "bg-amber-400/25 decoration-amber-500",
      "underline decoration-2 underline-offset-[3px]",
      activeAnchor === id && (isAi ? "bg-violet-500/30" : "bg-amber-400/45")
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Link
          href="/assignments/marketing-report"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Marketing Report
        </Link>
        <Badge variant="outline">marketing-report-v3.docx</Badge>
        <Badge variant="peer">
          <CheckCircle2 className="h-3 w-3" /> Cheered by Prof. Lee
        </Badge>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Highlighter className="h-3.5 w-3.5" /> Highlight to comment
          </Button>
          <Button size="sm">Share</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Document */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-6 sm:p-10">
            <div className="mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                MKT 301 · Version 3 · Ming Zhao, Emily Carter, James Okafor
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight">
                Marketing Report — Gen Z Coffee Brands
              </h1>

              <div className="mt-8 space-y-6 font-serif text-[15px] leading-[1.85]">
                {documentParagraphs.map((p) => (
                  <div key={p.id}>
                    {p.heading && (
                      <h2 className="mb-3 font-sans text-lg font-semibold tracking-tight">
                        {p.heading}
                      </h2>
                    )}
                    <p>
                      {p.segments.map((s, i) =>
                        s.highlight ? (
                          <mark
                            key={i}
                            className={highlightClass(s.highlight)}
                            onClick={() => {
                              setTab("comments");
                              setActiveAnchor(s.highlight!);
                            }}
                          >
                            {s.text}
                          </mark>
                        ) : (
                          <React.Fragment key={i}>{s.text}</React.Fragment>
                        )
                      )}
                    </p>
                  </div>
                ))}
                <p className="text-muted-foreground">
                  The remainder of this section applies the same framework to
                  in-store discovery channels, before Section 4 translates the
                  three headline findings into media-mix recommendations…
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Right rail */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          {/* Tabs */}
          <div className="mb-4 flex rounded-full bg-secondary p-1">
            {(
              [
                { id: "comments", label: "Discussion", icon: MessageCircle },
                { id: "versions", label: "Versions", icon: History },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={cn(
                  "flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-sm font-medium transition-colors",
                  tab === id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "comments" ? (
              <motion.div
                key="comments"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {docComments.map((c) => {
                  const author = users[c.authorId];
                  const active = activeAnchor === c.anchorId;
                  return (
                    <Card
                      key={c.id}
                      onClick={() => setActiveAnchor(c.anchorId)}
                      className={cn(
                        "cursor-pointer p-4 transition-all",
                        active
                          ? "border-primary/50 shadow-card-hover ring-1 ring-primary/30"
                          : "hover:shadow-card-hover",
                        c.resolved && "opacity-60"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <Avatar user={author} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold">{author.name}</p>
                            {author.role === "teacher" &&
                              (author.identityMode === "handle" ? (
                                <Badge variant="teacher">Verified Teacher</Badge>
                              ) : (
                                <Badge variant="teacher">Teacher</Badge>
                              ))}
                            {author.role === "ai" && (
                              <Badge variant="ai">
                                <Sparkles className="h-3 w-3" /> AI
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{c.timeAgo}</p>
                        </div>
                        {c.resolved && (
                          <Badge variant="peer">
                            <CheckCircle2 className="h-3 w-3" /> Resolved
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed">{c.text}</p>

                      {c.replies?.map((r, i) => (
                        <div key={i} className="mt-3 flex gap-2.5 border-l-2 border-border pl-3">
                          <Avatar user={users[r.authorId]} size="xs" />
                          <div>
                            <p className="text-xs">
                              <span className="font-semibold">{users[r.authorId].name}</span>{" "}
                              <span className="text-muted-foreground">· {r.timeAgo}</span>
                            </p>
                            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                              {r.text}
                            </p>
                          </div>
                        </div>
                      ))}

                      {active && !c.resolved && (
                        <div className="mt-3 flex items-center gap-2">
                          <Input placeholder="Reply…" className="h-8 rounded-full text-xs" />
                          <Button size="icon" className="h-8 w-8 shrink-0" aria-label="Send">
                            <Send className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="versions"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {versionHistory.map((v) => (
                  <Card
                    key={v.version}
                    className={cn("flex items-center gap-3 p-4", v.current && "border-primary/50 ring-1 ring-primary/30")}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold">
                      {v.version}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{v.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {users[v.authorId].name} · {v.timeAgo}
                      </p>
                    </div>
                    {v.current ? (
                      <Badge variant="ai">Current</Badge>
                    ) : (
                      <Button variant="ghost" size="sm" className="text-xs">
                        Compare
                      </Button>
                    )}
                  </Card>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
