import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Globe, MapPin, Megaphone, MessageCircle, Star } from "lucide-react";

import { btnOutline, btnPrimary } from "./whatsapp";

const trust = [
  { icon: Globe, label: "Websites" },
  { icon: MapPin, label: "Google Visibility" },
  { icon: Megaphone, label: "Digital Marketing" },
  { icon: Bot, label: "Business Automation" },
];

function DeviceMock() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div
        role="img"
        aria-label="Illustrative mockup of a business website on a laptop and a phone, with an example Google rating card and a sample customer enquiry card."
        className="relative px-3 pb-12 pt-10 sm:px-6"
      >
        <div aria-hidden="true" className="absolute inset-x-0 bottom-6 top-4 -z-10 rounded-[2.5rem] bg-brand-soft" />

        {/* Laptop */}
        <div className="rounded-t-2xl border-[7px] border-b-0 border-secondary bg-card shadow-float">
          <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
            <span className="size-2 rounded-full bg-destructive/60" />
            <span className="size-2 rounded-full bg-star" />
            <span className="size-2 rounded-full bg-whatsapp" />
            <span className="ml-2 h-3 flex-1 rounded-full bg-muted" />
          </div>
          <div className="p-3 sm:p-4">
            <div className="rounded-xl bg-primary p-4 text-primary-foreground">
              <p className="font-display text-sm font-bold sm:text-base">Your Business Name</p>
              <p className="mt-1 text-[0.7rem] text-primary-foreground/80">Open today · Call · Directions</p>
              <span className="mt-3 inline-block rounded-full bg-background px-3 py-1 text-[0.7rem] font-bold text-brand">
                Book now
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg bg-muted p-2">
                  <div className="h-8 rounded-md bg-accent" />
                  <div className="mt-2 h-1.5 w-3/4 rounded-full bg-border" />
                  <div className="mt-1 h-1.5 w-1/2 rounded-full bg-border" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="-mx-3 h-3 rounded-b-2xl bg-secondary sm:-mx-5" />

        {/* Phone */}
        <div className="absolute bottom-2 right-0 w-24 rounded-[1.4rem] border-[5px] border-secondary bg-card p-2 shadow-float sm:w-28">
          <div className="mx-auto h-1 w-8 rounded-full bg-border" />
          <div className="mt-2 h-12 rounded-lg bg-primary" />
          <div className="mt-2 h-1.5 w-3/4 rounded-full bg-border" />
          <div className="mt-1 h-1.5 w-1/2 rounded-full bg-border" />
          <div className="mt-2 rounded-md bg-whatsapp py-1 text-center text-[0.6rem] font-bold text-whatsapp-foreground">
            WhatsApp
          </div>
        </div>

        {/* Google rating card */}
        <div className="absolute left-0 top-0 rounded-2xl border border-border bg-card px-4 py-3 shadow-float">
          <p className="text-xs font-semibold text-muted-foreground">Google rating</p>
          <p className="mt-0.5 flex items-center gap-1.5 font-display text-xl font-extrabold">
            4.8
            <span className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-3.5 fill-star text-star" />
              ))}
            </span>
          </p>
          <p className="text-[0.65rem] font-medium text-muted-foreground">Example only</p>
        </div>

        {/* Enquiry card */}
        <div className="absolute bottom-0 left-0 w-52 rounded-2xl border border-border bg-card px-4 py-3 shadow-float">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <MessageCircle className="size-4 text-brand" />
            New enquiry
          </p>
          <p className="mt-1 text-sm font-semibold leading-snug">&ldquo;Hi, are you open today? I want to book.&rdquo;</p>
          <p className="mt-1 text-[0.65rem] font-medium text-muted-foreground">Sample message</p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Illustrative mockup. The rating and enquiry are examples, not client results.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="bg-brand-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <p className="inline-block rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            Digital Growth Partner for Local Businesses
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
            Turn Your Local Business Into a <span className="text-brand">Digital Brand.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Build a professional online presence, get discovered on Google, and connect with more customers through
            smart digital solutions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" hash="audit" className={btnPrimary}>
              Get Your Free Business Audit
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link to="/" hash="services" className={btnOutline}>
              Explore Our Services
            </Link>
          </div>
        </div>
        <DeviceMock />
      </div>
      {/* Trust strip */}
      <div className="border-y border-border bg-background">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-4 px-4 py-5 text-sm font-semibold lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t.label} className="flex items-center gap-2.5 lg:justify-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-brand">
                <t.icon className="size-4" aria-hidden="true" />
              </span>
              {t.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
