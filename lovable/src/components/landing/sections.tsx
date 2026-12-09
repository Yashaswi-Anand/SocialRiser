import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  type LucideIcon,
  MapPin,
  Megaphone,
  Puzzle,
  Scissors,
  Stethoscope,
  Store,
  UtensilsCrossed,
  Wallet,
  Workflow,
  XCircle,
} from "lucide-react";

import education from "@/assets/industries/education.jpg";
import fashion from "@/assets/industries/fashion.jpg";
import restaurant from "@/assets/industries/restaurant.jpg";
import retail from "@/assets/industries/retail.jpg";
import salon from "@/assets/industries/salon.jpg";
import localServices from "@/assets/industries/services.jpg";
import adiyashFitness from "@/assets/work/adiyash-fitness.webp";
import modernLadiesParlour from "@/assets/work/modern-ladies-parlour.webp";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { btnOutline, btnPrimary, SectionHeading } from "./whatsapp";

const wrap = "mx-auto max-w-6xl px-4 py-16 sm:py-20";
const card = "rounded-2xl border border-border bg-card";

const industries = [
  { name: "Retail & Stores", text: "Show your products and get found by nearby shoppers.", img: retail, alt: "Inside a neatly stocked retail store" },
  { name: "Restaurants & Cafes", text: "Menu, location and table enquiries in one place.", img: restaurant, alt: "Food and coffee on a cafe table" },
  { name: "Salons & Spas", text: "Make it easy to see services and book a slot.", img: salon, alt: "Styling chairs in a modern salon" },
  { name: "Fashion & Clothing", text: "An online catalogue for your latest collection.", img: fashion, alt: "Clothing racks in a boutique" },
  { name: "Education", text: "Courses, batches and admission enquiries online.", img: education, alt: "Students in a small classroom" },
  { name: "Local Services", text: "Get calls from people searching in your area.", img: localServices, alt: "An electrician working on a switchboard" },
];

export function Industries() {
  return (
    <section id="industries">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Industries"
          title="Helping Businesses Across Industries"
          sub="We work with local businesses of every kind and shape the solution around how your customers find you."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <li key={i.name}>
              <Link
                to="/"
                hash="audit"
                aria-label={`${i.name}: get a free audit`}
                className="group relative block overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <img
                  src={i.img}
                  alt={i.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-secondary via-secondary/75 to-transparent p-5 pt-16 text-secondary-foreground">
                  <h3 className="text-xl font-bold">{i.name}</h3>
                  <p className="mt-1 text-sm text-secondary-foreground/85">{i.text}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold">
                    Get a free audit
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const problems = [
  "Customers cannot find your business on Google or Maps",
  "Your business does not have a professional website",
  "Customers cannot easily view your products or enquire online",
  "Online enquiries are missed while you are busy at the counter",
];

export function Problems() {
  return (
    <section id="problems" className="bg-muted">
      <div className={cn(wrap, "grid items-center gap-10 lg:grid-cols-2")}>
        <div>
          <SectionHeading
            center={false}
            eyebrow="The problem"
            title="Is Your Business Missing Out on Online Customers?"
            sub="Most people search online before they visit a shop. If any of these sound familiar, customers may be choosing someone else."
          />
          <Link to="/" hash="audit" className={cn(btnPrimary, "mt-7 w-full sm:w-auto")}>
            Let&apos;s Fix These Problems
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
        <ul className={cn(card, "divide-y divide-border px-5 shadow-card")}>
          {problems.map((p) => (
            <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-4 font-medium">
              <XCircle className="mt-0.5 size-5 text-destructive" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const services: { icon: LucideIcon; name: string; outcome: string; items: string[] }[] = [
  {
    icon: Globe,
    name: "Website & App Development",
    outcome: "Customers can see what you offer and book or order online.",
    items: ["Business websites", "E-commerce websites", "Mobile applications", "Custom web applications"],
  },
  {
    icon: MapPin,
    name: "Google & Local SEO",
    outcome: "Nearby customers can find you on Google and call or get directions.",
    items: ["Google Business Profile", "Local SEO", "Google Maps visibility", "Review management"],
  },
  {
    icon: Megaphone,
    name: "Digital Marketing",
    outcome: "People in your area hear about you and send enquiries.",
    items: ["Instagram & Facebook ads", "Google Ads", "Social media management", "Marketing campaigns"],
  },
  {
    icon: Workflow,
    name: "Business Automation",
    outcome: "Every WhatsApp enquiry gets a quick reply and a follow-up.",
    items: ["CRM solutions", "Inventory management", "Billing solutions", "WhatsApp automation"],
  },
];

export function Services() {
  return (
    <section id="services">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Services"
          title="Everything Your Business Needs to Grow Online"
          sub="Four services, one team. Each one is there to help more customers reach you."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.name} className={cn(card, "flex flex-col p-6 transition-shadow hover:shadow-card")}>
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.outcome}</p>
              <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const reasons: { icon: LucideIcon; name: string; text: string }[] = [
  { icon: Handshake, name: "One Digital Partner", text: "Website, marketing and technology solutions under one roof." },
  { icon: Puzzle, name: "Solutions for Your Business", text: "Custom solutions based on what your business actually needs." },
  { icon: Wallet, name: "Affordable & Transparent", text: "Clear scope and transparent project pricing, agreed up front." },
  { icon: Headset, name: "Ongoing Support", text: "Assistance even after your website goes live." },
];

export function WhyUs() {
  return (
    <section id="about" className="bg-secondary text-secondary-foreground">
      <div className={wrap}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-secondary-foreground/70">Why SocialRiser</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">More Than a Website Development Company</h2>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.name} className="rounded-2xl border border-secondary-foreground/15 bg-secondary-foreground/5 p-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <r.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{r.name}</h3>
              <p className="mt-2 text-sm text-secondary-foreground/75">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Understand Your Business", text: "We understand your business, goals and requirements." },
  { title: "Plan Your Digital Strategy", text: "We recommend the right digital solutions for you." },
  { title: "Build & Launch", text: "We develop and launch your digital presence." },
  { title: "Support & Improve", text: "We help maintain and improve your digital presence." },
];

function StepNumber({ n }: { n: number }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-extrabold text-primary-foreground">
      {n}
    </span>
  );
}

export function Process() {
  return (
    <section id="process">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Process"
          title="Your Business Growth, Made Simple"
          sub="Four simple steps from first conversation to steady growth."
        />
        {/* Phones: tap a step to open it. */}
        <Accordion type="single" collapsible defaultValue="step-0" className="mt-8 space-y-3 md:hidden">
          {steps.map((s, i) => (
            <AccordionItem key={s.title} value={`step-${i}`} className={cn(card, "border-b px-4")}>
              <AccordionTrigger className="gap-3 py-3 text-base font-bold hover:no-underline">
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <StepNumber n={i + 1} />
                  {s.title}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pl-14 text-[0.95rem] text-muted-foreground">{s.text}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <ol className="mt-10 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className={cn(card, "p-6")}>
              <StepNumber n={i + 1} />
              <h3 className="mt-5 text-lg font-bold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const demos = [
  { name: "Bakery Website", site: "Sweet Crumbs", line: "Fresh bakes, daily", cta: "Order a cake", color: "bg-chart-1" },
  { name: "Restaurant Website", site: "Spice Table", line: "Menu · Timings · Location", cta: "View menu", color: "bg-chart-2" },
  { name: "Fashion Store Website", site: "Rang Boutique", line: "New collection catalogue", cta: "Browse styles", color: "bg-chart-3" },
  { name: "Salon Website", site: "Glow Studio", line: "Services and prices", cta: "Book a slot", color: "bg-chart-4" },
];

/**
 * Real client projects — never replace these with sample data.
 *
 * `description` and `features` render only when filled in. They are left empty
 * because the actual scope of each project is not recorded anywhere in this
 * repo, and inventing it would put fictional claims on a live client page.
 * Fill them in with the real details and they appear automatically.
 */
const clientWork: {
  name: string;
  category: string;
  url: string;
  image: string;
  description?: string;
  features?: string[];
}[] = [
  {
    name: "Adiyash Fitness",
    category: "Fitness / Gym website",
    url: "https://www.adiyashfitness.in/",
    image: adiyashFitness,
  },
  {
    name: "Modern Ladies Parlour",
    category: "Ladies parlour / Salon website",
    url: "https://www.modernladiesparlor.in/",
    image: modernLadiesParlour,
  },
];

export function Work() {
  return (
    <section id="work" className="bg-muted">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Our work"
          title="Turning Ideas Into Digital Experiences"
          sub="Live websites we have built and launched for real local businesses."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {clientWork.map((client) => (
            <li key={client.name} className={cn(card, "overflow-hidden")}>
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${client.name}: visit live website (opens in a new tab)`}
                className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="aspect-video overflow-hidden border-b border-border bg-background">
                  <img
                    src={client.image}
                    alt={`${client.name} live website preview`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-brand">Client work</span>
                  <h3 className="mt-3 text-xl font-bold">{client.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{client.category}</p>
                  {client.description ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{client.description}</p>
                  ) : null}
                  {client.features?.length ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {client.features.map((f) => (
                        <li key={f} className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                          {f}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <span className="mt-auto flex min-h-11 items-center gap-2 pt-4 text-sm font-bold text-brand">
                    View live website
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Demo concepts. Intentionally kept in the codebase but no longer shown on the
 * homepage — re-add `<DemoConcepts />` to routes/index.tsx to bring it back.
 */
export function DemoConcepts() {
  return (
    <section id="demos">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Demo concepts"
          title="Demo Websites We Can Build for You"
          sub="These are demo concepts with made-up business names, shown to give you an idea. They are not client projects."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map((d) => (
            <li key={d.name} className={cn(card, "overflow-hidden")}>
              <div aria-hidden="true" className="relative border-b border-border bg-background p-3">
                <div className="overflow-hidden rounded-lg border border-border">
                  <div className="flex items-center gap-1 bg-muted px-2 py-1.5">
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                  </div>
                  <div className={cn("px-3 py-5 text-primary-foreground", d.color)}>
                    <p className="font-display text-base font-extrabold">{d.site}</p>
                    <p className="mt-0.5 text-[0.7rem] text-primary-foreground/85">{d.line}</p>
                    <span className="mt-3 inline-block rounded-full bg-background px-2.5 py-1 text-[0.65rem] font-bold text-foreground">
                      {d.cta}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-9 rounded-md bg-muted" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <h3 className="min-w-0 text-base font-bold">{d.name}</h3>
                <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-brand">
                  Demo
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const industrySolutions: { icon: LucideIcon; name: string; items: string[] }[] = [
  { icon: Store, name: "Retail Stores", items: ["Business website", "Product catalogue", "WhatsApp ordering", "Google Business optimisation"] },
  { icon: UtensilsCrossed, name: "Restaurants", items: ["Restaurant website", "Digital menu", "Table booking", "Online enquiries"] },
  { icon: Scissors, name: "Salons", items: ["Salon website", "Service catalogue", "Appointment booking", "WhatsApp integration"] },
  { icon: GraduationCap, name: "Coaching Institutes", items: ["Institute website", "Admission enquiry forms", "Course information", "Student management"] },
  { icon: Stethoscope, name: "Healthcare", items: ["Clinic website", "Doctor profiles", "Appointment enquiries", "Location and contact details"] },
];

export function IndustrySolutions() {
  return (
    <section id="solutions" className="bg-muted">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Solutions"
          title="Digital Solutions Built for Your Industry"
          sub="What your business actually gets, shaped around how your customers find and contact you."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industrySolutions.map((s) => (
            <li key={s.name} className={cn(card, "flex flex-col p-6 transition-shadow hover:shadow-card")}>
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug">{s.name}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/" hash="audit" className={cn(btnOutline, "mt-6 w-full")}>
                Get a free audit
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const plans = [
  { name: "Digital Starter", price: "7,999", bestFor: "New shops that need a simple online presence", features: ["5-page website", "Google setup", "Basic SEO"], featured: false },
  { name: "Business Growth", price: "14,999", bestFor: "Shops that want more local calls and enquiries", features: ["Professional website", "Local SEO", "Social Media Setup"], featured: true },
  { name: "Business Pro", price: "24,999", bestFor: "Businesses ready to take orders and bookings online", features: ["Advanced website", "Catalogue & Orders", "Full SEO Setup"], featured: false },
];

export function Pricing() {
  return (
    <section id="pricing">
      <div className={wrap}>
        <SectionHeading eyebrow="Pricing" title="Simple One-Time Setup Pricing" sub="Pay once for setup. Pick the package that fits where your business is today." />
        <ul className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={cn(card, "relative flex flex-col p-7", p.featured && "border-2 border-primary shadow-float lg:-my-4 lg:py-11")}
            >
              {p.featured ? (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  Most Popular
                </span>
              ) : null}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 min-h-10 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Best for: </span>
                {p.bestFor}
              </p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-4xl font-extrabold">₹{p.price}</span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-brand">one-time</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="size-5 shrink-0 text-brand" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/" hash="audit" className={cn(p.featured ? btnPrimary : btnOutline, "mt-7 w-full")}>
                Get Started
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
