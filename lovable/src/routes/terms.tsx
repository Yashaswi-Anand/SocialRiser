import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/landing/simple-page";
import { CONTACT_EMAIL } from "@/lib/site";

const title = "Terms — SocialRiser";
const description = "The basic terms for using the SocialRiser website and requesting our services.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SimplePage title="Terms" intro="The basics of working with SocialRiser.">
      <section>
        <h2>Free audit</h2>
        <p>The business audit is free and does not oblige you to buy anything.</p>
      </section>
      <section>
        <h2>Services and pricing</h2>
        <p>
          Prices on this website are one-time setup prices. The exact scope, timeline and payment terms for your
          project are agreed with you in writing before work begins.
        </p>
      </section>
      <section>
        <h2>Results</h2>
        <p>
          Search rankings are decided by Google and other platforms. We do not guarantee a specific ranking or number
          of customers. Demo websites and illustrative numbers on this site are examples, not client results.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms? Write to{" "}
          <a className="font-semibold text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </SimplePage>
  );
}
