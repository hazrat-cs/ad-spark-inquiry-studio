import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { WorkGallery } from "@/components/results/work-gallery";
import { ProjectCta } from "@/components/project-cta";

export const Route = createFileRoute("/results/")({
  head: () =>
    seo({
      title: "Our Work & Google Ads Results — Ads Genius Pro",
      description:
        "Explore real Google Ads account snapshots from Hazrat Ali’s portfolio, with performance figures, original reports and context for every result.",
    }),
  component: ResultsPage,
});

function ResultsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Our work / Real account snapshots"
        title="LET THE WORK DO THE TALKING."
        description="A closer look at selected Google Ads reports from Hazrat Ali’s portfolio. Real numbers, original snapshots and the context behind them."
      />
      <WorkGallery />
      <ProjectCta />
    </main>
  );
}
