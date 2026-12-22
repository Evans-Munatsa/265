import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { PageTransition } from "@/components/PageTransition";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How 265Studios collects, uses and protects personal information (POPIA and GDPR).",
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <PageTransition>
      <main id="main" className="mx-auto max-w-3xl px-6 pb-20 pt-36">
        <Link href="/" className="group mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink">
          <ArrowLeft className="size-3.5 transition group-hover:-translate-x-0.5" /> Back to home
        </Link>
        <h1 className="text-4xl font-semibold tracking-[-0.02em]">Privacy policy</h1>
        <p className="mt-3 text-muted">How we handle your personal information.</p>

        <div className="mt-10 grid gap-8 leading-relaxed text-ink-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_p]:mt-2">
          <section>
            <h2>Who we are</h2>
            <p>
              265Studios is a software studio based in {site.location}. For any privacy question, email{" "}
              <a className="underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2>What we collect</h2>
            <p>
              Only what you give us through our contact form or email: your name, email address, company name and the details of your
              enquiry. We don&apos;t use advertising trackers on this website.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              To reply to your enquiry, prepare proposals and deliver work you&apos;ve asked for. We never sell your information or share it
              with third parties for marketing.
            </p>
          </section>
          <section>
            <h2>How long we keep it</h2>
            <p>
              Enquiries that don&apos;t become projects are deleted within 12 months. Client records are kept for as long as needed to
              provide our services and meet legal and tax obligations.
            </p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>
              Under South Africa&apos;s Protection of Personal Information Act (POPIA) and, where applicable, the GDPR, you may ask to see,
              correct or delete the personal information we hold about you. Just email us and we&apos;ll respond promptly.
            </p>
          </section>
        </div>
      </main>
      </PageTransition>
    </>
  );
}
