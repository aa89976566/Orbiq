export type Role = "student" | "teacher" | "graduate" | "ai";

export interface User {
  id: string;
  name: string;
  handle: string;
  role: Role;
  university: string;
  degree?: string;
  gradient: string; // tailwind gradient for avatar
  initials: string;
  /** How this account appears on cross-course surfaces.
   *  Teachers: "handle" = verified pseudonym (speak freely in second opinions).
   *  Students: "handle" = Quiet Ask (ask without your name; questions only).
   *  undefined/"public" = real name. */
  identityMode?: "public" | "handle";
}

export const users: Record<string, User> = {
  ming: {
    id: "ming",
    name: "Ming Zhao",
    handle: "@mingzhao",
    role: "student",
    university: "Westbrook University",
    degree: "BSc Marketing & Psychology · Year 3",
    gradient: "from-violet-500 to-indigo-400",
    initials: "MZ",
  },
  emily: {
    id: "emily",
    name: "Emily Carter",
    handle: "@emilyc",
    role: "student",
    university: "Westbrook University",
    degree: "BA English Literature · Year 2",
    gradient: "from-rose-400 to-orange-300",
    initials: "EC",
  },
  james: {
    id: "james",
    name: "James Okafor",
    handle: "@jokafor",
    role: "student",
    university: "Westbrook University",
    degree: "BSc Psychology · Year 3",
    gradient: "from-sky-400 to-cyan-300",
    initials: "JO",
  },
  maya: {
    id: "maya",
    name: "Maya Lindqvist",
    handle: "@mayal",
    role: "student",
    university: "Ashford Institute of Technology",
    degree: "MSc Data Science · Year 1",
    gradient: "from-emerald-400 to-teal-300",
    initials: "ML",
  },
  lee: {
    id: "lee",
    name: "Prof. Sarah Lee",
    handle: "@prof.lee",
    role: "teacher",
    university: "Westbrook University",
    degree: "Research Methods · Consumer Behaviour",
    gradient: "from-amber-400 to-yellow-300",
    initials: "SL",
  },
  ruiz: {
    id: "ruiz",
    name: "Dr. Daniel Ruiz",
    handle: "@dr.ruiz",
    role: "teacher",
    university: "Westbrook University",
    degree: "Quantitative Methods · Statistics",
    gradient: "from-fuchsia-400 to-pink-300",
    initials: "DR",
  },
  quietstudent: {
    id: "quietstudent",
    name: "Verified Student",
    handle: "@quiet-ask",
    role: "student",
    university: "Westbrook University · Year 3",
    degree: "Identity hidden by choice · visible to course staff",
    gradient: "from-zinc-400 to-slate-300",
    initials: "?",
    identityMode: "handle",
  },
  papercuts: {
    id: "papercuts",
    name: "@DrPaperCuts",
    handle: "@drpapercuts",
    role: "teacher",
    university: "Verified Teacher · Affiliation hidden",
    degree: "Consumer Research · UK · 28 reviews completed",
    gradient: "from-slate-500 to-zinc-400",
    initials: "DP",
    identityMode: "handle",
  },
  aisha: {
    id: "aisha",
    name: "Aisha Nwosu",
    handle: "@aisha.n",
    role: "graduate",
    university: "Westbrook University · Class of '23",
    degree: "Brand Strategist at Halstead & Co · Alumni mentor",
    gradient: "from-teal-500 to-emerald-400",
    initials: "AN",
  },
  ai: {
    id: "ai",
    name: "Orbiq Coach",
    handle: "@coach",
    role: "ai",
    university: "AI · supports your teachers, never replaces them",
    gradient: "from-indigo-500 to-violet-400",
    initials: "AI",
  },
};

export interface Assignment {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  dueLabel: string;
  dueInDays: number;
  progress: number;
  todayGoal: string;
  status: "on-track" | "needs-attention" | "late" | "completed";
  members: string[];
  teacher: string;
  openThreads: number;
  versions: number;
}

export const assignments: Assignment[] = [
  {
    id: "marketing-report",
    title: "Marketing Report — Gen Z Coffee Brands",
    course: "Consumer Behaviour",
    courseCode: "MKT 301",
    dueLabel: "Due in 12 days",
    dueInDays: 12,
    progress: 80,
    todayGoal: "Write the Analysis section (survey data → insights)",
    status: "on-track",
    members: ["ming", "emily", "james"],
    teacher: "lee",
    openThreads: 4,
    versions: 3,
  },
  {
    id: "lit-review",
    title: "Literature Review — Social Media & Self-Esteem",
    course: "Research Methods",
    courseCode: "PSY 214",
    dueLabel: "Due in 5 days",
    dueInDays: 5,
    progress: 72,
    todayGoal: "Synthesise the 6 remaining sources into themes",
    status: "on-track",
    members: ["emily", "ming"],
    teacher: "lee",
    openThreads: 2,
    versions: 2,
  },
  {
    id: "spss-lab",
    title: "SPSS Lab 4 — Two-Way ANOVA",
    course: "Quantitative Methods",
    courseCode: "STA 220",
    dueLabel: "Due in 2 days",
    dueInDays: 2,
    progress: 45,
    todayGoal: "Fix the interaction-effect interpretation",
    status: "needs-attention",
    members: ["james", "ming", "maya"],
    teacher: "ruiz",
    openThreads: 6,
    versions: 1,
  },
  {
    id: "ethics-essay",
    title: "Ethics Essay — AI in Clinical Trials",
    course: "Research Ethics",
    courseCode: "PHI 180",
    dueLabel: "Due tomorrow",
    dueInDays: 1,
    progress: 30,
    todayGoal: "Draft counter-argument section — 600 words",
    status: "late",
    members: ["maya"],
    teacher: "ruiz",
    openThreads: 1,
    versions: 1,
  },
  {
    id: "brand-audit",
    title: "Brand Audit Presentation",
    course: "Consumer Behaviour",
    courseCode: "MKT 301",
    dueLabel: "Submitted · Graded A−",
    dueInDays: -3,
    progress: 100,
    todayGoal: "Done — review Prof. Lee's feedback",
    status: "completed",
    members: ["ming", "emily"],
    teacher: "lee",
    openThreads: 0,
    versions: 4,
  },
];

export type FeedKind =
  | "milestone"
  | "question"
  | "teacher-feedback"
  | "version"
  | "ai-insight";

export interface FeedPost {
  id: string;
  kind: FeedKind;
  authorId: string;
  assignmentId: string;
  timeAgo: string;
  title: string;
  body: string;
  progress?: number;
  likes: number;
  comments: number;
  badges?: { label: string; tone: "teacher" | "ai" | "peer" | "alumni" }[];
  liked?: boolean;
  saved?: boolean;
}

export const feed: FeedPost[] = [
  {
    id: "p1",
    kind: "milestone",
    authorId: "emily",
    assignmentId: "lit-review",
    timeAgo: "2h",
    title: "Finished the Literature Review draft 🎉",
    body: "24 sources synthesised into 4 themes. The hardest part was reconciling Twenge (2020) with the Orben & Przybylski replication — ended up giving it its own subsection.",
    progress: 72,
    likes: 24,
    comments: 8,
    badges: [{ label: "Milestone", tone: "peer" }],
    liked: true,
  },
  {
    id: "p2",
    kind: "question",
    authorId: "james",
    assignmentId: "spss-lab",
    timeAgo: "4h",
    title: "Stuck on two-way ANOVA in SPSS — interaction term keeps coming out non-significant",
    body: "F(2, 87) = 1.42, p = .247 but the plot clearly shows crossing lines. Am I misreading the profile plot, or is this a power issue? Output attached in the assignment.",
    likes: 11,
    comments: 14,
    badges: [
      { label: "Dr. Ruiz replied", tone: "teacher" },
      { label: "AI found 3 references", tone: "ai" },
    ],
  },
  {
    id: "p3",
    kind: "teacher-feedback",
    authorId: "lee",
    assignmentId: "lit-review",
    timeAgo: "6h",
    title: "Feedback for everyone on Research Methods drafts",
    body: "Common pattern across 14 submissions: strong summaries, weak synthesis. Don't tell me what each paper says — tell me what the papers say to each other. I've left examples on three drafts you can all view.",
    likes: 47,
    comments: 12,
    badges: [{ label: "Course feedback", tone: "teacher" }],
    saved: true,
  },
  {
    id: "p4",
    kind: "version",
    authorId: "ming",
    assignmentId: "marketing-report",
    timeAgo: "yesterday",
    title: "Uploaded Version 3 — Methodology rewritten",
    body: "Took Prof. Lee's note on sampling bias seriously: added a limitations paragraph and re-weighted the survey demographics. Analysis section is next.",
    progress: 80,
    likes: 18,
    comments: 5,
    badges: [{ label: "v3 · 2 files", tone: "peer" }],
  },
  {
    id: "p5",
    kind: "ai-insight",
    authorId: "ai",
    assignmentId: "marketing-report",
    timeAgo: "yesterday",
    title: "Citation check on Marketing Report v3",
    body: "Found 2 APA issues: Kotler & Keller (2021) is cited in-text but missing from references, and the Statista source needs a retrieval date. Both fixes are drafted — one tap in the doc applies them.",
    likes: 9,
    comments: 3,
    badges: [{ label: "2 one-tap fixes ready", tone: "ai" }],
  },
  {
    id: "p5b",
    kind: "question",
    authorId: "quietstudent",
    assignmentId: "spss-lab",
    timeAgo: "7h",
    title: "Honest question I've been afraid to ask: what does a p-value actually *mean*?",
    body: "I'm in Year 3. I can run the tests, I can report p < .05, but if you asked me to explain what the number actually is, I couldn't. I feel like everyone else got this in Year 1 and I missed the day. Can someone explain it like I'm new?",
    likes: 42,
    comments: 19,
    badges: [
      { label: "Quiet Ask · identity visible to course staff", tone: "peer" },
      { label: "Dr. Ruiz replied", tone: "teacher" },
    ],
  },
  {
    id: "p6b",
    kind: "teacher-feedback",
    authorId: "papercuts",
    assignmentId: "lit-review",
    timeAgo: "8h",
    title: "Second opinion on your synthesis structure (requested)",
    body: "Reviewing as an outside teacher: your four themes are solid, but theme 2 and 4 are the same argument wearing different hats — merge them and the contradiction with Twenge (2020) becomes your strongest section instead of a footnote. Blunt because it's useful: the current version reads as annotation, not synthesis.",
    likes: 19,
    comments: 6,
    badges: [{ label: "Second opinion · outside reviewer", tone: "teacher" }],
  },
  {
    id: "p6",
    kind: "teacher-feedback",
    authorId: "aisha",
    assignmentId: "marketing-report",
    timeAgo: "yesterday",
    title: "A view from industry on your Gen Z coffee brief",
    body: "I run exactly these audits at Halstead. One tip for your Analysis section: clients never buy 'Gen Z values sustainability' — they buy the size of the intention–action gap and what closes it. Lead with that number.",
    likes: 31,
    comments: 7,
    badges: [{ label: "Alumni mentor · Class of '23", tone: "alumni" }],
  },
  {
    id: "p7",
    kind: "milestone",
    authorId: "maya",
    assignmentId: "ethics-essay",
    timeAgo: "2d",
    title: "Dr. Ruiz gave my outline a shout-out 🎉",
    body: "Third outline attempt was the charm. Key change: leading with the Tuskegee precedent instead of burying it. Now drafting the counter-argument section.",
    progress: 30,
    likes: 15,
    comments: 4,
    badges: [{ label: "Teacher cheered", tone: "teacher" }],
  },
];

export interface TimelineEvent {
  id: string;
  authorId: string;
  timeAgo: string;
  kind: "version" | "comment" | "ai" | "suggestion" | "approval";
  text: string;
  detail?: string;
  anchor?: string;
}

export const marketingTimeline: TimelineEvent[] = [
  {
    id: "t1",
    authorId: "emily",
    timeAgo: "2h ago",
    kind: "version",
    text: "Uploaded Version 2 of the survey appendix",
    detail: "survey-appendix-v2.docx · 14 pages",
  },
  {
    id: "t2",
    authorId: "lee",
    timeAgo: "3h ago",
    kind: "comment",
    text: "Commented on paragraph 3",
    detail:
      "“Your thesis promises a comparison but this paragraph only covers one brand. Bring the Blue Bottle data forward.”",
    anchor: "¶3",
  },
  {
    id: "t3",
    authorId: "ai",
    timeAgo: "5h ago",
    kind: "ai",
    text: "Detected an APA citation issue",
    detail:
      "Kotler & Keller (2021) cited in-text, missing from reference list. Suggested entry drafted — one tap to apply.",
  },
  {
    id: "t4",
    authorId: "james",
    timeAgo: "yesterday",
    kind: "suggestion",
    text: "Suggested another paper",
    detail:
      "Djafarova & Bowes (2021), “Instagram made me buy it” — directly relevant to your impulse-purchase section.",
  },
  {
    id: "t5",
    authorId: "lee",
    timeAgo: "yesterday",
    kind: "approval",
    text: "Cheered the Methodology rewrite 👏",
    detail: "“Much stronger. The limitations paragraph shows real maturity.”",
  },
  {
    id: "t6",
    authorId: "ming",
    timeAgo: "2d ago",
    kind: "version",
    text: "Uploaded Version 3 — Methodology rewritten",
    detail: "marketing-report-v3.docx · 22 pages",
  },
];

export interface DocComment {
  id: string;
  authorId: string;
  anchorId: string;
  timeAgo: string;
  text: string;
  resolved?: boolean;
  replies?: { authorId: string; text: string; timeAgo: string }[];
}

export interface DocParagraph {
  id: string;
  heading?: string;
  segments: { text: string; highlight?: string }[];
}

export const documentParagraphs: DocParagraph[] = [
  {
    id: "d1",
    heading: "3. Findings & Analysis",
    segments: [
      {
        text: "Survey responses (n = 214) indicate that Gen Z consumers rank brand values above price when choosing between specialty coffee brands. ",
      },
      {
        text: "68% of respondents said they had switched brands at least once because of a sustainability claim",
        highlight: "h1",
      },
      {
        text: ", a figure consistent with Deloitte's 2025 consumer pulse survey.",
      },
    ],
  },
  {
    id: "d2",
    segments: [
      {
        text: "However, stated preference diverged sharply from observed behaviour. When asked to choose between a $4.50 sustainable option and a $3.00 conventional one in our simulated purchase task, ",
      },
      {
        text: "only 31% selected the sustainable option — suggesting an intention–action gap of nearly 40 points",
        highlight: "h2",
      },
      { text: " (Kotler & Keller, 2021)." },
    ],
  },
  {
    id: "d3",
    segments: [
      {
        text: "This gap widened among respondents who discovered brands primarily through Instagram. ",
      },
      {
        text: "Social discovery correlated with impulse purchasing (r = .43, p < .01), but not with values-based switching",
        highlight: "h3",
      },
      {
        text: ", which may indicate that platform context primes different decision heuristics than in-store discovery.",
      },
    ],
  },
];

export const docComments: DocComment[] = [
  {
    id: "c1",
    authorId: "lee",
    anchorId: "h1",
    timeAgo: "3h ago",
    text: "Strong stat — but 'switched brands at least once' is doing a lot of work here. Once ever? In the last year? Tighten the claim or the reader will.",
    replies: [
      {
        authorId: "ming",
        text: "Good catch — the survey asked 'in the past 12 months'. Fixing the phrasing now.",
        timeAgo: "2h ago",
      },
    ],
  },
  {
    id: "c2",
    authorId: "ai",
    anchorId: "h2",
    timeAgo: "5h ago",
    text: "APA issue: Kotler & Keller (2021) is cited here but missing from your reference list. Suggested entry ready — tap to add it.",
    replies: [
      {
        authorId: "lee",
        text: "Nice catch. Ming — also consider citing the primary source for the intention–action gap literature.",
        timeAgo: "1h ago",
      },
    ],
  },
  {
    id: "c4",
    authorId: "papercuts",
    anchorId: "h2",
    timeAgo: "4h ago",
    text: "Second opinion (requested by Ming): the 40-point gap is your headline — don't bury it mid-paragraph. Outside reviewer's honest take: lead the section with it, then explain. Prof. Lee may disagree; her call stands.",
  },
  {
    id: "c3",
    authorId: "james",
    anchorId: "h3",
    timeAgo: "yesterday",
    text: "Djafarova & Bowes (2021) found exactly this with UK Gen Z — could strengthen your heuristics argument. Added it to the assignment's shared papers.",
    resolved: true,
  },
];

export const versionHistory = [
  {
    version: "v3",
    label: "Methodology rewritten",
    authorId: "ming",
    timeAgo: "2d ago",
    current: true,
  },
  {
    version: "v2",
    label: "Survey appendix + findings draft",
    authorId: "emily",
    timeAgo: "5d ago",
    current: false,
  },
  {
    version: "v1",
    label: "Outline & intro",
    authorId: "ming",
    timeAgo: "2w ago",
    current: false,
  },
];

export const weeklyProgress = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 30 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 20 },
  { day: "Sun", value: 70 },
];

export const achievements = [
  { icon: "🔥", label: "12-day streak", detail: "Worked on assignments every day" },
  { icon: "📚", label: "Synthesiser", detail: "Cited 50+ peer-reviewed sources" },
  { icon: "🤝", label: "Good citizen", detail: "10 suggestions accepted by peers" },
  { icon: "⚡", label: "Early bird", detail: "3 assignments submitted early" },
];

export interface StudentRow {
  userId: string;
  assignmentId: string;
  progress: number;
  status: "on-track" | "needs-attention" | "late" | "completed";
  aiSummary: string;
  lastActive: string;
}

export const teacherStudents: StudentRow[] = [
  {
    userId: "ming",
    assignmentId: "marketing-report",
    progress: 80,
    status: "on-track",
    aiSummary:
      "Consistent daily progress. Methodology rewrite addressed your sampling note. Next: Analysis section.",
    lastActive: "2h ago",
  },
  {
    userId: "emily",
    assignmentId: "lit-review",
    progress: 72,
    status: "on-track",
    aiSummary:
      "Finished draft ahead of schedule. Synthesis quality improved after your ¶3 comment.",
    lastActive: "2h ago",
  },
  {
    userId: "james",
    assignmentId: "spss-lab",
    progress: 45,
    status: "needs-attention",
    aiSummary:
      "Blocked 2 days on ANOVA interaction interpretation. Asked for help publicly — Dr. Ruiz replied, still unresolved.",
    lastActive: "4h ago",
  },
  {
    userId: "maya",
    assignmentId: "ethics-essay",
    progress: 30,
    status: "late",
    aiSummary:
      "Outline done but drafting stalled since Tuesday. Due tomorrow — a check-in message might help.",
    lastActive: "yesterday",
  },
];

export const exploreTopics = [
  { name: "Consumer Psychology", followers: 1284, posts: 312, gradient: "from-violet-500 to-indigo-400" },
  { name: "Quantitative Methods", followers: 986, posts: 540, gradient: "from-sky-400 to-cyan-300" },
  { name: "Research Ethics", followers: 742, posts: 198, gradient: "from-emerald-400 to-teal-300" },
  { name: "Academic Writing", followers: 2040, posts: 876, gradient: "from-amber-400 to-orange-300" },
  { name: "AI & Society", followers: 1511, posts: 264, gradient: "from-fuchsia-400 to-pink-300" },
  { name: "Study Design", followers: 655, posts: 143, gradient: "from-rose-400 to-red-300" },
];

export const messages = [
  {
    id: "m1",
    userId: "lee",
    preview: "Loved the methodology rewrite — one more thought on the analysis framing…",
    timeAgo: "1h",
    unread: true,
  },
  {
    id: "m2",
    userId: "emily",
    preview: "Want to swap drafts before Friday? I'll trade you my lit review for your analysis 😄",
    timeAgo: "3h",
    unread: true,
  },
  {
    id: "m3",
    userId: "james",
    preview: "Thanks for the SPSS screenshot — turns out my grouping variable was miscoded 🤦",
    timeAgo: "yesterday",
    unread: false,
  },
  {
    id: "m4",
    userId: "maya",
    preview: "Sent you the ethics essay rubric Dr. Ruiz shared last term",
    timeAgo: "2d",
    unread: false,
  },
];

export const notifications = [
  {
    id: "n1",
    userId: "lee",
    text: "cheered your Methodology rewrite on Marketing Report 👏",
    timeAgo: "1h",
    kind: "approval" as const,
    unread: true,
  },
  {
    id: "n2",
    userId: "ai",
    text: "found 2 citation issues in Marketing Report v3 — one-tap fixes ready",
    timeAgo: "5h",
    kind: "ai" as const,
    unread: true,
  },
  {
    id: "n3",
    userId: "james",
    text: "mentioned you in SPSS Lab 4: “@mingzhao how did you code the grouping variable?”",
    timeAgo: "6h",
    kind: "mention" as const,
    unread: true,
  },
  {
    id: "n4",
    userId: "emily",
    text: "and 17 others liked your Version 3 upload",
    timeAgo: "yesterday",
    kind: "like" as const,
    unread: false,
  },
  {
    id: "n5",
    userId: "ruiz",
    text: "posted course feedback in Quantitative Methods",
    timeAgo: "yesterday",
    kind: "feedback" as const,
    unread: false,
  },
];

export const aiCoach = {
  todayGoal: "Write the Analysis section",
  timeRemaining: "12 days · ~9 focused hours left at your pace",
  nextStep:
    "Turn the survey cross-tabs into 3 headline insights. Start with the intention–action gap — it's your strongest finding.",
  suggestedPapers: [
    {
      title: "Instagram made me buy it: Gen Z impulse purchases",
      authors: "Djafarova & Bowes (2021)",
      relevance: "Matches your ¶3 social-discovery finding",
    },
    {
      title: "The intention–behavior gap in green consumption",
      authors: "ElHaffar et al. (2020)",
      relevance: "Primary source Prof. Lee asked for",
    },
  ],
  missingReferences: ["Kotler & Keller (2021) — in-text, not in list", "Statista (2025) — needs retrieval date"],
  rewriteSuggestion:
    "¶2 opener is passive (“It was found that…”). Try: “Respondents said one thing and did another.” Prof. Lee likes direct openers.",
  researchQuestions: [
    "Does platform context (Instagram vs. in-store) prime different purchase heuristics?",
    "Is the intention–action gap moderated by income or by identity signalling?",
  ],
};

export const currentUser = users.ming;
