import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { AgencyStory } from "@/components/about/agency-story";
import { Process } from "@/components/home/process";
import { Industries } from "@/components/home/industries";
import { ProjectCta } from "@/components/project-cta";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About Our Advertising Approach — Ads Genius Pro",
      description:
        "Meet Ads Genius Pro: business-first advertising across Google, Meta and TikTok, with clear measurement and a genuine working partnership.",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="About us / An independent growth partner"
        title="SMALL ON JARGON. BIG ON YOUR BUSINESS."
        description="We believe better advertising comes from understanding the business behind it. That’s where every partnership begins."
      />
      <AgencyStory />
      <Process />
      <Industries />
      <ProjectCta />
    </main>
  );
}
