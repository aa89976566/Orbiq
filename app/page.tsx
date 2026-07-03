"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  UserRound,
  ArrowRight,
  Heart,
  MessageCircle,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { users } from "@/lib/data";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.49 12c0-.73.13-1.44.35-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function LoginPage() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden lg:flex-row">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      {/* Left: brand + product proof */}
      <div className="hidden flex-1 flex-col justify-between border-r bg-secondary/30 p-10 lg:flex xl:p-14">
        <Logo />
        <div className="max-w-md">
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-balance"
          >
            Where university work{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
              actually happens.
            </span>
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-muted-foreground"
          >
            Students, teachers and AI — collaborating around every assignment.
            Not another LMS. Not another chatbot. A network built for real academic work.
          </motion.p>

          {/* Floating demo card */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <Card className="p-4 shadow-card-hover">
              <div className="flex items-center gap-3">
                <Avatar user={users.emily} size="sm" />
                <div>
                  <p className="text-sm font-semibold">Emily Carter</p>
                  <p className="text-xs text-muted-foreground">Finished Literature Review · 2h</p>
                </div>
                <Badge variant="peer" className="ml-auto">Milestone</Badge>
              </div>
              <div className="mt-3">
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold text-primary">72%</span>
                </div>
                <Progress value={72} />
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> 24</span>
                <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> 8</span>
                <span className="ml-auto flex items-center gap-1 text-primary"><Sparkles className="h-3.5 w-3.5" /> AI found 3 references</span>
              </div>
            </Card>
          </motion.div>
        </div>
        <p className="text-xs text-muted-foreground">
          Trusted at Westbrook University · Ashford Institute · Northgate College
        </p>
      </div>

      {/* Right: auth */}
      <div className="flex flex-1 flex-col p-6 lg:p-10">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden"><Logo /></div>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm"
          >
            <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Your assignments, your people, your progress — one place.
            </p>

            <div className="mt-8 space-y-3">
              <Link href="/home" className="block">
                <Button variant="outline" size="lg" className="w-full justify-start gap-3 rounded-xl">
                  <GoogleIcon />
                  Continue with Google
                  <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/home" className="block">
                <Button variant="outline" size="lg" className="w-full justify-start gap-3 rounded-xl">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  Continue with University Email
                  <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </Button>
              </Link>

              <div className="flex items-center gap-3 py-2">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">or</span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <Link href="/home" className="block">
                <Button size="lg" className="w-full justify-start gap-3 rounded-xl">
                  <UserRound className="h-4 w-4" />
                  Continue as Guest
                  <ArrowRight className="ml-auto h-4 w-4 opacity-70" />
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              New to Orbiq?{" "}
              <Link href="/signup" className="font-semibold text-primary hover:underline">
                Create an account
              </Link>
            </p>

            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              By continuing you agree to our academic integrity policy.
              <br />
              AI on Orbiq supports teachers — it never replaces them.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
