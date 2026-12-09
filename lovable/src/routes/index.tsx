import { createFileRoute } from "@tanstack/react-router";

import { AuditForm } from "@/components/landing/audit-form";
import { Faq, FinalCta } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { FloatingWhatsApp, Footer, Header, MobileActionBar } from "@/components/landing/layout";
// `Pricing` and `DemoConcepts` still exist in sections.tsx but are intentionally
// not rendered on the homepage.
import { Industries, IndustrySolutions, Problems, Process, Services, WhyUs, Work } from "@/components/landing/sections";

const title = "SocialRiser — Digital Growth Partner for Local Businesses";
const description =
  "Turn your local business into a digital brand. Websites, Google visibility, digital marketing and business automation for local businesses in India. Free business audit.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <a
        href="#audit"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-card focus:p-2"
      >
        Skip to free audit form
      </a>
      <Header />
      <main>
        <Hero />
        <Industries />
        <Problems />
        <Services />
        <IndustrySolutions />
        <Process />
        <Work />
        <WhyUs />
        {/* Testimonials would sit here once genuine client quotes exist. */}
        <AuditForm />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
