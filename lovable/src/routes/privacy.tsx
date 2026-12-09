import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/landing/simple-page";
import { CONTACT_EMAIL } from "@/lib/site";

const title = "Privacy Policy — SocialRiser";
const description = "How SocialRiser collects and uses the details you share through the free business audit form.";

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

function PrivacyPage() {
  return (
    <SimplePage title="Privacy Policy" intro="A short summary of what we collect and why.">
      <section>
        <h2>What we collect</h2>
        <p>
          When you request a free business audit, we collect your business name, city and mobile number. If you
          message us on WhatsApp or email, we also receive what you send us there.
        </p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          We use these details to prepare your audit, send you the report and talk to you about our services. We do
          not sell your details to anyone.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can ask us to correct or delete your details at any time by writing to{" "}
          <a className="font-semibold text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </SimplePage>
  );
}
