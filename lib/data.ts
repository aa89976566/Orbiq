/* Orbiq — AI-native academic problem solving network.
 * One loop: AI workspace → uncertainty detected → escalate with context →
 * human judgment → resolution feeds back into AI memory.
 * Everything in this file serves that loop. Nothing else exists.
 */

export interface User {
  id: string;
  name: string;
  role: "student" | "senior" | "alumni";
  meta: string; // course/cohort context shown under the name
  gradient: string;
  initials: string;
  acceptedAnswers?: number;
}

export const users: Record<string, User> = {
  ming: {
    id: "ming",
    name: "Ming Zhao",
    role: "student",
    meta: "BSc Marketing & Psychology · Year 3 · Westbrook",
    gradient: "from-violet-500 to-indigo-400",
    initials: "MZ",
  },
  quiet: {
    id: "quiet",
    name: "Verified Student",
    role: "student",
    meta: "Year 3 · Westbrook · identity hidden by choice",
    gradient: "from-zinc-400 to-slate-300",
    initials: "?",
  },
  maya: {
    id: "maya",
    name: "Maya Lindqvist",
    role: "senior",
    meta: "Took STA 220 in 2025 · MSc Data Science",
    gradient: "from-emerald-400 to-teal-300",
    initials: "ML",
    acceptedAnswers: 12,
  },
  aisha: {
    id: "aisha",
    name: "Aisha Nwosu",
    role: "alumni",
    meta: "Class of '23 · Brand Strategist at Halstead & Co",
    gradient: "from-teal-500 to-emerald-400",
    initials: "AN",
    acceptedAnswers: 28,
  },
  james: {
    id: "james",
    name: "James Okafor",
    role: "student",
    meta: "BSc Psychology · Year 3 · Westbrook",
    gradient: "from-sky-400 to-cyan-300",
    initials: "JO",
    acceptedAnswers: 3,
  },
};

export const currentUser = users.ming;

export const roleBadge: Record<User["role"], string | null> = {
  student: null,
  senior: "Took this course",
  alumni: "Alumni",
};

/* ---------------- AI Workspace ---------------- */

export interface AiMessage {
  id: string;
  role: "user" | "ai";
  text: string;
  confidence?: "high" | "low";
  uncertaintyNote?: string;
}

export const aiSession: AiMessage[] = [
  {
    id: "m1",
    role: "user",
    text: "My two-way ANOVA interaction came out F(2, 87) = 1.42, p = .247, but the profile plot clearly shows crossing lines. Is my interpretation wrong, or is this a power problem?",
  },
  {
    id: "m2",
    role: "ai",
    confidence: "high",
    text: "Crossing lines suggest an interaction pattern in your sample; the test tells you whether that pattern is distinguishable from noise. With ~15 per cell, your power to detect a small-to-medium interaction is roughly 30–40% — a visually crossing, statistically non-significant interaction is entirely consistent.",
  },
  {
    id: "m3",
    role: "user",
    text: "So in my lab write-up, do I report it as 'no interaction', or mention the plot?",
  },
  {
    id: "m4",
    role: "ai",
    confidence: "low",
    text: "Honest answer: conventions differ. The conservative APA framing reports the non-significant test and ignores the plot. Some methods instructors instead expect the observed pattern noted as a power limitation. I can't tell you which one your course rewards.",
    uncertaintyNote:
      "This depends on what STA 220 specifically expects — someone who took this course will know.",
  },
];

export const recentSessions = [
  { title: "Interpreting interaction effects", meta: "Quantitative Methods · today", active: true },
  { title: "Is my survey sampling argument sound?", meta: "Consumer Behaviour · yesterday" },
  { title: "Citing an AI-assisted literature search (APA 7)", meta: "Academic Writing · 3d ago" },
];

/* ---------------- Question threads ---------------- */

export type Resolution = "resolved" | "still-unclear" | "depends-on-module";

export interface ThreadReply {
  id: string;
  authorId: string;
  timeAgo: string;
  text: string;
  votes: number;
  helpful?: boolean;
}

export interface QuestionThread {
  id: string;
  title: string;
  askerId: string;
  quietAsk: boolean;
  subject: string;
  timeAgo: string;
  views: number;
  resolution: Resolution;
  mine?: boolean;
  newAnswers?: number;
  context: {
    userQuestion: string;
    aiAnswer: string;
    uncertainty: string;
  };
  replies: ThreadReply[];
}

export const threads: QuestionThread[] = [
  {
    id: "anova-reporting",
    title: "Non-significant interaction but crossing profile plot — what does STA 220 expect in the write-up?",
    askerId: "quiet",
    quietAsk: true,
    subject: "Quantitative Methods",
    timeAgo: "3h",
    views: 214,
    resolution: "resolved",
    mine: true,
    newAnswers: 2,
    context: {
      userQuestion: "Do I report it as 'no interaction', or mention the plot?",
      aiAnswer:
        "Conventions differ — conservative APA framing vs. noting the pattern as a power limitation. I can't tell you which one your course rewards.",
      uncertainty:
        "This depends on what STA 220 specifically expects — someone who took this course will know.",
    },
    replies: [
      {
        id: "r1",
        authorId: "maya",
        timeAgo: "2h",
        text: "Took STA 220 with Dr. Ruiz last year. He explicitly wants the pattern acknowledged: report F and p exactly, then one sentence — 'the observed crossover was not statistically reliable, possibly reflecting limited power (n=15/cell)'. He docked marks for pretending the plot didn't exist.",
        votes: 23,
        helpful: true,
      },
      {
        id: "r2",
        authorId: "aisha",
        timeAgo: "1h",
        text: "Same framing is standard in industry research reports, for what it's worth. One caution: never write 'trending toward significance' — nobody rewards that.",
        votes: 11,
      },
      {
        id: "r3",
        authorId: "james",
        timeAgo: "40m",
        text: "This thread just saved my write-up too — I had identical output and was about to delete the plot. 🙏",
        votes: 6,
      },
    ],
  },
  {
    id: "ai-citation",
    title: "Do I have to disclose that AI helped me find sources, and how do I cite that in APA 7?",
    askerId: "james",
    quietAsk: false,
    subject: "Academic Writing",
    timeAgo: "8h",
    views: 156,
    resolution: "depends-on-module",
    context: {
      userQuestion: "I used AI to find and summarise 6 of my 20 sources. Do I disclose this?",
      aiAnswer:
        "APA 7 has guidance for citing AI-generated text, but disclosure requirements for AI-assisted *search* are set by each institution — policies vary widely.",
      uncertainty: "Institutional policy question — the honest answer differs by university and even by module.",
    },
    replies: [
      {
        id: "r1",
        authorId: "aisha",
        timeAgo: "6h",
        text: "Westbrook's 2025 policy: AI-assisted search doesn't need in-text citation, but goes in your methodology/acknowledgment if the module handbook says 'declare AI use'. Check the handbook first — two of my mentees lost marks assuming one rule covered all modules.",
        votes: 18,
        helpful: true,
      },
      {
        id: "r2",
        authorId: "maya",
        timeAgo: "4h",
        text: "Confirming it's module-level: my research methods module required a one-line declaration, my stats module didn't care. 'Depends on module' is genuinely the right verdict here.",
        votes: 9,
      },
    ],
  },
  {
    id: "essay-interpretation",
    title: "'Critically evaluate' vs 'discuss' — is my essay plan answering the actual question?",
    askerId: "quiet",
    quietAsk: true,
    subject: "Consumer Behaviour",
    timeAgo: "1h",
    views: 42,
    resolution: "still-unclear",
    context: {
      userQuestion:
        "The prompt says 'critically evaluate the role of social identity in brand loyalty'. My plan compares three theories — is that evaluating or just discussing?",
      aiAnswer:
        "Comparison alone is usually 'discussion'. 'Critically evaluate' typically demands judging the theories' evidence quality and limitations. But what earns first-class marks depends on the marker's rubric.",
      uncertainty: "Rubric interpretation — needs someone who's been marked by this department.",
    },
    replies: [
      {
        id: "r1",
        authorId: "maya",
        timeAgo: "20m",
        text: "Close but not there: comparing three theories is structure, not evaluation. Add a 'so what' verdict per theory — which evidence would change your mind, where each fails empirically. That's the difference between 2:1 and first in my experience.",
        votes: 4,
      },
    ],
  },
];

export const subjects = [
  "Quantitative Methods",
  "Academic Writing",
  "Consumer Behaviour",
  "Research Methods",
  "Media & Communications",
  "Business Law",
];
