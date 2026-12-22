"use client";

import { useEffect, useState } from "react";

// "Show the working": lays the site's layout grid over the page.
// Toggle with the G key, the grid button in the nav (dispatches "grid:toggle"), or close with Esc.
// The overlay uses exactly the same container, columns and gutters as every section on the site.
export const GRID_TOGGLE = "grid:toggle";
export const GRID_CHANGE = "grid:change";

export function GridOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (e.key === "g" || e.key === "G") setOn((v) => !v);
      else if (e.key === "Escape") setOn(false);
    };
    const onToggle = () => setOn((v) => !v);
    window.addEventListener("keydown", onKey);
    window.addEventListener(GRID_TOGGLE, onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(GRID_TOGGLE, onToggle);
    };
  }, []);

  // Let the nav button reflect the current state
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(GRID_CHANGE, { detail: on }));
  }, [on]);

  return (
    <div aria-hidden className={`grid-overlay ${on ? "is-on" : ""}`}>
      <div className="mx-auto grid h-full max-w-6xl grid-cols-4 gap-x-6 px-6 lg:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`grid-col ${i >= 4 ? "hidden lg:block" : ""}`}>
            <span className="grid-col-num">{String(i + 1).padStart(2, "0")}</span>
          </div>
        ))}
      </div>
      {/* tabIndex -1: keyboard users toggle with G / Esc; this is the tap target for touch screens */}
      <button type="button" tabIndex={-1} onClick={() => setOn(false)} className="grid-legend">
        <span className="hidden lg:inline">
          12 columns · 24px gutters · 1152px max · <kbd>G</kbd> to hide
        </span>
        <span className="lg:hidden">4 cols · 24px gutters · Tap to hide ×</span>
      </button>
    </div>
  );
}

// A text button that toggles the overlay (used in the footer colophon; works on touch devices too).
export function GridToggle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(GRID_TOGGLE))} className={className}>
      {children}
    </button>
  );
}
