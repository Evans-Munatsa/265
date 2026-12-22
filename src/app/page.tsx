import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Nav } from "@/components/Nav";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageTransition } from "@/components/PageTransition";
import { LocalTime } from "@/components/LocalTime";
import { mailto, site } from "@/config/site";
import {
  caseStudies,
  clientLogos,
  experience,
  faqs,
  process,
  projects,
  promises,
  servicesEnterprise,
  servicesGrowing,
  standards,
} from "@/data/content";

/* ── Small building blocks ──────────────────────────────────────── */

function SectionLabel({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-muted"}`}>
      <span className={dark ? "text-lime" : "text-lime-deep"}>({n})</span>
      <span className={`h-px w-8 ${dark ? "bg-white/20" : "bg-ink/20"}`} />
      {children}
    </p>
  );
}

function BrowserFrame({ src, alt, url, sizes }: { src: string; alt: string; url: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_40px_100px_-40px_rgba(11,18,32,0.45)] sm:rounded-2xl">
      <div className="flex items-center gap-2 border-b border-ink/[0.07] bg-paper-2/70 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="mx-auto truncate rounded-md bg-white px-10 py-0.5 font-mono text-[11px] text-muted">
          {url.replace("https://", "")}
        </span>
        <span className="w-[42px]" />
      </div>
      <Image src={src} alt={alt} width={1440} height={900} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

const host = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

// Everything with a live screenshot, used by the hero marquee.
const showcase = [
  ...caseStudies.map((c) => ({ client: c.client, region: c.region, image: c.image })),
  ...projects.flatMap((p) => (p.image ? [{ client: p.client, region: p.region, image: p.image }] : [])),
];

/* ── Page ───────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Nav />
      <PageTransition>
      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section id="top" className="relative overflow-hidden pt-36 sm:pt-44">
          <div aria-hidden className="gridlines pointer-events-none absolute inset-0 -z-10" />
          <div className="mx-auto max-w-6xl px-6">
            <div className="rise flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>Software studio · Cape Town</span>
              <span className="hidden sm:inline">Live in UK · Ireland · USA · South Africa</span>
            </div>

            {/* Each line slides up from behind a mask, then the lime dot pops in */}
            <h1 className="mt-10 text-[clamp(3.1rem,10.4vw,9.25rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              <span className="line-mask">
                <span style={{ animationDelay: "120ms" }}>Custom software,</span>
              </span>
              <span className="line-mask">
                <span style={{ animationDelay: "240ms" }}>
                  <span className="text-ink/35">built</span> properly
                  <span aria-hidden className="dot-pop ml-[0.04em] inline-block size-[0.17em] rounded-full bg-lime align-baseline" />
                </span>
              </span>
            </h1>

            <div
              className="rise mt-14 grid gap-10 border-t border-ink/10 pt-8 lg:grid-cols-12"
              style={{ animationDelay: "180ms" }}
            >
              <p className="max-w-xl text-lg leading-relaxed text-muted lg:col-span-6">
                265Studios designs, builds and looks after websites, platforms, apps and AI tools for organisations that can&apos;t
                afford to get it wrong, from healthcare groups in the UK, Ireland and the US to founder-led businesses in South
                Africa.
              </p>
              <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink py-4 pl-7 pr-6 font-medium text-white transition hover:bg-ink-2"
                  >
                    Start a project
                    <ArrowRight className="size-4 transition duration-300 group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/15 py-4 pl-7 pr-6 font-medium transition hover:border-ink"
                  >
                    See the work
                    <ArrowDownRight className="size-4 transition duration-300 group-hover:translate-y-0.5" />
                  </a>
                </div>
                <dl className="grid grid-cols-3 gap-4">
                  {[
                    ["10+", "years engineering"],
                    ["10+", "platforms live"],
                    ["4", "countries"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{v}</dd>
                      <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{l}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Real client work, moving slowly. Pauses on hover; static and scrollable with reduced motion. */}
          <div className="rise marquee-wrap mt-20 overflow-hidden pb-6" style={{ animationDelay: "300ms" }}>
            <ul className="marquee flex w-max gap-5 pr-5" aria-label="Recent client websites">
              {[...showcase, ...showcase].map((p, i) => {
                const dup = i >= showcase.length;
                return (
                  <li key={`${p.client}-${i}`} aria-hidden={dup || undefined} className="w-[280px] shrink-0 sm:w-[420px]">
                    <figure>
                      <div className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_24px_60px_-30px_rgba(11,18,32,0.4)]">
                        <Image
                          src={p.image}
                          alt={dup ? "" : `${p.client} website`}
                          width={1440}
                          height={900}
                          sizes="(max-width: 640px) 280px, 420px"
                          loading="eager"
                          className="h-auto w-full"
                        />
                      </div>
                      <figcaption className="mt-3 flex justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                        <span className="truncate">{p.client}</span>
                        <span className="shrink-0">{p.region}</span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── Clients ──────────────────────────────────────────── */}
        <section id="partners" aria-labelledby="partners-title" className="grain mt-20 bg-navy py-24 text-white sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionLabel n="01" dark>
                  Partners &amp; clients
                </SectionLabel>
                <h2 id="partners-title" className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                  Trusted by teams in four countries.
                </h2>
              </div>
              <p className="text-white/60 lg:col-span-4 lg:col-start-9">
                Healthcare, education, transport, recruitment, food and non-profit. Organisations large and small, all with real
                users depending on what we build.
              </p>
            </div>

            <ul className="reveal mt-14 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5">
              {clientLogos.map((c) => (
                <li
                  key={c.name}
                  className="group relative grid aspect-[3/2] place-items-center border-b border-r border-white/10 p-6 transition-colors duration-500 hover:bg-white/[0.03]"
                >
                  {c.tile ? (
                    <span className="block rounded-lg bg-white px-2 py-1 opacity-85 transition duration-500 group-hover:opacity-100">
                      <Image src={c.src} alt={c.name} width={c.w} height={c.h} unoptimized className="h-12 w-auto sm:h-14" />
                    </span>
                  ) : (
                    <Image
                      src={c.src}
                      alt={c.name}
                      width={c.w}
                      height={c.h}
                      unoptimized
                      className={`w-auto opacity-85 transition duration-500 group-hover:opacity-100 ${
                        c.large ? "h-16 sm:h-20" : c.src.endsWith(".png") ? "h-12 sm:h-14" : "h-9 sm:h-10"
                      } ${c.invert ? "brightness-0 invert" : ""}`}
                    />
                  )}
                  <span className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-[10px] uppercase tracking-wider text-white/0 transition duration-500 group-hover:text-white/45">
                    {c.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Selected work ────────────────────────────────────── */}
        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
          <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionLabel n="02">Selected work</SectionLabel>
              <h2 id="work-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-7xl">
                Real platforms, <span className="text-ink/35">live and in use today.</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted lg:col-span-3 lg:col-start-10 lg:text-right">
              {caseStudies.length + projects.length} projects · 4 countries
            </p>
          </div>

          {/* Featured case studies */}
          <div className="mt-20 grid gap-32">
            {caseStudies.map((cs, i) => (
              <article key={cs.slug} aria-labelledby={`cs-${cs.slug}`}>
                <a
                  href={cs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block"
                  aria-label={`Visit the ${cs.client} website (opens in a new tab)`}
                >
                  {/* Outer wrappers run the scroll animations; inner ones handle hover, so the two never fight over transform */}
                  <div className="reveal-media">
                    <div className="transition duration-700 ease-out-expo group-hover:-translate-y-1.5">
                      <BrowserFrame
                        src={cs.image}
                        alt={`${cs.client} website, desktop`}
                        url={cs.url}
                        sizes="(max-width: 1200px) 100vw, 1152px"
                      />
                    </div>
                  </div>
                  <div className="reveal-late absolute -bottom-10 right-5 hidden w-[19%] sm:block lg:right-10">
                    <div className="overflow-hidden rounded-[22px] border-[5px] border-ink bg-ink shadow-[0_30px_60px_-20px_rgba(11,18,32,0.6)] transition duration-700 ease-out-expo group-hover:-translate-y-4">
                      <Image src={cs.mobile} alt={`${cs.client} website, mobile`} width={780} height={1688} sizes="220px" className="h-auto w-full" />
                    </div>
                  </div>
                </a>

                <div className="reveal mt-16 grid gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: cs.accent }}>
                      Case study {String(i + 1).padStart(2, "0")} · {cs.client}
                    </p>
                    <h3 id={`cs-${cs.slug}`} className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                      {cs.title}
                    </h3>
                    <p className="mt-5 text-lg leading-relaxed text-muted">{cs.summary}</p>
                    <ul className="mt-8 grid gap-3">
                      {cs.built.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px]">
                          <Check className="mt-0.5 size-4 shrink-0 text-lime-deep" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="divide-y divide-ink/10 border-y border-ink/10 text-[15px] lg:col-span-4 lg:col-start-9 lg:self-start">
                    {[
                      ["Client", cs.client],
                      ["Market", cs.region],
                      ["Sector", cs.sector],
                      ["Stack", cs.stack.join(", ")],
                    ].map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[88px_1fr] gap-4 py-3.5">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                    <div className="grid grid-cols-[88px_1fr] gap-4 py-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Live</dt>
                      <dd>
                        <a
                          href={cs.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/l inline-flex items-center gap-1 font-medium underline decoration-lime decoration-2 underline-offset-4 hover:decoration-lime-deep"
                        >
                          {host(cs.url)}
                          <ArrowUpRight className="size-4 transition group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          {/* Project index */}
          <div className="reveal mt-40 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-10">
            <h3 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
              More work, from global healthcare to local non-profits.
            </h3>
            <p className="max-w-xs text-muted">The same care on every build, whatever the size of the organisation.</p>
          </div>

          <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.map((p, i) => {
              const inner = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-navy">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={`${p.client} website`}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover object-top transition duration-[1.2s] ease-out-expo group-hover:scale-[1.035]"
                      />
                    ) : (
                      p.logo && (
                        <div className="grain grid size-full place-items-center">
                          <Image src={p.logo.src} alt={p.client} width={p.logo.w} height={p.logo.h} unoptimized className="h-16 w-auto sm:h-20" />
                        </div>
                      )
                    )}
                    {p.url && (
                      <span className="absolute right-4 top-4 grid size-11 translate-y-1 place-items-center rounded-full bg-lime text-ink opacity-0 shadow-lg transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ArrowUpRight className="size-5" />
                      </span>
                    )}
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-muted">
                    <span>
                      {String(i + caseStudies.length + 1).padStart(2, "0")} · {p.region}
                    </span>
                    <span className="truncate">{p.url ? host(p.url) : "Walkthrough on request"}</span>
                  </div>
                  <h4 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{p.client}</h4>
                  <p className="mt-1 text-[15px] text-ink-2/70">{p.sector}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-ink/10 px-3 py-1 text-xs text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              );
              return (
                <li key={p.client} className="reveal">
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                      aria-label={`${p.client}: visit the live website (opens in a new tab)`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Services ─────────────────────────────────────────── */}
        <section id="services" aria-labelledby="services-title" className="border-y border-ink/10 bg-white py-28 sm:py-36">
          <div className="mx-auto max-w-6xl px-6">
            <div className="reveal max-w-4xl">
              <SectionLabel n="03">Services</SectionLabel>
              <h2 id="services-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
                The same senior engineering, <span className="text-ink/35">whatever your size.</span>
              </h2>
            </div>
            <div className="mt-16 grid gap-6 lg:grid-cols-2">
              {[
                { label: "For growing businesses", lead: "Small teams that need a partner they can trust.", items: servicesGrowing },
                { label: "For enterprise & larger teams", lead: "Organisations with bigger platforms and higher stakes.", items: servicesEnterprise },
              ].map((track, idx) => (
                <div
                  key={track.label}
                  className={`reveal rounded-[28px] p-8 sm:p-11 ${idx ? "grain bg-navy text-white" : "border border-ink/10 bg-paper"}`}
                >
                  <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${idx ? "text-lime" : "text-lime-deep"}`}>
                    Track {idx ? "B" : "A"}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.025em]">{track.label}</h3>
                  <p className={`mt-2 ${idx ? "text-white/60" : "text-muted"}`}>{track.lead}</p>
                  <ul className={`mt-10 divide-y border-t ${idx ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10"}`}>
                    {track.items.map((s, n) => (
                      <li key={s.title} className="grid grid-cols-[40px_1fr] gap-2 py-6">
                        <span className={`font-mono text-xs ${idx ? "text-white/40" : "text-muted"}`}>
                          {String(n + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h4 className="text-lg font-semibold">{s.title}</h4>
                          <p className={`mt-1.5 text-[15px] leading-relaxed ${idx ? "text-white/65" : "text-muted"}`}>{s.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Craft: how it's built ────────────────────────────── */}
        <section id="craft" aria-labelledby="craft-title" className="grain bg-navy py-28 text-white sm:py-36">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
            <div className="reveal lg:col-span-5">
              <SectionLabel n="04" dark>
                Craft
              </SectionLabel>
              <h2 id="craft-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
                Engineered like it matters.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/65">
                Good design gets attention. Good engineering keeps it. Every 265Studios build is held to the same standards, from a
                five-page site to a multi-country platform.
              </p>

              {/* Illustrative release checklist */}
              <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-black/30 font-mono text-[13px] shadow-2xl">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="size-2.5 rounded-full bg-white/15" />
                  <span className="size-2.5 rounded-full bg-white/15" />
                  <span className="size-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 text-[11px] text-white/40">release-checklist</span>
                </div>
                <div className="space-y-2 p-5 leading-relaxed">
                  <p className="text-white/45">
                    <span className="text-lime">$</span> npm run check
                  </p>
                  {[
                    ["types", "strict mode"],
                    ["lint", "clean"],
                    ["tests", "passing"],
                    ["a11y", "keyboard & screen reader"],
                    ["perf", "budgets met"],
                    ["build", "ready to ship"],
                  ].map(([k, v]) => (
                    <p key={k} className="flex gap-3">
                      <span className="text-lime">✓</span>
                      <span className="w-14 text-white/85">{k}</span>
                      <span className="text-white/45">{v}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <ul className="grid gap-px self-start overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {standards.map((s, i) => (
                <li key={s.k} className="bg-navy p-7 sm:p-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")} / {s.k}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Process ──────────────────────────────────────────── */}
        <section id="process" aria-labelledby="process-title" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
          <div className="reveal">
            <SectionLabel n="05">Process</SectionLabel>
            <h2 id="process-title" className="mt-6 max-w-3xl text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
              A clear process, <span className="text-ink/35">with no surprises.</span>
            </h2>
          </div>
          <ol className="mt-16 grid border-t border-ink/10 md:grid-cols-5">
            {process.map((p, i) => (
              <li
                key={p.step}
                className={`reveal relative border-b border-ink/10 py-8 md:border-b-0 md:py-10 md:pr-6 ${i ? "md:border-l md:pl-6" : ""}`}
              >
                <span className="text-5xl font-semibold tracking-[-0.04em] text-ink/15">{p.step}</span>
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-lime-deep">{p.time}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="bg-paper p-7">
                <span className="grid size-8 place-items-center rounded-full bg-lime">
                  <Check className="size-4" />
                </span>
                <h3 className="mt-5 font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── About ────────────────────────────────────────────── */}
        <section id="about" aria-labelledby="about-title" className="border-y border-ink/10 bg-white py-28 sm:py-36">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
            <div className="reveal lg:col-span-6">
              <SectionLabel n="06">About</SectionLabel>
              <h2 id="about-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
                Founded by an engineer, <span className="text-ink/35">not a sales team.</span>
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-muted">
                265Studios was founded by <strong className="font-semibold text-ink">{site.founder.name}</strong>, a senior full-stack
                engineer with over ten years of building production software, from recruitment platforms and education systems to
                healthcare websites used across four countries.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                When you work with us, you work directly with the people writing your code. That keeps communication clear, decisions
                fast and quality high, whether you&apos;re a two-person startup or a multinational group.
              </p>
              <a
                href={site.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-1.5 font-medium underline decoration-lime decoration-2 underline-offset-4"
              >
                Connect with Evans on LinkedIn
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="reveal lg:col-span-5 lg:col-start-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Founder experience</p>
              <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                {experience.map((e) => (
                  <li key={e.org} className="grid grid-cols-[1fr_auto] gap-4 py-5">
                    <div>
                      <p className="font-semibold">{e.org}</p>
                      <p className="mt-0.5 text-[15px] text-muted">{e.role}</p>
                    </div>
                    <span className="font-mono text-xs text-muted">{e.years}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS", "React Native", "AI / LLMs"].map((t) => (
                  <span key={t} className="rounded-full border border-ink/10 bg-paper px-3 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto grid max-w-6xl gap-12 px-6 py-28 sm:py-36 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-32">
              <SectionLabel n="07">FAQ</SectionLabel>
              <h2 id="faq-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em]">
                Questions clients ask.
              </h2>
              <p className="mt-6 text-muted">
                Something else?{" "}
                <a href={mailto("A question")} className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">
                  Email us
                </a>
                .
              </p>
            </div>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/10 transition duration-300 group-open:rotate-45 group-open:border-lime group-open:bg-lime">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section id="contact" aria-labelledby="contact-title" className="grain bg-navy py-28 text-white sm:py-36">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
            <div className="reveal lg:col-span-5">
              <SectionLabel n="08" dark>
                Start a project
              </SectionLabel>
              <h2 id="contact-title" className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
                Tell us what you&apos;re building<span className="text-lime">.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/65">
                Share a few details and you&apos;ll get a thoughtful reply within one business day, with an honest view of how we can
                help, even if that means pointing you elsewhere.
              </p>
              <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
                <div className="grid grid-cols-[96px_1fr] gap-4 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/45">Email</dt>
                  <dd>
                    <a href={mailto("Project enquiry")} className="break-all font-medium transition hover:text-lime">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-4 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/45">Studio</dt>
                  <dd>{site.location}</dd>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-4 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/45">Local time</dt>
                  <dd>
                    <LocalTime /> SAST · overlaps UK &amp; EU hours
                  </dd>
                </div>
              </dl>
            </div>
            <div className="reveal rounded-[28px] bg-paper p-6 text-ink sm:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="grain overflow-hidden bg-navy text-white/60">
        <div className="mx-auto max-w-6xl border-t border-white/10 px-6 pt-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="max-w-[240px] text-lg font-medium leading-snug text-white">
                Custom software, built properly<span className="text-lime">.</span>
              </p>
              <p className="mt-3 text-sm text-white/50">Cape Town · working worldwide</p>
            </div>
            <nav aria-label="Footer: sections" className="grid content-start gap-2 text-sm">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-white/35">Studio</p>
              <a href="#work" className="hover:text-white">Work</a>
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#process" className="hover:text-white">Process</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </nav>
            <nav aria-label="Footer: elsewhere" className="grid content-start gap-2 text-sm">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-white/35">Elsewhere</p>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
              <a href={mailto("Hello")} className="hover:text-white">Email</a>
            </nav>
            <div className="grid content-start gap-2 text-sm">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-white/35">Cape Town</p>
              <p>
                <LocalTime /> SAST
              </p>
              <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
            </div>
          </div>
        </div>

        {/* Signature: the logo at display size, balanced by a closing call to action */}
        <div className="mx-auto mt-20 flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-8 px-6 pb-10">
          <div aria-hidden className="reveal select-none font-[family-name:var(--font-logo)] text-white">
            <span className="flex items-end leading-[0.8]">
              <span className="text-[clamp(4.5rem,15vw,10.5rem)] font-bold tracking-[-0.06em]">265</span>
              <span className="mb-[0.12em] ml-[0.06em] inline-block size-[clamp(0.85rem,2.6vw,1.8rem)] rounded-full bg-lime" />
            </span>
            <span className="mt-3 block pl-1 text-[clamp(0.7rem,1.6vw,1.05rem)] font-medium tracking-[0.55em]">STUDIOS</span>
          </div>
          <a href="#contact" className="group mb-2 inline-flex items-center gap-4 text-lg text-white sm:text-xl">
            Have a project in mind?
            <span className="grid size-12 place-items-center rounded-full bg-lime text-ink transition duration-500 ease-out-expo group-hover:rotate-45 group-hover:scale-110">
              <ArrowUpRight className="size-5" />
            </span>
          </a>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 border-t border-white/10 px-6 py-6 font-mono text-[11px] uppercase tracking-wider text-white/35">
          <span>© 265Studios · {site.location}</span>
          <span>Designed &amp; engineered in-house</span>
        </div>
      </footer>
      </PageTransition>
    </>
  );
}
