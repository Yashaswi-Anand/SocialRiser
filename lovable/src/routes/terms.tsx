import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/landing/simple-page";
import { CONTACT_EMAIL, CONTACT_LOCATION } from "@/lib/site";

const title = "Terms & Conditions — SocialRiser";
const description =
  "The terms for using the SocialRiser website and working with us: quotes, payments, timelines, ownership and what we can and cannot promise.";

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

const list = "mt-2 list-disc space-y-1 pl-5";

function TermsPage() {
  return (
    <SimplePage
      title="Terms & Conditions"
      intro="What you can expect from us, and what we need from you, in plain language."
    >
      <p className="text-sm text-muted-foreground">Last updated: 9 December 2026</p>

      <section>
        <h2>About these terms</h2>
        <p>
          These terms cover your use of socialriser.com and any work you ask us to do. SocialRiser is based in{" "}
          {CONTACT_LOCATION}. By sending us an enquiry you accept these terms. Anything specific to your project is
          agreed separately in writing, and where the two differ, your written project agreement wins.
        </p>
      </section>

      <section>
        <h2>The free business audit</h2>
        <p>
          The audit is genuinely free and puts you under no obligation to buy anything. It is our opinion on what is
          working and what is missing in your online presence, based on what is publicly visible and what you tell
          us. It is advice, not a guarantee of results.
        </p>
      </section>

      <section>
        <h2>Quotes, scope and pricing</h2>
        <p>
          We do not publish fixed prices on this website, because the right scope depends on what your business
          actually needs. After we understand your requirements we give you a written quote covering the scope, the
          price and the timeline. Work starts once you confirm that quote. Anything you ask for later that falls
          outside the agreed scope is quoted separately before we do it.
        </p>
      </section>

      <section>
        <h2>What we need from you</h2>
        <p>Projects move at the speed of the information we receive. To deliver on time we need you to:</p>
        <ul className={list}>
          <li>Send your business details, photos and content when we ask for them.</li>
          <li>Give us access to accounts we need, such as your domain, hosting or Google Business Profile.</li>
          <li>Review and approve work within a reasonable time.</li>
          <li>
            Make sure anything you give us is yours to use — photos, logos and text you do not own can get your site
            taken down.
          </li>
        </ul>
      </section>

      <section>
        <h2>Payments</h2>
        <p>
          Payment amounts, instalments and due dates are set out in your written quote. We do not accept payments
          through this website. We may pause work on a project while an agreed payment is outstanding.
        </p>
      </section>

      <section>
        <h2>Results and what we cannot promise</h2>
        <p>
          Search rankings, reach and customer numbers are decided by Google and other platforms, not by us. We do not
          guarantee a particular ranking, a number of enquiries or a level of sales, and we would be suspicious of
          anyone who does. Any figures, ratings or screens shown as examples on this website are illustrations of
          what a business page can look like, not results we are claiming for a client.
        </p>
      </section>

      <section>
        <h2>Third-party platforms</h2>
        <p>
          Our work often involves services we do not control, such as Google, Meta, WhatsApp, your domain registrar
          and your hosting provider. Those services have their own terms, pricing and rules, and they can change them
          or suspend accounts for their own reasons. Charges billed directly by those providers, such as domains,
          hosting or ad spend, are yours unless your quote says otherwise.
        </p>
      </section>

      <section>
        <h2>Ownership</h2>
        <p>
          Once your project is fully paid for, the website, content and accounts we set up for your business are
          yours. We keep ownership of our own underlying tools, templates and know-how, and we may show the finished
          public work in our portfolio unless you ask us not to.
        </p>
      </section>

      <section>
        <h2>Changes and cancellation</h2>
        <p>
          You can stop a project at any time by telling us in writing. In that case you pay for the work completed up
          to that point, and we hand over what has been produced. If we cannot continue for any reason, we will tell
          you and refund anything you have paid for work we have not done.
        </p>
      </section>

      <section>
        <h2>Liability</h2>
        <p>
          We take care with our work, but we are not responsible for indirect losses such as lost profits or lost
          business. Our total responsibility for any claim relating to a project is limited to the amount you paid us
          for that project. Nothing here limits any liability that cannot legally be limited.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts of {CONTACT_LOCATION} have jurisdiction over
          any dispute arising from them.
        </p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>
          We may update these terms as our services change. The date at the top of this page shows the most recent
          revision, and the version in force for your project is the one in place when you accepted your quote.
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
