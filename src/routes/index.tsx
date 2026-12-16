import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { business, faqs } from "@/data/site";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Results } from "@/components/home/results";
import { Process } from "@/components/home/process";
import { Industries } from "@/components/home/industries";
import { Faq } from "@/components/home/faq";
import { ReviewPreview } from "@/components/home/review-preview";
import { ProjectCta } from "@/components/project-cta";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Ads Genius Pro — Smart Ads. Real Growth.",
      description:
        "Grow your business with Google, Meta and TikTok advertising. Ads Genius Pro brings strategy, creative and clear measurement to every campaign.",
      jsonLd: [
        { "@context": "https://schema.org", "@type": "WebSite", name: business.name },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: business.name,
          email: business.email,
          telephone: business.phone,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <Results />
      <Process />
      <Industries />
      <ReviewPreview />
      <Faq />
      <ProjectCta />
    </main>
  );
}
