"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { href: "#work", label: "Work" },
  { href: "#partners", label: "Clients" },
  { href: "#services", label: "Services" },
  { href: "#craft", label: "Craft" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the link for the section currently in view
    // (all sections are watched, so the highlight clears in sections without a nav link, e.g. FAQ)
    const sections = document.querySelectorAll("main section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4" style={{ viewTransitionName: "site-header" }}>
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ease-out-expo ${
          scrolled || open
            ? "border border-ink/10 bg-paper/95 shadow-[0_8px_30px_-12px_rgba(11,18,32,0.25)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <Link href="/#top" aria-label="265Studios, home" className="text-ink">
          <Logo size="sm" />
        </Link>

        <ul className="hidden items-center gap-1 text-[14.5px] lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={`/${l.href}`}
                aria-current={active === l.href ? "true" : undefined}
                className={`rounded-full px-3.5 py-2 transition ${
                  active === l.href ? "bg-ink/[0.06] text-ink" : "text-ink-2/70 hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 pr-2 font-mono text-[11px] uppercase tracking-wider text-muted xl:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-lime-deep" />
            </span>
            Booking 2027 projects
          </span>
          <Link
            href="/#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-ink py-2.5 pl-5 pr-4 text-sm font-medium text-white transition hover:bg-ink-2 sm:inline-flex"
          >
            Start a project
            <ArrowUpRight className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-ink/10 bg-paper lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-3xl border border-ink/10 bg-paper/95 p-3 backdrop-blur-xl lg:hidden">
          <ul>
            {[...links, { href: "#contact", label: "Start a project" }].map((l, i) => (
              <li key={l.href}>
                <a
                  href={`/${l.href}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 rounded-2xl px-4 py-3 text-2xl font-medium tracking-tight hover:bg-ink/[0.04]"
                >
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
