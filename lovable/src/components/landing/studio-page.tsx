import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ChartNoAxesCombined,
  Check,
  Gauge,
  Layers3,
  Mail,
  PackageOpen,
  Rocket,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

import { FloatingWhatsApp, Footer, Header, MobileActionBar } from "./layout";
import { btnOutline, btnPrimary, SectionHeading } from "./whatsapp";

const wrap = "mx-auto max-w-6xl px-4 py-16 sm:py-20";
const card = "rounded-2xl border border-border bg-card";

type Product = {
  name: string;
  status: "Live" | "Planned";
  domain?: string;
  url?: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

const products: Product[] = [
  {
    name: "Multiverse",
    status: "Live",
    domain: "multiverse.socialriser.com",
    url: "https://multiverse.socialriser.com/",
    description: "Create, duplicate and manage multiple versions of a social presence from one dashboard.",
    features: [
      "Clone and branch profiles in seconds",
      "One dashboard for every version",
      "Built for creators managing more than one identity",
    ],
    icon: Layers3,
  },
  {
    name: "Investor",
    status: "Live",
    domain: "investor.socialriser.com",
    url: "https://investor.socialriser.com/",
    description: "Every Mainboard and SME IPO in India, tracked live — GMP, subscription, allotment and listing dates in one place.",
    features: [
      "Live GMP with daily history and estimated listing price",
      "Subscription status across QIB, NII and Retail",
      "Price band, lot size, issue size and minimum investment",
    ],
    icon: ChartNoAxesCombined,
  },
  {
    name: "Next Product",
    status: "Planned",
    description: "Something new is in early planning. Get in touch and you'll hear about it first.",
    features: ["In early planning", "Details soon"],
    icon: PackageOpen,
  },
];

const principles = [
  {
    number: "01",
    title: "Ship small, ship often",
    text: "Each product does one thing properly instead of ten things badly. Smaller surface, fewer bugs, faster releases.",
    icon: Rocket,
  },
  {
    number: "02",
    title: "Own the whole stack",
    text: "Design, build and operations sit with the same person. Nothing gets lost in a handoff, and fixes land the same day.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Fast by default",
    text: "No heavy trackers, no interstitials, no cookie-wall theatre. Pages load, and then you can use them.",
    icon: Gauge,
  },
];

const roadmap = [
  {
    title: "Multiverse — public launch",
    status: "Live",
    text: "Live and open to everyone at multiverse.socialriser.com.",
  },
  {
    title: "Investor — public launch",
    status: "Live",
    text: "Live IPO tracking for India at investor.socialriser.com, covering both Mainboard and SME issues.",
  },
  {
    title: "Next Product",
    status: "Being scoped",
    text: "Still being scoped. It won't be announced until it's real.",
  },
];

function StatusBadge({ children, muted = false }: { children: string; muted?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 shrink-0 items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide",
        muted ? "bg-muted text-muted-foreground" : "bg-accent text-brand",
      )}
    >
      {children}
    </span>
  );
}

function Products() {
  return (
    <section id="products" aria-label="Products">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Products"
          title="Everything we've built, in one place"
          sub="Each product is independent and lives on its own subdomain — separate app, separate users, same studio behind it."
        />
        <ul className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.name} className={cn(card, "flex flex-col p-6 transition-shadow hover:shadow-card sm:p-7")}>
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                  <product.icon className="size-6" aria-hidden="true" />
                </span>
                <StatusBadge muted={product.status === "Planned"}>{product.status}</StatusBadge>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold">{product.name}</h3>
              {product.domain ? <p className="mt-1 break-words text-sm font-semibold text-brand">{product.domain}</p> : null}
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-5">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              {product.url ? (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(btnOutline, "mt-7 w-full")}
                  aria-label={`Visit ${product.name} (opens in a new tab)`}
                >
                  Visit {product.name}
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </a>
              ) : (
                <a href={`mailto:${CONTACT_EMAIL}`} className={cn(btnOutline, "mt-7 w-full")}>
                  <Mail className="size-5" aria-hidden="true" />
                  Get notified
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StudioPrinciples() {
  return (
    <section id="the-studio" className="bg-secondary text-secondary-foreground" aria-labelledby="studio-title">
      <div className={wrap}>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-secondary-foreground/70">The Studio</p>
          <h2 id="studio-title" className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
            Small on purpose
          </h2>
          <p className="mt-4 leading-relaxed text-secondary-foreground/75">
            SocialRiser is an independent studio. No investors, no committee deciding the roadmap — products get built because
            they should exist, and they get maintained because someone actually uses them.
          </p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.number} className="rounded-2xl border border-secondary-foreground/15 bg-secondary-foreground/5 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <principle.icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-extrabold text-secondary-foreground/50">{principle.number}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/75">{principle.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" aria-label="Roadmap" className="bg-muted">
      <div className={wrap}>
        <SectionHeading
          eyebrow="Roadmap"
          title="What's next"
          sub="Shipped, in progress, and being scoped. Updated as things actually move — not as they're announced."
        />
        <ol className="mx-auto mt-10 max-w-3xl space-y-4">
          {roadmap.map((item, index) => (
            <li key={item.title} className={cn(card, "grid gap-4 p-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:p-6")}>
              <span className="flex size-11 items-center justify-center rounded-full bg-primary font-display text-sm font-extrabold text-primary-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
              <div className="pl-[3.75rem] sm:pl-0">
                <StatusBadge muted={item.status === "Being scoped"}>{item.status}</StatusBadge>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StudioPage() {
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-brand-soft">
          <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand sm:text-sm">
              <Boxes className="size-4" aria-hidden="true" />
              Independent software studio
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              One studio. <span className="text-brand">Many products.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              SocialRiser is an independent software studio building focused, self-contained products — each with its own home,
              its own users, and its own reason to exist.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/studio" hash="products" className={btnPrimary}>
                Explore the products
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className={btnOutline}>
                <Mail className="size-5" aria-hidden="true" />
                Get in touch
              </a>
            </div>
          </div>
        </section>
        <Products />
        <StudioPrinciples />
        <Roadmap />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
