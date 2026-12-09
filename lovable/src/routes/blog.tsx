import { createFileRoute, Link } from "@tanstack/react-router";

import { SimplePage } from "@/components/landing/simple-page";
import { btnPrimary } from "@/components/landing/whatsapp";

const title = "Blog — SocialRiser";
const description = "Simple guides for local businesses on websites, Google visibility and digital marketing. Coming soon.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SimplePage
      title="Blog"
      intro="Simple guides for local businesses on websites, Google visibility and digital marketing are coming soon."
    >
      <Link to="/" hash="audit" className={btnPrimary}>
        Get Your Free Business Audit
      </Link>
    </SimplePage>
  );
}
