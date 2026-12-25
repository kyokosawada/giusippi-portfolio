// Central content for the portfolio. Everything the founder reads lives here.

export const profile = {
  name: "Giusippi Apa",
  role: "Full-stack engineer",
  tagline: "Builder of full systems",
  email: "giusippi.apaii@gmail.com",
  status: "Available · Remote · Full-time",
  intro:
    "Full-stack web apps and automations — built, secured, and kept running. End to end.",
};

// The signature: the stack you'd own. Each layer maps to a job requirement.
export type Layer = {
  id: string;
  name: string;
  capability: string;
  tech: string[];
};

export const layers: Layer[] = [
  {
    id: "interface",
    name: "Interface",
    capability: "Portals and dashboards — client, staff, and investor views.",
    tech: ["Next.js", "React", "Tailwind"],
  },
  {
    id: "logic",
    name: "Logic",
    capability: "APIs, serverless functions, and the business rules behind them.",
    tech: ["Node", "TypeScript", "Serverless"],
  },
  {
    id: "data",
    name: "Data",
    capability: "Postgres schema, migrations, and the queries that hold up.",
    tech: ["Supabase", "Postgres", "SQL"],
  },
  {
    id: "automation",
    name: "Automation",
    capability: "Cron jobs, webhooks, job queues, and AI-driven workflows.",
    tech: ["Cron", "Webhooks", "Queues", "LLM APIs"],
  },
  {
    id: "security",
    name: "Security",
    capability: "Auth, row-level security, access control, secrets, audit logs.",
    tech: ["RLS", "Keycloak", "JWT"],
  },
  {
    id: "delivery",
    name: "Delivery",
    capability: "Deploy, monitor, back up — and keep the whole thing running.",
    tech: ["Netlify", "Vercel", "Linux"],
  },
];

export type Project = {
  id: string;
  name: string;
  kicker: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  badge?: string;
  link?: { href: string; label: string };
  images?: string[]; // files in public/shots/ — first is the main shot
  phone?: boolean; // portrait phone screenshots → show as a scroll strip
};

export const projects: Project[] = [
  {
    id: "lockjaw-chat",
    name: "Lock Jaw Store Chat",
    kicker: "AI chat · live on the store",
    role: "Developer, chat and comment replies",
    summary:
      "An AI chat on the online store of an Australian ladder safety brand. It answers shoppers only from a checked fact sheet, plus live price and stock, and hands over to a person when it cannot answer.",
    highlights: [
      "Code checks every message before the model sees it and every reply before the shopper does",
      "Safety questions get fixed wording that the model cannot change",
      "Also built and tested: automatic replies to Facebook and Instagram comments. The AI only picks from replies Lock Jaw approved, and complaints, injuries and orders go to staff",
    ],
    stack: ["Node", "OpenAI", "Claude", "SQLite", "Shopify", "Meta APIs", "Linux"],
    badge: "Chat live",
    link: { href: "https://www.lockjawladdergrip.com.au", label: "Live store" },
    images: ["/shots/lockjaw-chat.png"],
  },
  {
    id: "lockjaw-crm",
    name: "Lock Jaw Staff CRM",
    kicker: "Private CRM · used by staff",
    role: "Developer",
    summary:
      "The private CRM Lock Jaw staff use for leads, distributors, follow-ups and stock. The screenshots show made-up data.",
    highlights: [
      "Files emails from the company inbox under the right business",
      "Staff can connect Claude or ChatGPT under their own login, to look things up but not change them",
      "Every sign-in needs a password and a code from an authenticator app",
      "Reads Xero, and only logins with access can open those pages",
    ],
    stack: ["Node", "SQLite", "Gmail API", "Xero API", "MCP", "Linux"],
    badge: "Private",
    images: [
      "/shots/lockjaw-crm-leads.png",
      "/shots/lockjaw-crm-record.png",
      "/shots/lockjaw-crm-follow-ups.png",
    ],
  },
  {
    id: "uprank",
    name: "UpRank Lead Manager",
    kicker: "Lead and client platform",
    role: "Main developer",
    summary:
      "A lead and client platform for Australian trades businesses: client onboarding, Google Business Profile posting, AI review replies, a website builder and reporting, all in one portal.",
    highlights: [
      "Built most of the lead handling, client onboarding and website builder",
      "Automated Google Business Profile posting, with checks against what was really published",
      "Automated domain, DNS, cPanel and WordPress setup through background jobs",
      "AI-written review replies and content through OpenAI",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Postgres",
      "Google APIs",
      "OpenAI",
      "Playwright",
    ],
    images: [
      "/shots/uprank-dashboard.jpeg",
      "/shots/uprank-builder.jpeg",
      "/shots/uprank-portal.png",
    ],
  },
  {
    id: "maxim",
    name: "Maxim",
    kicker: "iPhone card scanner",
    role: "Developer, app and card data",
    summary:
      "An iPhone app that recognises trading cards with the camera, without a connection. Testers use it through Apple's TestFlight.",
    highlights: [
      "Matches One Piece, Pokemon, Riftbound, Lorcana and Gundam cards on the phone itself",
      "Reads the grader and grade from the label of graded cards, and asks when it cannot read them",
      "A Python pipeline refreshes card data and prices every day",
    ],
    stack: ["Swift", "SwiftUI", "Vision", "Python"],
    badge: "TestFlight",
    phone: true,
    images: [
      "/shots/maxim-graded.png",
      "/shots/maxim-history.png",
      "/shots/maxim-collection.png",
      "/shots/maxim-grade.png",
    ],
  },
  {
    id: "solaire-cfm",
    name: "Solaire Cash Float Management",
    kicker: "Regulated financial system",
    role: "Engineer at Exist Software Labs, access control and backend",
    summary:
      "Cash handling for a casino floor: float bags, counts, and cage operations, governed by strict role-based permissions and a complete audit trail.",
    highlights: [
      "Keycloak RBAC with granular permissions (manage float bags, view, audit logs)",
      "Permissions enforced server-side on every endpoint",
      "Roles as named bundles of capabilities, mapped cleanly to job functions",
    ],
    stack: ["Spring Boot", "Java", "Keycloak", "Postgres", "Angular"],
    images: [
      "/shots/solaire-templates.png",
      "/shots/solaire-access.png",
      "/shots/solaire-reports.png",
    ],
  },
  {
    id: "mystica",
    name: "Mystica",
    kicker: "Android app",
    role: "Developer, app and backend",
    summary:
      "A tarot and palm reading app for Android. AI writes the readings, and the in-app camera takes the palm photo.",
    highlights: [
      "GPT-3.5 writes the tarot readings and GPT-4o reads the palm photos, all through Firebase Cloud Functions",
      "Readings stay in a Room database on the phone and sync to Firestore",
      "Subscriptions with Google Play Billing, checked on the server",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "OpenAI", "CameraX"],
    badge: "Android",
    phone: true,
    images: [
      "/shots/mystica-home.png",
      "/shots/mystica-explore.png",
      "/shots/mystica-card.png",
      "/shots/mystica-reading.png",
      "/shots/mystica-spread.png",
    ],
  },
];

// How I work — the outcome, not the steps. Agentic AI workflow → shipped, fast, right.
export const pillars = [
  {
    k: "Shipped",
    body: "Features go out the door — built, integrated, and running. Not stuck at “almost done.”",
  },
  {
    k: "Quality",
    body: "Tested, secured, and documented — so it holds up and never becomes a black box.",
  },
  {
    k: "Fast",
    body: "Agents work in parallel, so weeks of work compress into days.",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "Lock Jaw",
    period: "Sep 2026 - Present",
    body: "Built the AI chat on their online store, the private CRM their staff use, and an automatic reply service for Facebook and Instagram comments.",
    tech: ["Node", "SQLite", "LLM APIs", "Linux"],
  },
  {
    role: "Main Developer",
    org: "UpRank Lead Manager",
    period: "2026",
    body: "Main developer on a lead and client platform for Australian trades businesses, with a client portal, automations and third-party integrations, built on Next.js and Supabase.",
    tech: ["Next.js", "Supabase", "TypeScript", "Automations"],
  },
  {
    role: "Software Engineer",
    org: "Exist Software Labs",
    period: "2025",
    body: "Built enterprise systems for clients: casino cash-float management (Solaire), government permits (MACEA), and HR systems. Spring Boot with Keycloak role-based access and audit logging.",
    tech: ["Spring Boot", "Java", "Keycloak", "Postgres"],
  },
];

export const education = {
  school: "De La Salle University",
  degree: "B.S. Computer Science, Major in Software Technology",
  period: "2025",
  place: "Manila",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#process", label: "How I work" },
  { href: "#contact", label: "Contact" },
];
