# Orbiq — AI-native Academic Problem Solving Network

> **For students who use AI to study but don't fully trust it, Orbiq turns uncertain answers into human-backed academic discussion.**

One loop, nothing else:

**AI Workspace → low confidence detected → one-tap escalation (context travels with it) → answered by people who took the course → asker marks most helpful + verdict → resolution feeds back into AI memory.**

## Run

```bash
npm install && npm run dev
```

## Pages (6 total — deliberately)

| Route | Role in the loop |
|---|---|
| `/` | Login — sells the loop in three beats |
| `/signup` | 2 steps, ~40s: account (domain-verified) → subjects + Quiet Ask |
| `/workspace` | THE core. AI chat, confidence labels, "Get a human take" escalation |
| `/questions` | Home. Your threads + your subjects. Every thread starts where AI stopped being sure |
| `/questions/[id]` | Context packet · credibility-ranked answers · asker's verdict · memory flywheel |
| `/profile` | Verified status, loop stats, Quiet Ask default |

## What was deliberately cut

Assignments module, document review, teacher dashboard, feed, explore, messages, notifications, tutor marketplace, payments. Phase 1 has no teachers — answerers are seniors, graduates and peers.

## The four mechanisms (why this isn't Reddit + ChatGPT)

1. **Uncertainty-to-human escalation** — no blank posts; questions can only be born from an AI session's uncertain moment.
2. **Context packet** — every thread carries the original question, the AI answer, and why it wasn't enough.
3. **Verified second opinion** — answerers carry "Took this course" / "Alumni" labels and accepted-answer counts.
4. **Reusable academic memory** — resolved threads feed Orbiq Coach; the flywheel is visible in-product.

Strategy docs live in `docs/`: `RISK_PLAYBOOK.md` (5 risks with kill signals), `TEACHER_IDENTITY.md` and `STUDENT_IDENTITY.md` (identity policies for later phases).
