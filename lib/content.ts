/**
 * All editable site content lives here. Edit data, not JSX.
 */

import type { StaticImageData } from "next/image";
import bizChup from "@/public/projects/bizchup.png";
import fermata from "@/public/projects/fermata.png";

export const LINKS = {
  linkedin: "https://linkedin.com/in/keananwongso",
  github: "https://github.com/keananwongso",
  email: "mailto:keananwongso7@gmail.com",
  resume:
    "https://drive.google.com/file/d/1lvCIOjuKNF80IOw67QFz6pKqr1vtUANb/view?usp=sharing",
};

export const INTRO = {
  heading: "Hi, I’m Keanan.",
  mobileIntroduction: "I study Computer Science at UBC.",
  introduction: "I study Computer Science at the University of British Columbia. I love exploring what makes us human, from how we think and learn to how we connect with one another.",
  body: "I enjoy building software, particularly AI agents and intelligent systems, at the intersection of technology, cognitive science, and human-centered design.",
  currentRole: {
    text: "Incoming at",
    link: { label: "Stripe", href: "https://stripe.com" },
  },
};

export const CONTACT: { label: string; href: string }[] = [
  { label: "GitHub", href: LINKS.github },
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Email", href: LINKS.email },
];

export interface Role {
  company: string;
  logo: string;
  role?: string;
  dates: string;
  /** Company site or portfolio case study. */
  href?: string;
}

/** Software roles — the Experience block. */
export const EXPERIENCE: Role[] = [
  {
    company: INTRO.currentRole.link.label,
    logo: "/organizations/stripe.png",
    href: INTRO.currentRole.link.href,
    dates: "Incoming",
  },
  {
    company: "Covena AI",
    logo: "/organizations/covena.png",
    href: "https://covena.ai",
    role: "Software Engineer Intern, Forward Deployed",
    dates: "May 2026 – Aug 2026",
  },
  {
    company: "Nuansa Musik",
    logo: "/organizations/nuansa.png",
    role: "Software Engineer",
    dates: "Jan 2026 – Apr 2026",
    href: "/collection/nuansa",
  },
];

/** Leadership / club roles — separate from software experience. */
export const LEADERSHIP: Role[] = [
  {
    company: "UBC BizTech",
    logo: "/organizations/biztech.png",
    role: "Partnerships Director",
    href: "/collection/bizchup",
    dates: "Apr 2026 – Present",
  },
];

export interface Example {
  title: string;
  choices: {
    label: string;
    rows: [string, string][];
    outcome: string;
  }[];
}

type ProjectLink = { label: string; href: string };

export interface Project {
  slug: string;
  title: string;
  caption: string;
  role?: string;
  cover?: "nuansa" | "bizchup" | "kavi" | "fermata";
  paragraphs: string[];
  evidence?: string;
  details?: { name: string; description: string }[];
  outcome?: string;
  visual?: "architecture" | Example | { image: StaticImageData; caption: string };
  links?: ProjectLink[];
}

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: "nuansa",
    cover: "nuansa",
    title: "Nuansa",
    caption: "Connecting the systems behind 14 music stores.",
    role: "Software Engineer, Jan–Apr 2026. Continued as a project contributor.",
    paragraphs: ["Nuansa Musik’s leadership can now see sales and school records across Indonesia in one place. Staff kept the software they already used."],
    evidence: "~520K school records mirrored by November 2026. Sales updates went from weekly to daily.",
    details: [
      { name: "Retail data", description: "A Telegram bot tracks closing reports. A nightly import pulls invoices from the ERP without an official API." },
      { name: "Sonar", description: "A read-only Go service and a custom MySQL 3.23 driver sync school records from Windows XP computers across 14 branches." },
      { name: "Citta", description: "Shared definitions and decisions helped the team and CEO build a management dashboard that went into production." },
    ],
    outcome: "Managers can compare branch performance, track product movement and investigate profitability and student churn.",
    visual: "architecture",
  },
  {
    slug: "bizchup",
    cover: "bizchup",
    title: "BizChup",
    caption: "The partnership infrastructure behind UBC BizTech.",
    role: "Partnerships Director at UBC BizTech",
    paragraphs: ["An internal CRM gives the partnerships team a shared record of each relationship across events, so teammates can coordinate outreach."],
    visual: { image: bizChup, caption: "Partnerships overview with fictional companies and contacts." },
  },
  {
    slug: "kavi",
    cover: "kavi",
    title: "Kavi",
    caption: "Shared memory for AI assistants.",
    paragraphs: ["Kavi carries decisions between chats, coding tools and project workspaces through MCP. Correct a decision once and the next assistant can retrieve the change and its source."],
    visual: {
      title: "How should the demo run?",
      choices: [
        {
          label: "First plan",
          rows: [["Decision", "Run a live demo."], ["Source", "Project brief, revision 1"]],
          outcome: "The walkthrough needs an internet connection.",
        },
        {
          label: "Correction",
          rows: [["Decision", "Play a local recording."], ["Source", "Venue notes, revision 2"]],
          outcome: "The venue can’t guarantee Wi-Fi.",
        },
        {
          label: "Next assistant",
          rows: [["Retrieved plan", "Play a local recording."], ["Source", "Venue notes, revision 2"]],
          outcome: "The coding assistant prepares an offline demo and cites the note about Wi-Fi.",
        },
      ],
    },
  },
  {
    slug: "fermata",
    cover: "fermata",
    title: "Fermata",
    caption: "Cash reconciliation that learns from its exceptions.",
    role: "Built solo at Cal Hacks 13.0",
    paragraphs: ["Fermata matches bank payouts to sales using deterministic rules. It holds unexplained transactions for review and turns human-approved answers into rules for future payouts."],
    evidence: "First-pass settlement rose from 85% to 95% over a simulated year of 104,820 bank lines.",
    visual: { image: fermata, caption: "In the simulation, confirming a lender’s 3.8% fee led to a rule that matched 300 held payouts." },
    links: [
      { label: "Demo", href: "https://getfermata.tech/demo" },
      { label: "GitHub", href: "https://github.com/keananwongso/fermata" },
    ],
  },
];

export const SIDE_PROJECTS: Project[] = [
  {
    slug: "repo-to-resume",
    title: "repo-to-resume",
    caption: "A coding-agent skill that grounds resume bullets in the code and contributions they describe.",
    role: "Claude Code skill",
    paragraphs: [
      "Applying for internships meant digging through the same commits over and over. Each posting called for a different part of the project, and on a team it mattered who had written what.",
      "repo-to-resume reads the code, tests and Git history, then compares that work with a job posting. It drafts bullets in LaTeX and flags claims that still need a number or a source.",
      "Take Naiya, a weekly planner. A frontend résumé could highlight how dragging an event snaps it to the nearest 15 minutes while preserving its duration. A backend résumé could focus on how the scheduler flags two fixed events booked for the same time.",
      "Corrections carry over between applications. If a performance figure turns out to be wrong, the next draft already knows to leave it out.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/keananwongso/repo-to-resume" }],
  },
  {
    slug: "lockout",
    title: "Lockout",
    caption: "A social focus app where friends commit to a task and share proof of completion.",
    role: "nwHacks 2026",
    paragraphs: [
      "It’s easy to drag a study block to tomorrow on a calendar. It’s harder when a friend is expecting a photo of the finished problem set tonight.",
      "Before starting a timer, you pick a task, take a photo and ask a friend to be your witness. At the end, they see the before and after photos and decide whether the work matches what you promised.",
      "A friend might be in class when the timer ends. Lockout saves the session in Firestore while the vote is pending, so you can close the app without losing your proof. Only verified sessions count toward a streak.",
    ],
    links: [{ label: "Devpost", href: "https://devpost.com/software/lockedout-5nge0b" }],
  },
  {
    slug: "naiya",
    title: "Naiya",
    caption: "An AI planner that adapts a weekly schedule when plans change.",
    role: "BizTech KickStart 2025",
    paragraphs: [
      "“I have class until four, a lab report due Friday and I want to get to the gym three times this week.” That’s enough for Naiya to start filling in a calendar.",
      "The first version asked a language model to plan the entire week. Even a small change meant asking it to work through the schedule again. In the revised version, DeepSeek reads the request and TypeScript handles dates, recurring events and overlaps.",
      "Say your lab moves to Thursday and now overlaps a lecture. When both times are fixed, Naiya keeps both on the calendar and flags the clash so you can decide what to do.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/keananwongso/naiya" }],
  },
  {
    slug: "synapse",
    title: "Synapse",
    caption: "A shared canvas for AI agents to work on different parts of a plan in parallel.",
    role: "ProduHacks",
    paragraphs: [
      "Type “Start a student club at UBC” into Synapse and the idea branches into registration, recruiting, finances and a club identity. Each branch gets its own space on the canvas and an agent to work on it.",
      "While one agent looks into registration requirements, another can draft a recruiting plan. You can question either one directly. The answer stays beside the idea that prompted it, so you can follow a tangent without losing the rest of the plan.",
      "The team built the canvas in 24 hours. A shared task queue lets agents work in parallel, and the board adds each result as it arrives.",
    ],
    links: [{ label: "trysynapse.co", href: "https://trysynapse.co" }],
  },
];

export const PROJECTS = [...FEATURED_PROJECTS, ...SIDE_PROJECTS];

export interface CVEntry {
  org: string;
  href?: string;
  location: string;
  role: string;
  dates: string;
  bullets: string[];
}

/** Mirrors the PDF resume exactly. Update alongside the PDF. */
export const RESUME: {
  education: CVEntry[];
  experience: CVEntry[];
  projects: CVEntry[];
  leadership: CVEntry[];
  skills: { category: string; items: string }[];
} = {
  education: [
    {
      org: "University of British Columbia",
      location: "Vancouver, BC",
      role: "B.Sc. Computer Science (GPA: 3.73/4.33, Dean’s List)",
      dates: "Sep 2025 – May 2029",
      bullets: [
        "IMES + OIS Scholarships: $100,000 CAD merit award to the top 100 international students.",
        "Relevant Coursework: Software Construction (object-oriented programming), Computation & Program Design,\nDiscrete Mathematics, Data Structures & Algorithms (C++).",
      ],
    },
  ],
  experience: [
    {
      org: "Covena AI",
      location: "Jakarta, Indonesia",
      role: "Software Engineer Intern, Forward Deployed",
      dates: "May 2026 – Aug 2026",
      bullets: [
        "Partnered with clients on 10+ sales AI agent launches, reaching 95% containment and 40% average conversion.",
        "Scaled a distributed TypeScript agent platform to handle 2,000+ conversations/day.",
        "Built LangSmith evaluation and tracing workflows to diagnose agent failures across client launches.",
        "Delivered end-to-end sales automation via REST APIs linking accounting, payments, inventory, and shipping.",
        "Persisted client-agent workflow state in MongoDB and images in AWS S3 for multi-step sales automation.",
      ],
    },
    {
      org: "Nuansa Musik",
      location: "Remote",
      role: "Software Engineer",
      dates: "Jan 2026 – Apr 2026",
      bullets: [
        "Architected a data analytics platform for a 14-outlet retailer, giving leadership live sales visibility.",
        "Cut manual reporting by 50 hrs/week with a webhook-driven NLP pipeline in TypeScript and Python that\nturns free-text sales messages into structured records at a 90% straight-through rate.",
        "Matched free-text product names to a 7,000+ item catalog at 95%+ accuracy via RAG combining tuned\ncosine-similarity thresholds with LLM re-ranking, validated on a labeled eval set.",
        "Engineered a Go service syncing legacy store data to the cloud, built in Docker for Windows.",
        "Instrumented the platform with end-to-end OpenTelemetry traces for token usage, latency, cost, and failures.",
      ],
    },
  ],
  projects: [
    {
      org: "Kavi",
      location: "TypeScript, Next.js, PostgreSQL, Cloudflare Workers",
      role: "Personal decision memory",
      dates: "Sep 2026",
      bullets: [
        "Built Kavi, a personal decision memory system that retains the reasoning, outcomes, and recurring patterns behind\npast decisions across AI sessions.",
        "Exposed Kavi through an authenticated MCP service with PostgreSQL hybrid retrieval, source links, and\ncorrections that keep agent context current.",
      ],
    },
    {
      org: "Synapse",
      href: "https://trysynapse.co",
      location: "TypeScript, React, Claude API",
      role: "ProduHacks ’26",
      dates: "Mar 2026",
      bullets: [
        "Engineered a live multi-agent brainstorming canvas supporting 50 concurrent AI agents that critique and\nsynthesize ideas in real time.",
      ],
    },
  ],
  leadership: [
    {
      org: "UBC BizTech",
      location: "Vancouver, BC",
      role: "Partnerships Director",
      dates: "Apr 2026 – Present",
      bullets: [
        "Own end-to-end partnership outreach across 100+ sponsor, event-partner, and media contacts, closing\nsponsorships and coordinating cross-team logistics for flagship events.",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: "Java, JavaScript, Python, TypeScript, Go, SQL, HTML/CSS, C++",
    },
    {
      category: "Technologies",
      items:
        "Frontend web development (ReactJS, React Native, Next.js), backend (Node.js, Flask, Deno),\nAgile/iterative development, Kanban, PostgreSQL, MongoDB (NoSQL), Supabase, pgvector, Redis, Firebase",
    },
    {
      category: "Infrastructure & Reliability",
      items:
        "Git/GitHub, version control, Cloudflare Workers, GCP, AWS (S3), Docker,\nUnix/Linux, distributed systems, serverless/edge functions, CI/CD (GitHub Actions), OpenTelemetry",
    },
    {
      category: "AI & Data Science",
      items:
        "Machine learning, natural language processing, information retrieval, LLM integration (Claude,\nOpenAI, Gemini), multi-agent systems, RAG, embeddings, semantic search, LangSmith, MCP",
    },
  ],
};
