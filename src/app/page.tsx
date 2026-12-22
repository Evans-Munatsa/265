import {
  ArrowUpRight,
  Blocks,
  Bot,
  Code2,
  LifeBuoy,
  Mail,
  MonitorSmartphone,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { Countdown } from "@/components/Countdown";
import { WaitlistForm } from "@/components/WaitlistForm";
import { investorMailto, site } from "@/config/site";

const services = [
  {
    icon: Code2,
    title: "Custom web apps",
    text: "Portals, dashboards and platforms engineered around how your business actually works.",
  },
  {
    icon: MonitorSmartphone,
    title: "Websites that convert",
    text: "Fast, accessible, SEO-ready sites with a CMS your team can run without a developer.",
  },
  {
    icon: Blocks,
    title: "Mobile apps",
    text: "Cross-platform iOS and Android apps with React Native, built to ship and scale.",
  },
  {
    icon: Bot,
    title: "AI & automation",
    text: "AI assistants, document processing and workflow automation that give your team hours back.",
  },
];

const stats = [
  { value: "10+", label: "years engineering production software" },
  { value: "10+", label: "platforms shipped for clients" },
  { value: "Full-stack", label: "web · mobile · cloud · AI" },
];

const stack = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Vercel", "React Native", "AI / LLMs", "Tailwind CSS"];

const pillars = [
  {
    icon: TrendingUp,
    title: "The opportunity",
    text: "Businesses everywhere are under pressure to digitise and adopt AI, but most are stuck choosing between expensive enterprise consultancies and off-the-shelf templates that don't fit.",
  },
  {
    icon: Sparkles,
    title: "Our approach",
    text: "Senior engineering quality with studio-level speed: custom, AI-ready software built with a modern, proven stack, from first workshop to long-term support.",
  },
  {
    icon: LifeBuoy,
    title: "The model",
    text: "Project builds, plus recurring care & growth plans, plus productised AI automations. That's high-value delivery with a base of recurring revenue.",
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Background effects */}
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <div
        aria-hidden
        className="glow pointer-events-none absolute left-1/2 top-[-260px] h-[620px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(163,230,53,0.28),rgba(163,230,53,0.06)_55%,transparent)] blur-2xl"
      />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 pt-8">
        <Logo />
        <a
          href={investorMailto}
          className="hidden items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-soft transition hover:border-lime/60 hover:text-white sm:flex"
        >
          Investor enquiries <ArrowUpRight className="size-4" />
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-20 text-center sm:pt-28">
        <span className="rise inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-sm text-lime-soft">
          <span className="pulse-dot size-2 rounded-full bg-lime" />
          Launching 1 January 2027 · {site.location}
        </span>

        <h1 className="rise mt-8 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-7xl" style={{ animationDelay: "80ms" }}>
          Software that moves your business{" "}
          <span className="bg-gradient-to-r from-lime to-lime-soft bg-clip-text text-transparent">forward.</span>
        </h1>

        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-slate-soft sm:text-xl" style={{ animationDelay: "160ms" }}>
          265Studios is a product studio crafting <strong className="font-medium text-white">custom apps, websites and AI-powered software</strong> for
          ambitious businesses. Something big is being built.
        </p>

        <div className="rise mt-10" style={{ animationDelay: "240ms" }}>
          <Countdown to={site.launchDate} />
        </div>

        <div className="rise mt-10 flex w-full flex-col items-center gap-4" style={{ animationDelay: "320ms" }}>
          <WaitlistForm />
          <a href={investorMailto} className="group inline-flex items-center gap-1.5 text-sm text-slate-soft transition hover:text-lime">
            Are you an investor or partner? <span className="underline underline-offset-4">Request our pitch deck</span>
            <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      {/* Tech marquee */}
      <section aria-label="Technology we build with" className="relative z-10 border-y border-white/10 bg-white/[0.02] py-5">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="marquee flex shrink-0 gap-12 pr-12">
            {[...stack, ...stack].map((t, i) => (
              <span key={i} className="flex items-center gap-3 whitespace-nowrap text-lg font-medium text-slate-soft/70">
                <span className="size-1.5 rounded-full bg-lime/70" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-lime">What we build</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          One studio for the software your business runs on.
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-3xl border border-white/10 bg-navy-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/40 hover:shadow-[0_20px_60px_-20px_rgba(163,230,53,0.35)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-lime/10 text-lime transition group-hover:bg-lime group-hover:text-navy">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-soft/80">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Credibility */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-navy-2 to-navy-3 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-lime">Built on real experience</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Founded by an engineer who ships.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-soft">
              265Studios is led by <strong className="font-medium text-white">{site.founder.name}</strong>, a senior full-stack engineer with over a
              decade of building production software, from healthcare and transport platforms to recruitment tech, custom CMS products and
              API-driven automation. Today he leads engineering at a growing recruitment-technology company.
            </p>
            <a
              href={site.founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-lime underline-offset-4 hover:underline"
            >
              Meet the founder on LinkedIn <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="grid gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-navy/60 px-6 py-5">
                <div className="text-3xl font-bold text-lime">{s.value}</div>
                <div className="mt-1 text-slate-soft/80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor pillars */}
      <section id="investors" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-lime">Why 265Studios</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          A studio built for the AI era, starting in Cape Town and building for the world.
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-white/10 p-7">
              <Icon className="size-7 text-lime" />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-soft/80">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-lime px-8 py-14 text-navy sm:px-14">
          <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-white/30 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <Rocket className="size-9" />
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Let&apos;s build what&apos;s next, together.</h2>
              <p className="mt-4 max-w-xl text-lg text-navy/80">
                Investors, partners and early clients: we&apos;d love to talk. Get the pitch deck or book an intro call.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={investorMailto}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-4 text-lg font-bold text-white transition hover:bg-navy-3"
              >
                <Users className="size-5" /> Request the pitch deck
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-navy px-6 py-4 text-lg font-bold transition hover:bg-navy hover:text-white"
              >
                <Mail className="size-5" /> {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-soft/60 sm:flex-row">
          <Logo size="sm" />
          <p>© 2026 265Studios · {site.location}</p>
          <div className="flex gap-5">
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href={`mailto:${site.email}`} className="hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
