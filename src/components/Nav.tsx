"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Columns3, Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";
import { GRID_CHANGE, GRID_TOGGLE } from "./GridOverlay";

const toggleGrid = () => window.dispatchEvent(new Event(GRID_TOGGLE));

const links = [
  { href: "#work", label: "Work" },
  { href: "#partners", label: "Clients" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [gridOn, setGridOn] = useState(false);

  useEffect(() => {
    const onGrid = (e: Event) => setGridOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(GRID_CHANGE, onGrid);
    return () => window.removeEventListener(GRID_CHANGE, onGrid);
  }, []);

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
          <button
            type="button"
            onClick={toggleGrid}
            aria-pressed={gridOn}
            title="Show the grid (G)"
            className={`group hidden h-10 items-center gap-2 rounded-full border px-3 font-mono text-[11px] uppercase tracking-wider transition lg:inline-flex ${
              gridOn ? "border-lime-deep bg-lime text-ink" : "border-ink/10 text-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            <Columns3 className="size-4" />
            <kbd className="rounded border border-current/30 px-1 leading-4">G</kbd>
            <span className="sr-only">Show the layout grid</span>
          </button>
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
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              toggleGrid();
            }}
            aria-pressed={gridOn}
            className="mt-1 flex w-full items-center justify-between rounded-2xl border-t border-ink/10 px-4 pb-2 pt-4 font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            <span className="flex items-center gap-2">
              <Columns3 className="size-4" /> {gridOn ? "Hide the grid" : "Show the grid"}
            </span>
            <span>How it&apos;s built</span>
          </button>
        </div>
      )}
    </header>
  );
}
