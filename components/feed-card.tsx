"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Sparkles,
  FileText,
  HelpCircle,
  Megaphone,
  Trophy,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { users, assignments, type FeedPost } from "@/lib/data";

const kindIcon = {
  milestone: Trophy,
  question: HelpCircle,
  "teacher-feedback": Megaphone,
  version: FileText,
  "ai-insight": Sparkles,
};

export function FeedCard({ post, index }: { post: FeedPost; index: number }) {
  const author = users[post.authorId];
  const assignment = assignments.find((a) => a.id === post.assignmentId)!;
  const [liked, setLiked] = React.useState(!!post.liked);
  const [saved, setSaved] = React.useState(!!post.saved);
  const likes = post.likes + (liked && !post.liked ? 1 : 0) - (!liked && post.liked ? 1 : 0);
  const KindIcon = kindIcon[post.kind];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="overflow-hidden transition-shadow hover:shadow-card-hover">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 pt-4">
          <Avatar user={author} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold">{author.name}</p>
              {author.role === "teacher" &&
                (author.identityMode === "handle" ? (
                  <Badge variant="teacher">
                    <ShieldCheck className="h-3 w-3" /> Verified Teacher
                  </Badge>
                ) : (
                  <Badge variant="teacher">Teacher</Badge>
                ))}
              {author.role === "student" && author.identityMode === "handle" && (
                <Badge variant="peer">
                  <ShieldCheck className="h-3 w-3" /> Verified Student
                </Badge>
              )}
              {author.role === "graduate" && <Badge variant="alumni">Alumni</Badge>}
              {author.role === "ai" && <Badge variant="ai">AI · supervised</Badge>}
              <span className="text-xs text-muted-foreground">· {post.timeAgo}</span>
            </div>
            <Link
              href={`/assignments/${assignment.id}`}
              className="truncate text-xs text-muted-foreground hover:text-primary"
            >
              {assignment.courseCode} · {assignment.title}
            </Link>
          </div>
          <KindIcon className="h-4 w-4 shrink-0 text-muted-foreground/60" />
        </div>

        {/* Body */}
        <div className="px-5 pt-3">
          <h3 className="text-[15px] font-semibold leading-snug text-balance">
            {post.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {post.body}
          </p>

          {post.progress !== undefined && (
            <div className="mt-4 rounded-xl bg-secondary/50 p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">Assignment progress</span>
                <span className="font-semibold text-primary">{post.progress}%</span>
              </div>
              <Progress value={post.progress} />
            </div>
          )}

          {post.badges && post.badges.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.badges.map((b) => (
                <Badge key={b.label} variant={b.tone}>
                  {b.tone === "ai" && <Sparkles className="h-3 w-3" />}
                  {b.label}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-1 border-t px-3 py-2">
          <button
            onClick={() => setLiked(!liked)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70",
              liked && "text-rose-500"
            )}
          >
            <motion.span
              key={String(liked)}
              initial={{ scale: liked ? 0.6 : 1 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
              className="inline-flex"
            >
              <Heart className={cn("h-[18px] w-[18px]", liked && "fill-current")} />
            </motion.span>
            {likes}
          </button>
          <Link
            href={`/assignments/${assignment.id}`}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
            {post.comments}
          </Link>
          <button className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70">
            <Share2 className="h-[18px] w-[18px]" />
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className={cn(
              "ml-auto rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary/70",
              saved && "text-primary"
            )}
            aria-label="Save"
          >
            <Bookmark className={cn("h-[18px] w-[18px]", saved && "fill-current")} />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
