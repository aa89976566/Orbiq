"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
  Clock,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { exploreTopics } from "@/lib/data";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

type RoleId = "student" | "teacher" | "graduate";

const roles: {
  id: RoleId;
  label: string;
  detail: string;
  icon: React.ElementType;
}[] = [
  {
    id: "student",
    label: "Current student",
    detail: "I'm working on assignments now",
    icon: BookOpen,
  },
  {
    id: "teacher",
    label: "Teacher",
    detail: "I guide, comment and cheer students on",
    icon: GraduationCap,
  },
  {
    id: "graduate",
    label: "Graduate",
    detail: "I've graduated — here to mentor",
    icon: Briefcase,
  },
];

// Known university domains → instant verification (SheerID-style waterfall:
// authoritative domain match first, document review as fallback).
const knownDomains: Record<string, string> = {
  "westbrook.edu": "Westbrook University",
  "student.westbrook.edu": "Westbrook University",
  "staff.westbrook.edu": "Westbrook University",
  "ashford.edu": "Ashford Institute of Technology",
  "northgate.edu": "Northgate College",
};

const gradYears = ["2026", "2025", "2024", "2023", "2022", "Earlier"];
const studyYears = ["Year 1", "Year 2", "Year 3", "Year 4", "Master's", "PhD"];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState<RoleId | null>(null);
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [university, setUniversity] = React.useState("");
  const [degree, setDegree] = React.useState("");
  const [year, setYear] = React.useState<string | null>(null);
  const [company, setCompany] = React.useState("");
  const [mentorOptIn, setMentorOptIn] = React.useState(true);
  const [identityMode, setIdentityMode] = React.useState<"public" | "handle" | "private">("handle");
  const [handleName, setHandleName] = React.useState("");
  const [quietAsk, setQuietAsk] = React.useState(true);
  const [topics, setTopics] = React.useState<Set<string>>(new Set());

  // Waterfall step 1: authoritative domain match
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  const matchedUni = knownDomains[domain];
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  React.useEffect(() => {
    if (matchedUni) setUniversity(matchedUni);
  }, [matchedUni]);

  const steps = ["Role", "Account", "Profile", "Interests"];
  const totalSteps = steps.length;

  const canContinue =
    step === 0
      ? role !== null
      : step === 1
        ? emailValid && name.trim().length > 1
        : step === 2
          ? university.trim().length > 1 &&
            (role === "graduate" ? year !== null : true) &&
            (role === "teacher" && identityMode === "handle"
              ? handleName.trim().length > 1
              : true)
          : topics.size >= 1;

  const next = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      router.push(role === "teacher" ? "/teacher" : "/home");
    }
  };

  const toggleTopic = (t: string) =>
    setTopics((prev) => {
      const nextSet = new Set(prev);
      if (nextSet.has(t)) {
        nextSet.delete(t);
      } else {
        nextSet.add(t);
      }
      return nextSet;
    });

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted-foreground sm:block">
            Already on Orbiq?{" "}
            <Link href="/" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-10">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">
              Step {step + 1} of {totalSteps} · {steps[step]}
            </span>
            <span className="text-muted-foreground">~1 min</span>
          </div>
          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <div key={s} className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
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
            {/* ---------- STEP 1 · ROLE ---------- */}
            {step === 0 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Where are you in your academic journey?
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  One account for everyone — this just shapes what you see first.
                  You can change it anytime in Settings.
                </p>
                <div className="mt-6 space-y-3">
                  {roles.map((r) => {
                    const selected = role === r.id;
                    const Icon = r.icon;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        className={cn(
                          "flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all",
                          selected
                            ? "border-primary bg-accent shadow-sm ring-1 ring-primary/40"
                            : "hover:border-primary/40 hover:bg-secondary/50"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                            selected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{r.label}</p>
                          <p className="text-sm text-muted-foreground">{r.detail}</p>
                        </div>
                        <div
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                            selected ? "border-primary bg-primary text-primary-foreground" : "border-border"
                          )}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ---------- STEP 2 · ACCOUNT ---------- */}
            {step === 1 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {role === "teacher"
                    ? "Use your staff email if you have one — it verifies you instantly."
                    : role === "graduate"
                      ? "Any email works. We'll confirm your alumni status in the next step."
                      : "Use your university email if you have one — it verifies you instantly."}
                </p>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Full name</label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ming Zhao"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={role === "teacher" ? "you@staff.westbrook.edu" : "you@westbrook.edu"}
                        className="pl-10"
                      />
                    </div>
                    {/* Live domain verification feedback */}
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
                              <ShieldCheck className="h-4 w-4" />
                              {matchedUni} recognised — you'll be verified instantly
                            </p>
                          ) : (
                            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              Not a university domain — you can verify with a document later
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )}

            {/* ---------- STEP 3 · PROFILE (role-specific) ---------- */}
            {step === 2 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {role === "teacher"
                    ? "Your teaching profile"
                    : role === "graduate"
                      ? "Your alumni profile"
                      : "Your study profile"}
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Just the essentials — you can add the rest later.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">University</label>
                    <Input
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="e.g. Westbrook University"
                    />
                    {matchedUni && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified via your email domain
                      </p>
                    )}
                  </div>

                  {role === "student" && (
                    <>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">Degree programme</label>
                        <Input
                          value={degree}
                          onChange={(e) => setDegree(e.target.value)}
                          placeholder="e.g. BSc Marketing & Psychology"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">Year of study</label>
                        <div className="flex flex-wrap gap-2">
                          {studyYears.map((y) => (
                            <button
                              key={y}
                              type="button"
                              onClick={() => setYear(y)}
                              className={cn(
                                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                                year === y
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "hover:border-primary/40 hover:bg-secondary/60"
                              )}
                            >
                              {y}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quiet Ask — anonymity for vulnerability, never for judgment */}
                      <button
                        type="button"
                        onClick={() => setQuietAsk(!quietAsk)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                          quietAsk ? "border-primary/50 bg-accent" : "hover:bg-secondary/50"
                        )}
                      >
                        <div
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                            quietAsk
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border"
                          )}
                        >
                          {quietAsk && <Check className="h-3 w-3" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Enable Quiet Ask</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            Ask public questions without your name showing — you appear as
                            “Verified Student · Year 3 · your university”. You stay verified,
                            and teachers moderating a space can see who you are. Your
                            submissions and progress always use your real name.
                          </p>
                        </div>
                      </button>
                    </>
                  )}

                  {role === "teacher" && (
                    <>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">Department & title</label>
                        <Input
                          value={degree}
                          onChange={(e) => setDegree(e.target.value)}
                          placeholder="e.g. Senior Lecturer, Research Methods"
                        />
                      </div>
                      <div className="rounded-xl bg-amber-500/10 p-3.5 text-sm leading-relaxed text-amber-700 dark:text-amber-300">
                        <p className="flex items-center gap-1.5 font-semibold">
                          <ShieldCheck className="h-4 w-4" /> Teacher verification
                        </p>
                        <p className="mt-1 text-[13px]">
                          {matchedUni
                            ? "Your staff domain verifies you automatically — your Verified Teacher badge is active right away."
                            : "We'll confirm your status within 24h. You can browse and join discussions right away; your Verified Teacher badge arrives once confirmed."}
                        </p>
                      </div>

                      {/* Display identity — verified pseudonymity */}
                      <div>
                        <label className="mb-1 block text-sm font-medium">
                          How should students outside your courses see you?
                        </label>
                        <p className="mb-2.5 text-xs text-muted-foreground">
                          In your own courses you always appear with your real name.
                          This only affects second opinions and public discussions.
                        </p>
                        <div className="space-y-2">
                          {(
                            [
                              {
                                id: "public",
                                title: "Real name",
                                desc: "Build your public teaching reputation.",
                              },
                              {
                                id: "handle",
                                title: "Verified handle · recommended",
                                desc: "Speak freely in second opinions. Students see your credentials, not your name.",
                              },
                              {
                                id: "private",
                                title: "Private verified",
                                desc: "Minimal footprint. Some community features unavailable.",
                              },
                            ] as const
                          ).map((opt) => {
                            const selected = identityMode === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setIdentityMode(opt.id)}
                                className={cn(
                                  "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                                  selected
                                    ? "border-primary bg-accent ring-1 ring-primary/40"
                                    : "hover:border-primary/40 hover:bg-secondary/50"
                                )}
                              >
                                <div
                                  className={cn(
                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                                    selected
                                      ? "border-primary bg-primary text-primary-foreground"
                                      : "border-border"
                                  )}
                                >
                                  {selected && <Check className="h-3 w-3" />}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold">{opt.title}</p>
                                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <AnimatePresence>
                          {identityMode === "handle" && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3">
                                <Input
                                  value={handleName}
                                  onChange={(e) => setHandleName(e.target.value)}
                                  placeholder="@DrPaperCuts"
                                />
                                <p className="mt-1.5 text-xs text-muted-foreground">
                                  Pick something memorable — this is how students will
                                  recognise and re-request you. Shown as:{" "}
                                  <span className="font-medium text-foreground">
                                    {handleName || "@YourHandle"} · Verified Teacher ·{" "}
                                    {degree.trim() ? degree : "your field"}
                                  </span>
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          You can change this anytime. Trust follows verification, not
                          visibility — in your own courses you always appear as yourself.
                        </p>
                      </div>
                    </>
                  )}

                  {role === "graduate" && (
                    <>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">Graduation year</label>
                        <div className="flex flex-wrap gap-2">
                          {gradYears.map((y) => (
                            <button
                              key={y}
                              type="button"
                              onClick={() => setYear(y)}
                              className={cn(
                                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                                year === y
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "hover:border-primary/40 hover:bg-secondary/60"
                              )}
                            >
                              {y}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium">
                          What do you do now?{" "}
                          <span className="font-normal text-muted-foreground">(optional)</span>
                        </label>
                        <Input
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Brand Strategist at Halstead & Co"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setMentorOptIn(!mentorOptIn)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all",
                          mentorOptIn
                            ? "border-primary/50 bg-accent"
                            : "hover:bg-secondary/50"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                            mentorOptIn
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border"
                          )}
                        >
                          {mentorOptIn && <Check className="h-3 w-3" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Become an alumni mentor</p>
                          <p className="text-xs text-muted-foreground">
                            Students can ask you questions on assignments in your field.
                            You'll get an <Badge variant="alumni">Alumni</Badge> badge.
                          </p>
                        </div>
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ---------- STEP 4 · INTERESTS ---------- */}
            {step === 3 && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Follow at least one topic
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {role === "graduate"
                    ? "We'll show you student work you can mentor in these areas."
                    : role === "teacher"
                      ? "We'll surface student questions and drafts in these areas."
                      : "Your feed will start with real academic work in these areas."}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {exploreTopics.map((t) => {
                    const selected = topics.has(t.name);
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => toggleTopic(t.name)}
                        className={cn(
                          "relative rounded-2xl border p-4 text-left transition-all",
                          selected
                            ? "border-primary bg-accent shadow-sm ring-1 ring-primary/40"
                            : "hover:border-primary/40 hover:bg-secondary/50"
                        )}
                      >
                        {selected && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 20 }}
                            className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          >
                            <Check className="h-3 w-3" />
                          </motion.span>
                        )}
                        <div className={cn("mb-2.5 h-1.5 w-8 rounded-full bg-gradient-to-r", t.gradient)} />
                        <p className="text-sm font-semibold leading-tight">{t.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t.followers.toLocaleString()} followers
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer nav */}
        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep(step - 1)} className="gap-1.5">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          )}
          <Button
            onClick={next}
            disabled={!canContinue}
            size="lg"
            className="ml-auto gap-2 px-8"
          >
            {step === totalSteps - 1 ? (
              <>
                <Sparkles className="h-4 w-4" /> Enter Orbiq
              </>
            ) : (
              <>
                Continue <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          By continuing you agree to our academic integrity policy.
          AI on Orbiq supports teachers — it never replaces them.
        </p>
      </div>
    </div>
  );
}
