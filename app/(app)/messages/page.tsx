"use client";

import { motion } from "framer-motion";
import { PenSquare, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { messages, users } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
          <p className="mt-1 text-sm text-muted-foreground">Direct conversations about your work</p>
        </div>
        <Button size="icon" aria-label="New message">
          <PenSquare className="h-4 w-4" />
        </Button>
      </motion.div>

      <div className="relative mt-4">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search conversations…" className="rounded-full pl-10" />
      </div>

      <Card className="mt-5 divide-y overflow-hidden">
        {messages.map((m, i) => {
          const u = users[m.userId];
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex w-full items-center gap-3.5 p-4 text-left transition-colors hover:bg-secondary/50"
            >
              <Avatar user={u} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className={cn("truncate text-sm", m.unread ? "font-semibold" : "font-medium")}>
                    {u.name}
                  </p>
                  {u.role === "teacher" &&
                    (u.identityMode === "handle" ? (
                      <Badge variant="teacher">Verified Teacher</Badge>
                    ) : (
                      <Badge variant="teacher">Teacher</Badge>
                    ))}
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">{m.timeAgo}</span>
                </div>
                <p
                  className={cn(
                    "mt-0.5 truncate text-sm",
                    m.unread ? "font-medium text-foreground" : "text-muted-foreground"
                  )}
                >
                  {m.preview}
                </p>
              </div>
              {m.unread && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />}
            </motion.button>
          );
        })}
      </Card>
    </div>
  );
}
