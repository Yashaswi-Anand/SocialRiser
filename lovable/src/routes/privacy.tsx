import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/landing/simple-page";
import { CONTACT_EMAIL, CONTACT_LOCATION } from "@/lib/site";

const title = "Privacy Policy — SocialRiser";
const description =
  "What SocialRiser collects when you request a free business audit, how we use it, where it is stored and how to have it deleted.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: PrivacyPage,
});

const list = "mt-2 list-disc space-y-1 pl-5";

function PrivacyPage() {
  return (
    <SimplePage
      title="Privacy Policy"
      intro="In plain language: what we collect, why we collect it, and how to get it removed."
    >
      <p className="text-sm text-muted-foreground">Last updated: 9 December 2026</p>

      <section>
        <h2>Who we are</h2>
        <p>
          SocialRiser builds websites, improves Google visibility and sets up digital marketing and automation for
          local businesses. We are based in {CONTACT_LOCATION}. This policy covers socialriser.com and the enquiries
          you send us.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <p>We only collect what you choose to give us:</p>
        <ul className={list}>
          <li>
            <strong>Free business audit form:</strong> your business name, your city and your mobile number. That is
            all three fields on the form, and we do not ask for anything else.
          </li>
          <li>
            <strong>WhatsApp, phone or email:</strong> whatever you send us in that conversation, such as your name,
            photos of your shop, or details about what you need.
          </li>
          <li>
            <strong>Standard server records:</strong> like any website, our hosting provider keeps basic technical
            logs such as IP addresses and page requests, which are used to keep the site running and secure.
          </li>
        </ul>
      </section>

      <section>
        <h2>What we do not collect</h2>
        <p>
          We think this matters as much as the list above. This website has no analytics, no tracking pixels and no
          advertising cookies. We do not set any cookies on your device, we do not build a profile of you, and there
          are no third-party scripts loading on our pages. There is no login or account to create, and we never take
          payments through this website.
        </p>
      </section>

      <section>
        <h2>How we use your details</h2>
        <p>
          We use what you share to prepare your free audit, send you the report, answer your questions and discuss
          the work you are asking about. If you become a client, we use the same details to deliver and support your
          project. We do not sell your details, rent them out, or share them for anyone else&apos;s marketing.
        </p>
      </section>

      <section>
        <h2>Where it is stored</h2>
        <p>
          Audit requests are stored in our database, hosted by Supabase. Access is locked down so that these records
          cannot be read from the website by visitors — only our own team can reach them. Messages you send on
          WhatsApp or email also stay with those providers, under their own privacy policies.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep enquiry details while we are talking to you and for as long as we are working together, so we can
          support what we built. If you are not going ahead and you would like your details removed, just ask and we
          will delete them.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask us to show you what we hold, correct anything that is wrong, or delete your details entirely.
          Write to{" "}
          <a className="font-semibold text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{" "}
          and we will take care of it. You can also tell us at any time to stop contacting you.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          If we change how we handle your details, we will update this page and the date at the top. If the change is
          significant, we will say so clearly rather than quietly editing it.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Any question about your privacy or your data goes to{" "}
          <a className="font-semibold text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </SimplePage>
  );
}
