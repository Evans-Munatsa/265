"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown({ to }: { to: string }) {
  // Time is only read in the browser (after mount) so server and client render the same markup.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setParts(partsUntil(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  const cells: [keyof Parts, string][] = [
    ["days", "Days"],
    ["hours", "Hours"],
    ["minutes", "Minutes"],
    ["seconds", "Seconds"],
  ];

  const launched = parts !== null && parts.days + parts.hours + parts.minutes + parts.seconds === 0;
  if (launched) {
    return (
      <div className="rounded-2xl border border-lime/40 bg-lime/10 px-8 py-5 text-center">
        <div className="text-3xl font-bold text-lime sm:text-4xl">We&apos;re live! 🎉</div>
        <div className="mt-1 text-slate-soft">265Studios is officially open for business.</div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 sm:gap-4" role="timer" aria-label="Time until launch">
      {cells.map(([key, label]) => (
        <div
          key={key}
          className="w-[72px] rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-3 text-center backdrop-blur sm:w-[88px]"
        >
          <div className="text-3xl font-bold tabular-nums sm:text-4xl">
            {parts ? String(parts[key]).padStart(2, "0") : "--"}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-slate-soft/70">{label}</div>
        </div>
      ))}
    </div>
  );
}
