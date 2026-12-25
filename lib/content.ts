export const profile = {
  name: "Giusippi Apa",
  email: "giusippi.apaii@gmail.com",
  intro: "Giusippi Apa builds web apps, AI assistants and automations.",
  status: "Available, Remote, Full-time",
  place: "Metro Manila, Philippines",
  cv: "/Apa_Giusippi_Resume.pdf",
};

export type PictureId = keyof typeof pictures;

/** Every picture on the site, named once. `phone` is a portrait phone screen. */
export const pictures = {
  chat: {
    src: "/shots/lockjaw-chat.png",
    width: 1800,
    height: 1125,
    phone: false,
    alt: "The Lock Jaw store with its chat window open",
  },
  leads: {
    src: "/shots/lockjaw-crm-leads.png",
    width: 1800,
    height: 1125,
    phone: false,
    alt: "The CRM leads board, filled with made-up data",
  },
  followUps: {
    src: "/shots/lockjaw-crm-follow-ups.png",
    width: 1800,
    height: 1125,
    phone: false,
    alt: "The CRM follow-ups list, filled with made-up data",
  },
  builder: {
    src: "/shots/uprank-builder.jpeg",
    width: 1722,
    height: 1007,
    phone: false,
    alt: "The UpRank website builder",
  },
  // The screen alone, cut from uprank-portal.png, which keeps its own address
  // because job applications already link to it.
  portal: {
    src: "/shots/uprank-portal-screen.png",
    width: 392,
    height: 858,
    phone: true,
    alt: "The UpRank client portal on a phone",
  },
  graded: {
    src: "/shots/maxim-graded.png",
    width: 720,
    height: 1565,
    phone: true,
    alt: "A graded card and its price in Maxim",
  },
  collection: {
    src: "/shots/maxim-collection.png",
    width: 720,
    height: 1565,
    phone: true,
    alt: "A card collection and its total value in Maxim",
  },
  history: {
    src: "/shots/maxim-history.png",
    width: 720,
    height: 1565,
    phone: true,
    alt: "A card’s price history in Maxim",
  },
  spread: {
    src: "/shots/mystica-spread.png",
    width: 720,
    height: 1561,
    phone: true,
    alt: "Choosing a tarot card in Mystica",
  },
  home: {
    src: "/shots/mystica-home.png",
    width: 720,
    height: 1561,
    phone: true,
    alt: "Mystica’s home screen",
  },
  reading: {
    src: "/shots/mystica-reading.png",
    width: 720,
    height: 1561,
    phone: true,
    alt: "A finished tarot reading in Mystica",
  },
  templates: {
    src: "/shots/solaire-templates.png",
    width: 1717,
    height: 1017,
    phone: false,
    alt: "The cash-float system’s template list with test entries",
  },
  reports: {
    src: "/shots/solaire-reports.png",
    width: 1712,
    height: 1017,
    phone: false,
    alt: "The cash-float system’s reports page",
  },
};

export type Project = {
  slug: string;
  /** Names the flat colour in globals.css: `.c-<hue>`. */
  hue: "chat" | "crm" | "up" | "mx" | "my" | "ex";
  name: string;
  /** The one status line under the name on the home page. */
  note: string;
  want: string;
  get: string;
  line: string;
  role: string;
  when: string;
  status: string;
  tools: string;
  built: string[];
  /** The screens the pieces join into on the home page. */
  scene: PictureId[];
  /** Rows of pictures on the project's own page. */
  rows: PictureId[][];
  caption?: string;
  live?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "store-chat",
    hue: "chat",
    name: "Store chat",
    note: "Lock Jaw, live now",
    want: "shoppers answered",
    get: "an AI store chat",
    line: "An AI chat that answers shoppers on an Australian ladder safety store.",
    role: "Software engineer",
    when: "Sep 2026 to now",
    status: "Live on the store",
    tools: "Node.js, Linux, Claude and OpenAI models",
    built: [
      "Answers only from a checked fact sheet, plus live price and stock.",
      "Checks in code read every message before the model, and every reply before the shopper.",
      "Safety questions get fixed wording. Anything it cannot answer goes to a person.",
    ],
    scene: ["chat"],
    rows: [["chat"]],
    live: {
      href: "https://www.lockjawladdergrip.com.au",
      label: "Open the live store",
    },
  },
  {
    slug: "staff-crm",
    hue: "crm",
    name: "Staff CRM",
    note: "Lock Jaw, used by staff",
    want: "no lead forgotten",
    get: "a staff CRM",
    line: "Where the store’s staff keep leads, distributors, follow-ups and stock.",
    role: "Software engineer",
    when: "Sep 2026 to now",
    status: "Private, used by staff",
    tools: "Node.js, SQLite, Linux",
    built: [
      "Files emails from the company inbox under the right business, and reads Xero.",
      "Shows every follow-up that is due, late or done.",
      "Staff can connect Claude or ChatGPT under their own login, to look things up but not change them.",
    ],
    scene: ["leads"],
    rows: [["leads"], ["followUps"]],
    caption: "These screens show made-up data.",
  },
  {
    slug: "uprank",
    hue: "up",
    name: "UpRank",
    note: "Lead and client platform",
    want: "leads in one place",
    get: "one platform",
    line: "Leads, clients and websites for Australian trades businesses.",
    role: "Main developer",
    when: "2026",
    status: "Client platform",
    tools: "Next.js, TypeScript, Supabase",
    built: [
      "Built most of its lead handling, client onboarding and website builder.",
      "Built local rank tracking with map grid scans and monthly client reports.",
      "Automated Google Business Profile posting and domain set-up.",
      "Connected ServiceM8 and Xero.",
    ],
    scene: ["builder", "portal"],
    rows: [["builder", "portal"]],
  },
  {
    slug: "maxim",
    hue: "mx",
    name: "Maxim",
    note: "iPhone app, in testing",
    want: "to price a card",
    get: "an iPhone app",
    line: "Recognises trading cards with the camera and shows their price.",
    role: "Developer",
    when: "Nov 2026 to now",
    status: "In testing on Apple’s TestFlight",
    tools: "Swift, SwiftUI, Python",
    built: [
      "Recognises cards with the camera and works without a connection.",
      "Reads the grade on a graded card’s label, and asks when it cannot read one.",
      "A daily job refreshes card data and prices.",
    ],
    scene: ["graded", "collection", "history"],
    rows: [["graded", "collection", "history"]],
  },
  {
    slug: "mystica",
    hue: "my",
    name: "Mystica",
    note: "Android app",
    want: "your cards read",
    get: "an Android app",
    line: "Tarot and palm readings, written by AI.",
    role: "Developer",
    when: "2025",
    status: "Android app",
    tools: "Kotlin, Jetpack Compose, Firebase, OpenAI",
    built: [
      "AI writes each reading from the card drawn and the question asked.",
      // The word joiner keeps a line from ending in "GPT-".
      "Takes a palm photo in the app, and GPT-\u20604o reads it.",
      "Keeps readings on the phone and syncs them to Firestore.",
    ],
    scene: ["spread", "home", "reading"],
    rows: [["spread", "home", "reading"]],
  },
  {
    slug: "cash-float",
    hue: "ex",
    name: "Cash float",
    note: "Exist Software Labs, 2025",
    want: "casino cash tracked",
    get: "a full record",
    line: "A cash-float system for a casino, built at Exist Software Labs.",
    role: "Software engineer",
    when: "2025",
    status: "Past work",
    tools: "Java, Spring Boot, Keycloak, PostgreSQL, Angular",
    built: [
      "Lead backend contributor on the casino’s cash-float system.",
      "Permissions are checked on the server for every request, with a full audit trail.",
      "Also built features for HR and government permit systems.",
    ],
    scene: ["templates"],
    rows: [["templates"], ["reports"]],
    caption: "These screens show test entries.",
  },
];

/** x, y, width and height of the part of a picture, each as a share of it. */
export type Crop = [number, number, number, number];

export type Piece = {
  picture: PictureId;
  crop: Crop;
  slug: string;
  /** Centre and width on a 1280 x 720 screen. */
  wide: [number, number, number];
  /**
   * On a phone: centre x on a 390 px screen, distance from the words (negative
   * above them, 1 at the screen's edge) and width. Left out on phones if absent.
   */
  phone?: [number, number, number];
  /** How far in front of the page it floats. */
  depth: number;
};

export const pieces: Piece[] = [
  { picture: "chat", crop: [0.728, 0.335, 0.256, 0.567], slug: "store-chat", wide: [129, 234, 170], phone: [52, -0.42, 92], depth: 40 },
  { picture: "followUps", crop: [0.729, 0.378, 0.243, 0.127], slug: "staff-crm", wide: [498, 108, 200], depth: -30 },
  { picture: "graded", crop: [0.08, 0.678, 0.84, 0.108], slug: "maxim", wide: [768, 106, 190], phone: [262, -0.82, 150], depth: 20 },
  { picture: "home", crop: [0.24, 0.22, 0.52, 0.38], slug: "mystica", wide: [1162, 212, 132], phone: [352, -0.36, 76], depth: 50 },
  { picture: "templates", crop: [0, 0.015, 0.116, 0.47], slug: "cash-float", wide: [270, 172, 82], depth: -20 },
  { picture: "portal", crop: [0.05, 0.178, 0.436, 0.141], slug: "uprank", wide: [1002, 152, 122], phone: [178, -0.42, 96], depth: -10 },
  { picture: "collection", crop: [0.505, 0.48, 0.45, 0.27], slug: "maxim", wide: [100, 502, 112], phone: [44, 0.42, 74], depth: 20 },
  { picture: "portal", crop: [0.045, 0.434, 0.91, 0.134], slug: "uprank", wide: [1150, 392, 184], depth: -30 },
  { picture: "leads", crop: [0.2036, 0.3035, 0.185, 0.211], slug: "staff-crm", wide: [286, 616, 194], phone: [168, 0.52, 134], depth: 30 },
  { picture: "builder", crop: [0.26, 0.175, 0.5, 0.335], slug: "uprank", wide: [606, 640, 226], depth: -20 },
  { picture: "spread", crop: [0.08, 0.36, 0.84, 0.4], slug: "mystica", wide: [966, 592, 158], phone: [316, 0.5, 112], depth: 10 },
  { picture: "history", crop: [0.03, 0.555, 0.94, 0.215], slug: "maxim", wide: [1164, 544, 168], depth: -40 },
];

export const replies = {
  title: "Facebook and Instagram comment replies",
  body: "The AI only picks from replies Lock Jaw approved. Complaints, injuries and orders go to staff.",
  status: "Also for Lock Jaw. Built and tested, switched off.",
};

export const experience = [
  { when: "Sep 2026 to now", org: "Lock Jaw", role: "Software engineer, remote", body: "Store chat, staff CRM and comment replies" },
  { when: "Nov 2026 to now", org: "Maxim", role: "Developer", body: "iPhone app that recognises trading cards" },
  { when: "2026", org: "UpRank", role: "Main developer, remote", body: "Lead and client platform for trades businesses" },
  { when: "2025", org: "Exist Software Labs", role: "Software engineer, Manila", body: "Casino cash float, HR and permit systems" },
  { when: "2025", org: "Mystica", role: "Developer", body: "Android app for tarot and palm readings" },
  { when: "2025", org: "De La Salle University", role: "B.S. Computer Science, Manila", body: "Major in Software Technology" },
];

export const skills = [
  { name: "Frontend", items: "React, Next.js, TypeScript, Angular, Tailwind CSS, SwiftUI, Jetpack Compose" },
  { name: "Backend", items: "Node.js, Java, Spring Boot, REST APIs, webhooks, job queues" },
  { name: "AI", items: "OpenAI and Claude models, tool use, guardrails, Claude Code" },
  { name: "Data", items: "PostgreSQL, Supabase, SQLite, Firebase, migrations, row-level security" },
  { name: "Security", items: "Keycloak, role-based access, JWT, audit logging" },
  { name: "Languages", items: "TypeScript, JavaScript, Java, Python, Swift, Kotlin" },
];
