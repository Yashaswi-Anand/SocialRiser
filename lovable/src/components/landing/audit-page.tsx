import { Link } from "@tanstack/react-router";
import { ClipboardList, MapPin, MessageSquare, Monitor, Star } from "lucide-react";

import { cn } from "@/lib/utils";

import { AuditForm } from "./audit-form";
import { FloatingWhatsApp, Footer, Header, MobileActionBar } from "./layout";
import { SectionHeading } from "./whatsapp";

const wrap = "mx-auto max-w-6xl px-4 py-16 sm:py-20";
const card = "rounded-2xl border border-border bg-card";

/** What the audit looks at. Kept to what is genuinely checkable from a shop's public presence. */
const checks = [
  {
    icon: MapPin,
    name: "Google Business Profile",
    text: "Whether it exists, is claimed, and has the right name, timings, photos and location.",
  },
  {
    icon: Monitor,
    name: "Your website",
    text: "Whether you have one, how it looks on a phone, and how quickly it opens.",
  },
  {
    icon: ClipboardList,
    name: "Local search visibility",
    text: "What a customer nearby sees when they search for a business like yours.",
  },
  {
    icon: Star,
    name: "Reviews",
    text: "How many you have, and whether anyone is replying to them.",
  },
  {
    icon: MessageSquare,
    name: "How customers reach you",
    text: "Whether someone can call, message or book without hunting for a way to do it.",
  },
];

const steps = [
  { n: 1, title: "You send three details", text: "Business name, city and WhatsApp number. Nothing else." },
  { n: 2, title: "We check your presence", text: "We look at what is publicly visible for your business online." },
  { n: 3, title: "You get the report", text: "A short summary on WhatsApp, in plain language, with what to fix first." },
];

export function AuditPage() {
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Header />
      <main>
        <section className="bg-brand-soft">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:py-16">
            <p className="inline-block rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
              Free business audit
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl">
              Find Out What Is Missing <span className="text-brand">Online.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Most customers look online before they visit a shop. Tell us about your business and we will check what
              they actually see — and what is stopping them from calling you.
            </p>
          </div>
        </section>

        {/* The form itself, reused from the homepage so there is one form to maintain. */}
        <AuditForm />

        <section className="bg-muted">
          <div className={wrap}>
            <SectionHeading
              eyebrow="What we check"
              title="What the Audit Covers"
              sub="We look at the things a customer searching for you would run into first."
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {checks.map((c) => (
                <li key={c.name} className={cn(card, "p-6")}>
                  <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                    <c.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-lg font-bold leading-snug">{c.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className={wrap}>
            <SectionHeading eyebrow="How it works" title="Three Steps, No Paperwork" />
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n} className={cn(card, "p-6")}>
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary font-display text-lg font-extrabold text-primary-foreground">
                    {s.n}
                  </span>
                  <h2 className="mt-5 text-lg font-bold leading-snug">{s.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className={cn(card, "mt-10 p-6 sm:p-8")}>
              <h2 className="text-lg font-bold">Is it really free?</h2>
              <p className="mt-2 text-muted-foreground">
                Yes. The audit is free and puts you under no obligation to buy anything. It is our opinion on what is
                working and what is missing in your online presence, based on what is publicly visible and what you
                tell us — advice, not a guarantee of results. We only use your number to send the report. See our{" "}
                <Link to="/privacy" className="font-semibold text-brand underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/terms" className="font-semibold text-brand underline">
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
