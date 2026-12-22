"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { site } from "@/config/site";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("done");
        setMessage("You're on the list. We'll be in touch before launch.");
        return;
      }
      if (res.status === 501) {
        // Email delivery not configured yet: fall back to the visitor's email app.
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
          "Join the 265Studios waitlist"
        )}&body=${encodeURIComponent(`Please add me to the waitlist: ${email}`)}`;
        setState("done");
        setMessage("Almost there: just hit send in your email app.");
        return;
      }
      throw new Error(data.error || "Something went wrong");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-3 rounded-2xl border border-lime/30 bg-lime/10 px-5 py-4 text-lime-soft">
        <Check className="size-5 shrink-0 text-lime" /> {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="flex flex-col gap-1.5 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur focus-within:border-lime/60 sm:flex-row sm:gap-0">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[15px] sm:py-0 text-white placeholder:text-slate-soft/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="group flex items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 text-[15px] font-bold text-navy transition hover:bg-lime-soft disabled:opacity-70"
        >
          {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : null}
          Join the waitlist
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-sm text-red-300">{message}</p>}
      <p className="mt-3 text-xs text-slate-soft/60">Be first to work with us. No spam, ever.</p>
    </form>
  );
}
