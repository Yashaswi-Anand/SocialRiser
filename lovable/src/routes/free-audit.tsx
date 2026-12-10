import { createFileRoute } from "@tanstack/react-router";

import { AuditPage } from "@/components/landing/audit-page";

const title = "Free Business Audit — SocialRiser";
const description =
  "Tell us your business name, city and WhatsApp number. We check your Google profile, website, local search visibility and reviews, then send a short report on what to fix first. Free, with no obligation.";

export const Route = createFileRoute("/free-audit")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AuditPage,
});
