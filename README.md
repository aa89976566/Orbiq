# Orbiq — Academic Collaboration Network

> Help students, teachers and AI collaborate around assignments.

Not an LMS. Not a chatbot. Not a forum. Every post belongs to an assignment, research topic, course, question, or teacher feedback.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Screens

| Route | Screen |
|---|---|
| `/` | Login (Google / University Email / Guest) |
| `/signup` | Onboarding — role, verified email (domain waterfall), teacher identity tier / student Quiet Ask, interests |
| `/home` | Home feed — Instagram-style academic progress cards |
| `/assignments` | Assignment list |
| `/assignments/marketing-report` | Assignment community — progress, Today's Goal, discussion timeline, AI Coach |
| `/review` | Document review — split screen, Figma/Docs-style anchored comments, version history |
| `/profile` | Profile — sprint, weekly progress, achievements, teacher feedback |
| `/teacher` | Teacher dashboard — cohort stats, AI summaries, approve/mention actions |
| `/explore` | Topics & trending questions |
| `/messages`, `/notifications` | Messaging & activity |

## Stack

Next.js 15 · React 19 · TypeScript · TailwindCSS · shadcn/ui-style components · Framer Motion · next-themes (dark/light) · lucide-react.

All demo data lives in `lib/data.ts` (fake universities, teachers, students).

## Product principles

- Academic social media first: teachers react, cheer and reply like people, not like an approval authority. AI suggests one-tap fixes; people decide.
- No random content — everything is anchored to academic work.
- Instagram engagement · GitHub collaboration · Notion simplicity · Linear polish · Figma commenting.
- Teacher identity: verified login always, public display is the teacher's choice — see `TEACHER_IDENTITY.md`.
- Student identity: anonymity protects asking, never judging — Quiet Ask only, see `STUDENT_IDENTITY.md`.
