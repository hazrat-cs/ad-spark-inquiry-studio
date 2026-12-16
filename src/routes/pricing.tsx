import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { ProjectCta } from "@/components/project-cta";

export const Route = createFileRoute("/pricing")({
  head: () =>
    seo({
      title: "Pricing — Google Ads Management Plans | Ads Genius Pro",
      description:
        "Google Ads management plans from Ads Genius Pro: Launch, Growth and Multi-Channel options. Fees confirmed in your proposal after a free account review.",
    }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Pricing / A clear plan. A confirmed fee."
        title="GOOGLE ADS, PRICED CLEARLY."
        description="Campaign management, creative and measurement with a scope you can act on. Every fee is confirmed in your proposal after a free account review — start with the support that fits your next move."
      />
      <PricingPlans />
      <PricingFaq />
      <ProjectCta />
    </main>
  );
}
