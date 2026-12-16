import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { Services } from "@/components/home/services";
import { HowWeWork } from "@/components/services/how-we-work";
import { ProjectCta } from "@/components/project-cta";

export const Route = createFileRoute("/services/")({
  head: () =>
    seo({
      title: "Digital Advertising Services — Ads Genius Pro",
      description:
        "Explore Google, Meta and TikTok campaign management, creative testing and conversion tracking. A practical advertising plan built for your business.",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Our services / Your growth toolkit"
        title="GOOD ADS START WITH A BETTER PLAN."
        description="Choose the right platform, reach the right audience and measure the right outcomes. One channel or a connected strategy — we build around you."
        cta
      />
      <Services />
      <HowWeWork />
      <ProjectCta />
    </main>
  );
}
