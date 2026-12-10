import { Link } from "@tanstack/react-router";
import { ClipboardCheck, Facebook, Instagram, Linkedin, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CONTACT_EMAIL, CONTACT_LOCATION, PHONE_NUMBER, SOCIAL_LINKS, WA_AUDIT_MESSAGE, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

import { btnPrimary, WhatsAppIcon } from "./whatsapp";

const nav = [
  { hash: "top", label: "Home" },
  { hash: "services", label: "Services" },
  { hash: "industries", label: "Industries" },
  { hash: "work", label: "Our Work" },
  { hash: "about", label: "About" },
  { hash: "studio", label: "Studio" },
  { hash: "blog", label: "Blog" },
  { hash: "contact", label: "Contact" },
] as const;

export function Logo({ reversed = false }: { reversed?: boolean }) {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
      <img src={reversed ? "/logo-reversed.svg" : "/favicon.svg?v=stepped-s"} alt="" width={32} height={32} className="size-8 shrink-0" />
      SocialRiser
    </span>
  );
}

function NavLink({ item, className, onClick }: { item: (typeof nav)[number]; className: string; onClick?: () => void }) {
  // Studio and Blog are their own routes; everything else is a hash on the homepage.
  if (item.hash === "studio") {
    return (
      <Link to="/studio" className={className} onClick={onClick}>
        {item.label}
      </Link>
    );
  }
  if (item.hash === "blog") {
    return (
      <Link to="/blog" className={className} onClick={onClick}>
        {item.label}
      </Link>
    );
  }
  return (
    <Link to="/" hash={item.hash} className={className} onClick={onClick}>
      {item.label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" hash="top" aria-label="SocialRiser home" className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-4 text-sm font-medium lg:flex xl:gap-6">
          {nav.map((n) => (
            <NavLink key={n.label} item={n} className="text-foreground/80 transition-colors hover:text-brand" />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/" hash="audit" className={cn(btnPrimary, "hidden min-h-11 px-5 py-2 text-sm sm:inline-flex")}>
            Get Free Consultation
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 items-center justify-center rounded-lg border border-border lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background px-4 pb-4 lg:hidden">
          <ul className="divide-y divide-border">
            {nav.map((n) => (
              <li key={n.label}>
                <NavLink item={n} className="block py-3 font-medium" onClick={() => setOpen(false)} />
              </li>
            ))}
          </ul>
          <Link to="/" hash="audit" onClick={() => setOpen(false)} className={`${btnPrimary} mt-3 w-full`}>
            Get Free Consultation
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

const footerServices = ["Website & App Development", "Google & Local SEO", "Digital Marketing", "Business Automation"];
const footerIndustries = ["Retail Stores", "Restaurants", "Salons & Spas", "Education", "Healthcare"];
// "Pricing" removed with the homepage pricing section — the anchor no longer exists.
const quickLinks = [
  { hash: "top", label: "Home" },
  { hash: "work", label: "Our Work" },
  { hash: "about", label: "About" },
  { hash: "faq", label: "FAQ" },
];
const socials = [
  { label: "Instagram", href: SOCIAL_LINKS.instagram, icon: Instagram },
  { label: "Facebook", href: SOCIAL_LINKS.facebook, icon: Facebook },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: Linkedin },
];

export function Footer() {
  const linkCls =
    "inline-flex min-h-11 items-center text-secondary-foreground/75 transition-colors hover:text-secondary-foreground md:min-h-0";
  const socialCls = "flex size-11 items-center justify-center rounded-full bg-secondary-foreground/10";
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <Logo reversed />
          <p className="mt-3 max-w-xs text-sm text-secondary-foreground/75">
            Your digital growth partner for local businesses: websites, Google visibility, marketing and automation.
          </p>
          <ul className="mt-5 flex gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`${socialCls} hover:bg-secondary-foreground/20`}>
                    <s.icon className="size-5" aria-hidden="true" />
                  </a>
                ) : (
                  <span title={s.label} className={socialCls}>
                    <s.icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">{s.label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold">Services</h2>
          <ul className="mt-2 text-sm md:mt-4 md:space-y-2.5">
            {footerServices.map((s) => (
              <li key={s}>
                <Link to="/" hash="services" className={linkCls}>
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold">Industries</h2>
          <ul className="mt-2 text-sm md:mt-4 md:space-y-2.5">
            {footerIndustries.map((i) => (
              <li key={i}>
                <Link to="/" hash="industries" className={linkCls}>
                  {i}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold">Quick Links</h2>
          <ul className="mt-2 text-sm md:mt-4 md:space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to="/" hash={l.hash} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/free-audit" className={linkCls}>
                Free Audit
              </Link>
            </li>
            <li>
              <Link to="/blog" className={linkCls}>
                Blog
              </Link>
            </li>
            <li>
              <Link to="/studio" className={linkCls}>
                Studio
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold">Contact</h2>
          <ul className="mt-2 text-sm md:mt-4 md:space-y-3">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkCls} gap-2.5`}>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2.5 text-secondary-foreground/75 md:min-h-0">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {CONTACT_LOCATION}
            </li>
            <li>
              <a href={waLink(WA_AUDIT_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2.5`}>
                <WhatsAppIcon className="size-4" />
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-secondary-foreground/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SocialRiser. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className={linkCls}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={linkCls}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(WA_AUDIT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-float transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none md:flex"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

/** Phone-only bar: Call / WhatsApp / Free Audit. Slides away while the audit form is on screen so it never covers the submit button. */
export function MobileActionBar() {
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const form = document.getElementById("audit");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry?.isIntersecting ?? false));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const item = "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-bold";
  return (
    <nav
      aria-label="Quick actions"
      inert={formVisible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-border bg-background p-2 transition-transform motion-reduce:transition-none md:hidden",
        formVisible && "translate-y-full",
      )}
    >
      <a href={`tel:${PHONE_NUMBER}`} className={cn(item, "border border-primary/30 text-brand")}>
        <Phone className="size-5" aria-hidden="true" />
        Call
      </a>
      <a
        href={waLink(WA_AUDIT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(item, "bg-whatsapp text-whatsapp-foreground")}
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
      <Link to="/" hash="audit" className={cn(item, "bg-primary text-primary-foreground")}>
        <ClipboardCheck className="size-5" aria-hidden="true" />
        Free Audit
      </Link>
    </nav>
  );
}
