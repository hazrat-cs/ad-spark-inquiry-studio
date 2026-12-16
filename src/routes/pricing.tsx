import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { ProjectCta } from "@/components/project-cta";
import { isTermId, type TermId } from "@/data/pricing";

export const Route = createFileRoute("/pricing")({
  validateSearch: (search: Record<string, unknown>): { term?: TermId } => {
    const term = search["term"];
    return isTermId(term) ? { term } : {};
  },
  head: () =>
    seo({
      title: "Pricing — Ad Management Plans from $800/month | Ads Genius Pro",
      description:
        "Essentials, Growth and Full-Funnel Growth plans for Google, Meta and TikTok ads. Fixed fees from $800 a month, with lower totals on 3-month and 6-month terms.",
    }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Pricing / Clear scope. Fixed fees."
        title="AD MANAGEMENT, PRICED CLEARLY."
        description="Campaign management, creative and measurement with a scope you can act on. Pick one, two or three channels, pay monthly or save with a 3-month or 6-month term, and start with a free account review."
      />
      <PricingPlans />
      <PricingFaq />
      <ProjectCta />
    </main>
  );
}
