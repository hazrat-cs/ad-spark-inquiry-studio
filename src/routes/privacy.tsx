import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { PrivacyContent } from "@/components/privacy/privacy-content";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy Policy — Ads Genius Pro",
      description:
        "Learn how Ads Genius Pro collects, stores and uses enquiry information, how we protect your contact details and how to request access or deletion.",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main>
      <PageIntro
        eyebrow="The details / Your privacy"
        title="YOUR INFORMATION. HANDLED WITH CARE."
        description="A straightforward explanation of how we use the information you share with us."
      />
      <PrivacyContent />
    </main>
  );
}
