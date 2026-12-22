// All page content. Edit text here without touching the layout.

// Partner & client logos (files in /public/clients), shown in their own colours on the dark Partners band.
// These are each brand's dark-background versions. "invert" makes a logo white (only for logos with no dark version).
// "tile" puts a logo on a white tile (for full-colour logos that disappear on navy).
// ⚠️ Confirm each client is happy to be listed before going live.
type ClientLogo = { name: string; src: string; w: number; h: number; invert?: boolean; tile?: boolean; large?: boolean };

export const clientLogos: ClientLogo[] = [
  { name: "Muve Healthcare Group", src: "/clients/muve-healthcare-dark.svg", w: 132, h: 48 },
  { name: "Muve Healthcare Ireland", src: "/clients/muve-ireland.svg", w: 132, h: 48 },
  { name: "Muve Healthcare USA", src: "/clients/muve-usa.svg", w: 132, h: 48 },
  { name: "Muve Futures", src: "/clients/muve-futures.svg", w: 118, h: 56 },
  { name: "Nurova Minds", src: "/clients/nurova.svg", w: 124, h: 48, invert: true },
  { name: "Fortis Secure Transport", src: "/clients/fortis-dark.svg", w: 128, h: 48 },
  { name: "David James Foundation", src: "/clients/david-james-foundation.svg", w: 130, h: 50 },
  { name: "Launchpath Recruitment", src: "/clients/launchpath.png", w: 623, h: 401 },
  { name: "The Parent Centre", src: "/clients/parent-centre.png", w: 768, h: 681, tile: true },
  { name: "Pure Good", src: "/clients/puregood.png", w: 768, h: 605, large: true },
];

export const caseStudies = [
  {
    slug: "nurova",
    client: "Nurova Minds",
    region: "United Kingdom",
    sector: "Healthcare · Neurodevelopmental services",
    title: "A calm, accessible home for ADHD & autism assessments",
    summary:
      "Nurova Minds supports children, young people and adults through ADHD and autism assessments. The website had to feel calm and clear for visitors navigating something deeply personal, and give the team full control without needing a developer.",
    built: [
      "25+ page custom Next.js website built from the brand's designs",
      "Assessment pathways for children, adults and professionals",
      "Custom content dashboard with editor, enquiries inbox and email notifications",
      "Accessibility-first build: clear structure, readable type, keyboard friendly",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Custom CMS"],
    image: "/work/nurova-desktop.png",
    mobile: "/work/nurova-mobile.png",
    url: "https://www.nurova.co.uk",
    accent: "#6B21A8",
  },
  {
    slug: "muve",
    client: "Muve Healthcare Group",
    region: "UK · Ireland · USA",
    sector: "Healthcare · Complex care",
    title: "One healthcare brand family, four websites",
    summary:
      "Muve is a specialist provider of complex care. They needed a consistent digital presence across their UK group, their Irish and US markets and Muve Futures, plus content tools their team could run day to day.",
    built: [
      "Websites for Muve Healthcare Group, Muve Ireland, Muve USA and Muve Futures",
      "Drag-and-drop page builder so staff create and edit pages themselves",
      "Shared, reusable component system keeping every site on-brand",
      "Fast, responsive, SEO-ready builds with built-in accessibility tools",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Page builder", "PostgreSQL"],
    image: "/work/muve-desktop.png",
    mobile: "/work/muve-mobile.png",
    url: "https://www.muvehealthcare.co.uk",
    accent: "#4F46E5",
  },
];

// Every other project, shown as a grid under the two case studies.
// With "image" a project shows a screenshot of the live site; without one, its logo on a navy panel.
// "logo" must be a dark-background (light-coloured) version, as it sits on navy.
type Project = {
  client: string;
  region: string;
  sector: string;
  text: string;
  tags: string[];
  url?: string;
  image?: string;
  logo?: { src: string; w: number; h: number };
};

export const projects: Project[] = [
  {
    client: "Muve Futures",
    region: "United Kingdom",
    sector: "Education · Alternative provision",
    text: "A bright, welcoming website for Muve's alternative-provision school for young people aged 4–25, with clear routes for families and referrers.",
    tags: ["Next.js", "Page builder", "Accessibility"],
    url: "https://www.muvefutures.co.uk",
    image: "/work/muve-futures-desktop.png",
  },
  {
    client: "Muve Healthcare USA",
    region: "United States",
    sector: "Healthcare · Staffing",
    text: "Muve's US web presence: a branded launch site with sign-ups, recruitment calls to action and an accessibility toolbar, live while the full site rolls out.",
    tags: ["Next.js", "Tailwind CSS", "Accessibility"],
    url: "https://www.muvehealthcare.com",
    image: "/work/muve-usa-desktop.png",
  },
  {
    client: "Muve Healthcare Ireland",
    region: "Ireland",
    sector: "Healthcare · Complex care",
    text: "The website for Muve's Irish market, built on the shared Muve component system and page builder so the local team runs its own content.",
    tags: ["Next.js", "Page builder", "Multi-market"],
    url: "https://www.muvehealthcare.ie",
    image: "/work/muve-ireland-desktop.png",
  },
  {
    client: "The Parent Centre",
    region: "South Africa",
    sector: "Non-profit · Family support",
    text: "Website for a Cape Town non-profit that has supported parents since 1983, covering programmes, publications and donations. Delivered with Brydon Projects.",
    tags: ["WordPress", "Donations", "Content"],
    url: "https://www.theparentcentre.org.za",
    image: "/work/parent-centre-desktop.png",
  },
  {
    client: "Pure Good",
    region: "South Africa",
    sector: "Food · Corporate catering",
    text: "Designed and built the live website for a Cape Town healthy-catering company serving corporates, schools and events, and looked after their web services.",
    tags: ["Web design", "Build", "Hosting & care"],
    url: "https://www.puregood.co.za",
    image: "/work/puregood-desktop.png",
  },
  {
    client: "Launchpath Recruitment",
    region: "South Africa",
    sector: "Recruitment · Platform",
    text: "Engineering leadership on a recruitment platform: technical direction, the hiring platform and its infrastructure, and mentoring the engineering team.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    url: "https://www.launchpath.co.za",
    image: "/work/launchpath-desktop.png",
  },
  {
    client: "Fortis Secure Transport",
    region: "United Kingdom",
    sector: "Transport · Secure travel",
    text: "Corporate website built from Figma designs, with a custom backend and the drag-and-drop page builder so the team manages content in-house.",
    tags: ["Next.js", "Custom backend", "Page builder"],
    url: "https://www.fortissecure.co.uk",
    image: "/work/fortis-desktop.png",
  },
  {
    client: "David James Foundation",
    region: "South Africa",
    sector: "Non-profit · Foundation",
    text: "Foundation website with a drag-and-drop page builder, secure staff login and a database-backed dashboard for managing content.",
    tags: ["Next.js", "PostgreSQL", "Page builder"],
    logo: { src: "/clients/david-james-foundation.svg", w: 130, h: 50 },
  },
];

// "How it's built": engineering standards applied to every project. Keep these to things you will always do.
export const standards = [
  { k: "type-safe", title: "Type-safe end to end", text: "Strict TypeScript from the database to the interface, so whole classes of bugs never reach production." },
  { k: "reviewed", title: "Tested & reviewed", text: "Every change is checked and reviewed before it ships, with staging links you can click through." },
  { k: "accessible", title: "Accessible by default", text: "Built towards WCAG 2.2 AA: keyboard support, screen readers, readable contrast and clear structure." },
  { k: "fast", title: "Fast on real devices", text: "Performance budgets and Core Web Vitals checked on mid-range phones, not just a developer laptop." },
  { k: "secure", title: "Secure & compliant", text: "Sensible security headers, least-privilege access and data handled with POPIA and GDPR in mind." },
  { k: "handover", title: "Clean handover", text: "Documentation, credentials and code in your own accounts. No lock-in, ever." },
];

export const servicesGrowing = [
  {
    title: "Websites that work for you",
    text: "Custom-built, fast and accessible sites with a CMS your team can actually use. No templates, no page-builder bloat.",
  },
  {
    title: "Web apps & client portals",
    text: "Booking systems, dashboards, member areas and internal tools that replace spreadsheets and manual admin.",
  },
  {
    title: "Care plans",
    text: "Hosting, updates, backups, security and small improvements every month, so your platform never goes stale.",
  },
];

export const servicesEnterprise = [
  {
    title: "Custom platforms & integrations",
    text: "Multi-site and multi-market platforms, APIs and integrations with the systems you already run.",
  },
  {
    title: "AI & automation",
    text: "Practical AI: document processing, assistants and workflow automation, built securely around your data.",
  },
  {
    title: "Senior engineering on demand",
    text: "An experienced engineer embedded in your team to unblock a roadmap, rescue a project or lead a build.",
  },
];

export const process = [
  { step: "01", title: "Discover", time: "Week 1–2", text: "Workshops to understand your goals, users and constraints. You get a clear scope and a fixed quote." },
  { step: "02", title: "Design", time: "Week 2–4", text: "Wireframes and designs (or we build from yours), signed off before a line of production code is written." },
  { step: "03", title: "Build", time: "Weekly", text: "Short cycles with a live staging link and a weekly demo, so you always see real progress." },
  { step: "04", title: "Launch", time: "Go-live", text: "Testing across devices, performance and accessibility checks, a smooth launch and training for your team." },
  { step: "05", title: "Look after", time: "Ongoing", text: "Monitoring, updates and improvements on a care plan, so the platform keeps working as you grow." },
];

export const promises = [
  { title: "Fixed quotes", text: "Agreed scope, agreed price. No surprise invoices." },
  { title: "You own everything", text: "Code, designs, data and accounts are yours from day one." },
  { title: "A senior engineer, directly", text: "You work with the person building your product. No account managers." },
  { title: "Honest advice", text: "If something isn't worth building, we'll tell you before you pay for it." },
];

export const faqs = [
  {
    q: "Do you work with companies outside South Africa?",
    a: "Yes. Our work is live in the UK, Ireland and the US as well as South Africa. We work remotely, overlap comfortably with UK and European hours, and can accommodate US time zones.",
  },
  {
    q: "How do you price projects?",
    a: "Most projects are fixed-price, based on an agreed scope after a short discovery. Ongoing work is a monthly care plan or retainer. You'll always know the cost before we start.",
  },
  {
    q: "Who owns the code and the website?",
    a: "You do. On final payment, all code, designs and content transfer to you, and your hosting and domain accounts are set up in your name.",
  },
  {
    q: "Can you take over an existing project?",
    a: "Yes. We start with a short technical review, tell you honestly what state it's in, then propose a plan to stabilise and improve it.",
  },
  {
    q: "How long does a project take?",
    a: "A business website typically takes 4–8 weeks; a custom web app or platform 2–4 months, depending on scope. You'll get a timeline with your quote.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Of course. We're happy to sign your NDA before you share any details.",
  },
];

export const experience = [
  { org: "Launchpath Recruitment", role: "Senior Full Stack Developer · leads engineering", years: "2026–now" },
  { org: "Independent engineer", role: "10+ client platforms across healthcare, transport, NPO & agencies", years: "2019–2026" },
  { org: "Skywalk Innovations", role: "Full Stack Developer", years: "2017" },
  { org: "GetSmarter (2U)", role: "Ruby on Rails Developer", years: "2015–2016" },
];
