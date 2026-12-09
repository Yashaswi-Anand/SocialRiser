import { createFileRoute } from "@tanstack/react-router";

import { StudioPage } from "@/components/landing/studio-page";

const title = "Studio — SocialRiser";
const description =
  "Explore SocialRiser Studio's independent software products, product principles and roadmap, including Multiverse and Investor.";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://socialriser-grow.lovable.app/studio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://socialriser-grow.lovable.app/studio" }],
  }),
  component: StudioPage,
});
