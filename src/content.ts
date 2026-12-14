// ─────────────────────────────────────────────────────────────
//  All the words + links on the site. Edit here, nothing else.
//  Pictures go in /public/images (see public/images/IMAGES.md).
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Bethany Finesse",
  url: "https://bethanyfinesse.com",
  description:
    "Bethany Finesse — designer, video editor and front-end developer. I redesign websites so they're actually easy to use, and I can make pretty much anything else you can picture.",
};

export const CONTACT = {
  email: "hello@bethanyfinesse.com",
  linkedin: "https://www.linkedin.com/in/bethanyfinesse",
  instagram: "https://www.instagram.com/bethanyfinesse",
  github: "https://github.com/bethanyfinesse",
  resume: "/resume.pdf",
  replyTime: "2–3 days",
};

export const NAV = [
  { id: "about", label: "about" },
  { id: "what-i-do", label: "what i do" },
  { id: "designs", label: "designs" },
  { id: "projects", label: "projects" },
] as const;

export const HERO = {
  hey: "hey, i'm",
  first: "BETHANY",
  last: "FINESSE",
  left: "GRAPHIC DESIGNER / Software Engineer",
  right: "BY BETHANY FINESSE",
  role: "graphic designer + software engineer",
  pitch: "i redesign websites so they're actually easy to use — and make pretty much anything else you can picture.",
};

/* ── ABOUT ─────────────────────────────────────────────── */
export const ABOUT_SLIDES = [
  { key: "hi", word: "hi" },
  { key: "experience", word: "Experience" },
  { key: "leadership", word: "Leadership" },
  { key: "awards", word: "Awards" },
] as const;

export const BIO =
  "a designer, video editor and front-end developer studying computer science at UNT. mostly, i redesign websites so they're actually easy to use — and i can make pretty much anything else you can picture.";
export const NOW = "now — co-op @ givelify · pr chair @ nsbe · president @ herScript";

export const EXPERIENCE = [
  {
    title: "software engineering co-op", org: "givelify", dates: "aug 2026 — now", tag: "givelify · now",
    blurb: "product design, ui/ux + the react front end of a new internal platform, built from the ground up.",
    tools: ["react", "figma", "git + github"],
  },
  {
    title: "software engineering intern", org: "givelify", dates: "may — aug 2026", tag: "givelify · summer '26",
    blurb: "redesigned + rebuilt the react front end of an ai-powered internal platform used by 50+ engineers.",
    tools: ["react", "figma", "git + github"],
  },
  {
    title: "graphic designer", org: "heritage christian church", dates: "jun 2018 — now", tag: "heritage · since '18",
    blurb: "flyers, socials and event visuals — where i learned to design for a real audience.",
    tools: ["photoshop"],
  },
];
export const SCHOOL = "unt b.s. computer science, may 2028 · collin college a.s. cs, 2025";
export const TOOLS: { name: string; mono: string; used: string }[] = [
  { name: "javascript", mono: "JS", used: "earthy's bad choices" },
  { name: "typescript", mono: "TS", used: "budget buddy · chatartifact builder" },
  { name: "c++", mono: "C++", used: "unt coursework" },
  { name: "html", mono: "<>", used: "every build" },
  { name: "css", mono: "{}", used: "bridgemind · earthy's" },
  { name: "react", mono: "Re", used: "givelify · aimend · budget buddy" },
  { name: "react native", mono: "RN", used: "bridgemind" },
  { name: "expo", mono: "Ex", used: "bridgemind" },
  { name: "vite", mono: "Vi", used: "aimend" },
  { name: "transformers.js", mono: "Tf", used: "aimend" },
  { name: "git + github", mono: "Gt", used: "daily" },
  { name: "figma", mono: "Fg", used: "givelify · nsbe · this site" },
  { name: "photoshop", mono: "Ps", used: "heritage" },
  { name: "canva", mono: "Cv", used: "nsbe · herScript" },
];

export const LEADERSHIP = [
  {
    org: "herScript", key: "herscript", meta: "unt nonprofit org · jun 2025 — now", chips: ["nonprofit", "40+ members"],
    caption: "workshops + events",
    roles: [
      { role: "president", dates: "jan 2026 — now", text: "set the org's direction, lead the exec board, build partnerships." },
      { role: "event coordinator", dates: "jun 2025 — jan 2026", text: "designed + ran workshops and events for 40+ members." },
    ],
  },
  {
    org: "NSBE", key: "nsbe", meta: "unt chapter · jan 2026 — now", chips: ["chapter", "pr + comms"],
    caption: "chapter events + recaps",
    roles: [
      { role: "pr chair", dates: "jul 2026 — now", text: "social strategy + event promo that grows the chapter's visibility." },
      { role: "communications ambassador", dates: "jan — jul 2026", text: "flyers, graphics, recap videos + chapter photography." },
    ],
  },
];

export const AWARDS = [
  { name: "BridgeMind", badge: "1st place", event: "hackathon", device: "phone" as const, slug: "bridgemind",
    text: "an app connecting international students with culturally aware therapists + peers.", stack: ["react native", "expo", "css"] },
  { name: "Earthy's Bad Choices", badge: "1st place", event: "hackathon · built in 4 hours", device: "laptop" as const, slug: "earthys-bad-choices",
    text: "a sustainability sim showing how everyday choices hit the planet.", stack: ["typescript", "javascript", "css"] },
  { name: "AiMEND", badge: "built", event: "nsbe ai impact-a-thon", device: "laptop" as const, slug: "aimend",
    text: "cuts ai water use by trimming prompts + routing requests, with a small model running in-browser.", stack: ["react", "vite", "transformers.js"] },
];

/* ── WHAT I DO ─────────────────────────────────────────── */
export const OFFERS = [
  {
    key: "redesigns", num: "01", tab: "website redesigns", badge: "★ main", title: "website redesigns.",
    copy: "your site already exists — it's just not working for you. i find what's confusing, redesign it, then build it for real.",
    steps: ["look", "design", "build"], cta: "start a redesign →", topic: "a website redesign",
    link: { label: "see one i did →", href: "/work/cafe-luna" },
  },
  {
    key: "anything", num: "02", tab: "anything you can picture", badge: "also", title: "anything you can picture.",
    copy: "apps, flyers, event graphics, a video edit, something weird. if it's not a redesign, ask anyway — i probably can.",
    steps: ["tell me", "i sketch it", "i make it"], cta: "send a request →", topic: "a request",
    link: { label: "see what i've made →", href: "/#designs" },
  },
] as const;

/* ── DESIGNS ───────────────────────────────────────────── */
export type DeviceKind = "laptop" | "phone" | "tablet" | "imac";
export const DESIGNS: { slug: string; name: string; device: DeviceKind; meta: string; caseStudy?: string }[] = [
  { slug: "tour-posters", name: "tour posters", device: "imac", meta: "poster series · music" },
  { slug: "cafe-luna", name: "café luna", device: "laptop", meta: "web redesign · food & drink", caseStudy: "/work/cafe-luna" },
  { slug: "bloom-studio", name: "bloom studio", device: "tablet", meta: "brand site · florist" },
  { slug: "budget-buddy-app", name: "budget buddy", device: "phone", meta: "app ui · finance" },
];

/* ── PROJECTS ──────────────────────────────────────────── */
export const PROJECTS = [
  {
    slug: "budget-buddy", n: "01", kind: "app", name: "Budget Buddy", tags: ["2026", "react", "typescript", "firebase"],
    text: "a budgeting app with a live dashboard — log what you spend, see where it goes, and stop wondering where the money went.",
    demo: "", repo: CONTACT.github, caseStudy: "/projects/budget-buddy",
  },
  {
    slug: "chatartifact-builder", n: "02", kind: "tool", name: "ChatArtifact Builder", tags: ["2026", "react", "typescript", "ui system"],
    text: "a chatbot UI kit — components for chats that can render artifacts.",
    demo: "", repo: CONTACT.github, caseStudy: "",
  },
];

/* ── CASE STUDIES ──────────────────────────────────────── */
export const CAFE_LUNA = {
  title: "Café Luna",
  meta: "web redesign · food & drink · 6 weeks",
  summary: "A cosy café's site, rebuilt so people find the menu and order in two taps.",
  chips: ["lead designer", "figma · webflow", "+32% orders"],
  tabs: [
    { key: "research", label: "01 research", title: "research",
      body: "i watched regulars try to order on their phones. the menu was a pdf three clicks deep, the hours were in the footer, and the order button changed name on every page. people gave up and called." },
    { key: "design", label: "02 design", title: "design",
      body: "the old site buried the menu three clicks deep. i rebuilt the homepage around one job — see today's menu and order — with big tap targets, the hours up top, and a warm palette pulled from the café itself." },
    { key: "results", label: "03 results", title: "results",
      body: "online orders went up 32% in the first month. fewer phone calls asking for the hours, and the owner can update the menu herself in webflow." },
  ],
};

export const BUDGET_BUDDY = {
  title: "Budget Buddy",
  summary: "a budgeting app with a live dashboard: log what you spend in one tap and see where it went in five seconds.",
  tags: ["app", "react", "typescript", "firebase"],
  tabs: [
    { key: "problem", label: "the problem",
      body: "i kept losing track of small spends — coffee, rides, “just one thing”. every budgeting app i tried had twelve menus, wanted my bank login and made me feel guilty. i wanted to know where my money went in under five seconds, from my phone, without a spreadsheet." },
    { key: "fix", label: "the fix",
      body: "you don't think in categories, you think in moments. so logging starts with one tap — the amount — and the app guesses the rest from time and place. the dashboard shows just this month, in one calm chart, and syncs to every device the second you save." },
    { key: "build", label: "how i built it",
      body: "react + typescript on the front end, one component per card so the dashboard stays easy to change. firebase handles auth and live sync. i memoised the totals and eased every update so the numbers never jump." },
  ],
};
