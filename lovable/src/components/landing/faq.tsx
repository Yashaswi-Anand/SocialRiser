import { Link } from "@tanstack/react-router";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import { btnOnDark, SectionHeading, WhatsAppButton } from "./whatsapp";

const faqs = [
  {
    q: "How much does a business website cost?",
    a: "It depends on what your business needs — a simple presence costs less than a catalogue or booking site. We agree a clear scope and a fixed price before any work starts, so there are no surprises. The free business audit is the quickest way to get an accurate number.",
  },
  {
    q: "How long does website development take?",
    a: "It depends on the scope and how quickly we receive your photos and business details. We share a clear timeline before we start and keep you updated as we go.",
  },
  {
    q: "Can you help my business appear on Google Maps?",
    a: "We set up and complete your Google Business Profile so your business can appear on Google Search and Maps with the right name, timings, photos and location. Google decides the ranking, so nobody can honestly guarantee the #1 spot, and we don't.",
  },
  {
    q: "Do you provide monthly SEO services?",
    a: "Not required to get started — the initial setup is a one-time project. Ongoing SEO and marketing are optional, and we only suggest them when they make sense for your business.",
  },
  {
    q: "Can you develop custom business applications?",
    a: "Yes. Alongside websites we build custom web applications and business automation such as CRM, inventory, billing and WhatsApp workflows, shaped around how your business runs.",
  },
  {
    q: "Do you provide maintenance and support?",
    a: "Yes. We stay available after launch for updates, fixes and improvements, so your website does not go stale once it is live.",
  },
  {
    q: "Can I update my website content myself?",
    a: "In most cases yes — we can set things up so you can change text, photos, prices and timings yourself. If you would rather not, send us the change on WhatsApp and we will do it for you.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-muted">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mt-10 rounded-2xl border border-border bg-card px-5 shadow-card">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border last:border-b-0">
              <AccordionTrigger className="py-4 text-left text-base font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-20">
        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
          Let&apos;s Build Something That Helps Your Business Grow
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">
          Start building your digital presence with SocialRiser. Tell us about your business and let&apos;s find the
          right solution.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            hash="audit"
            className={btnOnDark}
          >
            Get Free Consultation
          </Link>
          <WhatsAppButton>Contact Us on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
