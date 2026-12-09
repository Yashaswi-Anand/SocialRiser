import { Link } from "@tanstack/react-router";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import { btnOnDark, SectionHeading, WhatsAppButton } from "./whatsapp";

const faqs = [
  {
    q: "How much does it cost?",
    a: "Our one-time setup packages are Digital Starter at ₹7,999, Business Growth at ₹14,999 and Business Pro at ₹24,999. The free business audit helps you pick the right one.",
  },
  {
    q: "Will my business show up on Google Maps?",
    a: "We set up and complete your Google Business Profile so your business can appear on Google Search and Maps with the right name, timings, photos and location. Google decides the ranking, so nobody can honestly guarantee the #1 spot, and we don't.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the package and how quickly we receive your photos and details. We share a clear timeline before we start.",
  },
  {
    q: "Do I need monthly SEO?",
    a: "Not to get started. The packages are a one-time setup. Ongoing SEO and marketing are optional, and we only suggest them if they make sense for your business.",
  },
  {
    q: "I have no technical knowledge. Is that okay?",
    a: "Yes. You only need to share your business details and photos, on WhatsApp if that is easiest. We handle the technical work and explain everything in simple language.",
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
        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">Ready to Take Your Business Online?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">
          Talk to us about your business. The first consultation and audit are free.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            hash="audit"
            className={btnOnDark}
          >
            Get Free Consultation
          </Link>
          <WhatsAppButton>WhatsApp Us</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
