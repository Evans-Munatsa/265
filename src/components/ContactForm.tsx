"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { mailto } from "@/config/site";

const projectTypes = ["Website", "Web app or platform", "Mobile app", "AI & automation", "Ongoing support / care plan", "Not sure yet"];
const budgets = ["Under R50k", "R50k – R150k", "R150k – R500k", "R500k+", "Not sure yet"];

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 transition focus:border-ink focus:outline-none";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries()) as Record<string, string>;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("done");
        setMessage("Thanks, your message is on its way. You'll hear back within one business day.");
        return;
      }
      if (res.status === 501) {
        // Email sending not configured yet: open the visitor's email app with everything pre-filled.
        const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "-"}\nProject: ${data.type}\nBudget: ${data.budget}\n\n${data.message}`;
        window.location.href = mailto(`New project enquiry from ${data.name}`, body);
        setState("done");
        setMessage("Almost done: your email app has opened with your message. Just press send.");
        return;
      }
      throw new Error(json.error || "Something went wrong. Please email us directly.");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "done") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-lime-deep/30 bg-lime/15 p-6 text-ink">
        <Check className="mt-0.5 size-5 shrink-0 text-lime-deep" /> <p>{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium">
        Your name
        <input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Work email
        <input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Company <span className="sr-only">(optional)</span>
        <input name="company" autoComplete="organization" className={field} placeholder="Company name (optional)" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        What do you need?
        <select name="type" required className={field} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        Estimated budget
        <select name="budget" className={field} defaultValue="Not sure yet">
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        Tell us about the project
        <textarea
          name="message"
          required
          rows={5}
          className={field}
          placeholder="What are you trying to achieve, and is there a deadline?"
        />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">We reply within one business day. Your details stay private.</p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-medium text-white transition hover:bg-ink-2 disabled:opacity-70"
        >
          {state === "sending" && <Loader2 className="size-4 animate-spin" />}
          Send enquiry
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </button>
      </div>
      {state === "error" && <p className="text-sm text-red-700 sm:col-span-2">{message}</p>}
    </form>
  );
}
