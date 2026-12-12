// All the words on the site live here, so you can edit copy without touching layout.

export const SECTIONS = [
  { id: "about", label: "about" },
  { id: "what-i-do", label: "what i do" },
  { id: "designs", label: "designs" },
  { id: "projects", label: "projects" },
] as const;

export const CONTACT = {
  email: "hello@bethanyfinesse.com", // TODO: your real email
  linkedin: "https://www.linkedin.com/in/", // TODO
  instagram: "https://www.instagram.com/", // TODO
  resume: "/resume.pdf", // drop your PDF in /public/resume.pdf
  replyTime: "[ x days ]", // TODO
};

export const HERO = {
  hey: "hey, i'm",
  name: ["BETHANY", "FINESSE"],
  left: "GRAPHIC DESIGNER / Software Engineer",
  right: "BY BETHANY FINESSE",
};

export const ABOUT_SLIDES = ["hi", "experience", "leadership", "awards"] as const;

export const BIO =
  "a designer, video editor and front-end developer studying computer science at UNT. mostly, i redesign websites so they're actually easy to use — and i can make pretty much anything else you can picture.";
export const NOW = "now — co-op @ givelify · pr chair @ nsbe · president @ herScript";

export const EXPERIENCE = [
  { title: "software engineering co-op", org: "givelify", dates: "aug 2026 — now", blurb: "product design, ui/ux + the react front end of a new internal platform, built from the ground up." },
  { title: "software engineering intern", org: "givelify", dates: "may — aug 2026", blurb: "redesigned + rebuilt the react front end of an ai-powered internal platform used by 50+ engineers." },
  { title: "graphic designer", org: "heritage christian church", dates: "jun 2018 — now", blurb: "flyers, socials + event visuals." },
];
export const SCHOOL = "unt b.s. computer science, may 2028 · collin college a.s. cs, 2025";
export const TOOLS = ["javascript", "typescript", "c++", "html", "css", "react", "react native", "expo", "vite", "transformers.js", "git / github", "figma", "photoshop", "canva"];

export const LEADERSHIP = [
  {
    org: "herScript", meta: "unt nonprofit org · jun 2025 — now", chips: ["nonprofit", "40+ members"],
    roles: [
      { role: "president", dates: "jan 2026 — now", text: "set the org's direction, lead the exec board, build partnerships." },
      { role: "event coordinator", dates: "jun 2025 — jan 2026", text: "designed + ran workshops and events for 40+ members." },
    ],
    caption: "workshops + events",
  },
  {
    org: "NSBE", meta: "unt chapter · jan 2026 — now", chips: ["chapter", "pr + comms"],
    roles: [
      { role: "pr chair", dates: "jul 2026 — now", text: "social strategy + event promo that grows the chapter's visibility." },
      { role: "comms ambassador", dates: "jan — jul 2026", text: "flyers, graphics, recap videos + chapter photography." },
    ],
    caption: "chapter events",
  },
];

export const AWARDS = [
  { name: "BridgeMind", badge: "1st place", event: "hackathon", text: "an app connecting international students with culturally aware therapists + peers.", stack: ["react native", "expo", "css"], device: "phone" },
  { name: "Earthy's Bad Choices", badge: "1st place", event: "hackathon · built in 4 hours", text: "a sustainability sim on everyday choices.", stack: ["typescript", "css"], device: "laptop" },
  { name: "AiMEND", badge: "built", event: "nsbe ai impact-a-thon", text: "cuts ai water use by trimming prompts + routing requests.", stack: ["react", "transformers.js"], device: "laptop" },
] as const;

export const OFFERS = [
  {
    key: "redesigns", tab: "01 website redesigns", badge: "★ main", title: "website redesigns.",
    copy: "your site already exists — it's just not working for you. i find what's confusing, redesign it, then build it for real.",
    steps: "look  →  design  →  build", cta: "start a redesign →", link: "see one i did ↗",
  },
  {
    key: "anything", tab: "02 anything you can picture", badge: "also", title: "anything you can picture.",
    copy: "apps, flyers, event graphics, a video edit, something weird. if it's not a redesign, ask anyway — i probably can.",
    steps: "tell me  →  i sketch it  →  i make it", cta: "send a request →", link: "see what i've made ↗",
  },
] as const;

export const DESIGNS = [
  { name: "tour posters", device: "imac", slug: "tour-posters" },
  { name: "café luna", device: "laptop", slug: "cafe-luna", featured: true, meta: "web redesign · food & drink" },
  { name: "bloom studio", device: "tablet", slug: "bloom-studio" },
  { name: "budget buddy", device: "phone", slug: "budget-buddy-app" },
] as const;

export const PROJECTS = [
  { n: "01", kind: "app", name: "Budget Buddy", tags: ["2026", "react", "typescript", "firebase"], text: "a budgeting app with a live dashboard — log what you spend, see where it goes, and stop wondering where the money went." },
  { n: "02", kind: "tool", name: "ChatArtifact Builder", tags: ["2026", "react", "typescript", "ui system"], text: "a chatbot UI kit — components for chats that can render artifacts." },
] as const;
