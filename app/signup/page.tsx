"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  ShieldCheck,
  Clock,
  Sparkles,
  BookOpen,
  HandHelping,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { subjects } from "@/lib/data";
import { cn } from "@/lib/utils";

const knownDomains: Record<string, string> = {
  "westbrook.edu": "Westbrook University",
  "student.westbrook.edu": "Westbrook University",
  "ashford.edu": "Ashford Institute of Technology",
  "northgate.edu": "Northgate College",
};

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState<"student" | "helper">("student");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [picked, setPicked] = React.useState<Set<string>>(new Set());
  const [quietAsk, setQuietAsk] = React.useState(true);

  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  const matchedUni = knownDomains[domain];
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const canContinue =
    step === 0 ? emailValid && name.trim().length > 1 : picked.size >= 1;

  const toggleSubject = (s: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(s)) {
        next.delete(s);
      } else {
        next.add(s);
      }
      return next;
    });

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <header className="flex items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/"><Logo /></Link>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted-foreground sm:block">
            Already on Orbiq?{" "}
            <Link href="/" className="font-medium text-primary hover:underline">Sign in</Link>
          </p>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-10">
        {/* Progress: 2 steps, ~40 seconds */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">
              Step {step + 1} of 2 · {step === 0 ? "Account" : "Your subjects"}
            </span>
            <span className="text-muted-foreground">~40 sec</span>
          </div>
          <div className="flex gap-1.5">
            {[0, 1].map((i) => (
              <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={false}
                  animate={{ width: i <= step ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {step === 0 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  University email verifies you instantly. Everything on Orbiq is
                  verified underneath — even anonymous questions.
                </p>

                {/* One segmentation question only */}
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "student", label: "I'm studying now", desc: "Ask & verify with AI", icon: BookOpen },
                      { id: "helper", label: "I'm here to answer", desc: "Senior · graduate · tutor", icon: HandHelping },
                    ] as const
                  ).map((r) => {
                    const selected = role === r.id;
                    const Icon = r.icon;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        className={cn(
                          "relative rounded-xl border p-3.5 text-left transition-all",
                          selected
                            ? "border-primary bg-accent shadow-sm ring-1 ring-primary/40"
                            : "hover:border-primary/40 hover:bg-secondary/50"
                        )}
                      >
                        {selected && (
                          <span className="absolute right-2.5 top-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        )}
                        <Icon className={cn("h-4 w-4", selected ? "text-primary" : "text-muted-foreground")} />
                        <p className="mt-2 text-sm font-semibold">{r.label}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{r.desc}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Full name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ming Zhao" autoFocus />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">University email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@westbrook.edu"
                        className="pl-10"
                      />
                    </div>
                    <AnimatePresence>
                      {emailValid && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          {matchedUni ? (
                            <p className="mt-2 flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                              <ShieldCheck className="h-4 w-4" /> {matchedUni} recognised — verified instantly
                            </p>
                          ) : (
                            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" /> Not a university domain — you can verify with a document later
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {role === "helper" ? "Where can you help?" : "What are you working on?"}
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {role === "helper"
                    ? "You'll see escalated questions from these subjects — with full AI context attached."
                    : "When AI isn't sure, your questions go to people from these subjects."}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {subjects.map((s) => {
                    const selected = picked.has(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSubject(s)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "hover:border-primary/40 hover:bg-secondary/60"
                        )}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>

                {role === "student" && (
                  <button
                    type="button"
                    onClick={() => setQuietAsk(!quietAsk)}
                    className={cn(
                      "mt-6 flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                      quietAsk ? "border-primary/50 bg-accent" : "hover:bg-secondary/50"
                    )}
                  >
                    <div
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                        quietAsk ? "border-primary bg-primary text-primary-foreground" : "border-border"
                      )}
                    >
                      {quietAsk && <Check className="h-3 w-3" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Ask without your name (Quiet Ask)</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        Questions show as “Verified Student · your university”. You stay
                        verified underneath — moderators can see who you are.
                      </p>
                    </div>
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep(0)} className="gap-1.5">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          )}
          <Button
            onClick={() => (step === 0 ? setStep(1) : router.push("/workspace"))}
            disabled={!canContinue}
            size="lg"
            className="ml-auto gap-2 px-8"
          >
            {step === 1 ? (
              <><Sparkles className="h-4 w-4" /> Start with AI</>
            ) : (
              <>Continue <ArrowRight className="h-4 w-4" /></>
            )}
          </Button>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          Orbiq verifies your understanding — it never produces your work.
        </p>
      </div>
    </div>
  );
}
